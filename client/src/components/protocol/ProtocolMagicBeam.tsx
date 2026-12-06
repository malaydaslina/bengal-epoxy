import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";

interface CardPoint {
  cx: number;
  cy: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface BuiltPath {
  d: string;
  minX: number;
  maxX: number;
  hitFractions: number[];
}

interface ProtocolMagicBeamProps {
  /** Container wrapping all protocol step cards */
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** Refs to each protocol step card element (0..6) */
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  /** Count of protocol steps */
  stepCount: number;
  /** Controlled paused state (e.g., user hovering/selecting a step) */
  paused: boolean;
  /** Optional pinned card index when hovered/clicked */
  pinnedStep: number | null;
  /** Callback when the magic wand touches/reaches each step or switches emerald green */
  onProgressUpdate: (state: {
    touchingStep: number | null;
    reachedStep: number;
    isFinalPhase: boolean;
    visible: boolean;
  }) => void;
}

function buildSerpentinePath(
  container: HTMLElement,
  cards: (HTMLElement | null)[],
): BuiltPath | null {
  const cRect = container.getBoundingClientRect();
  if (cRect.width === 0 || cRect.height === 0) return null;

  const pts: CardPoint[] = [];
  for (const card of cards) {
    if (!card) return null;
    const r = card.getBoundingClientRect();
    pts.push({
      cx: r.left - cRect.left + r.width / 2,
      cy: r.top - cRect.top + Math.min(40, r.height * 0.28),
      left: r.left - cRect.left,
      right: r.right - cRect.left,
      top: r.top - cRect.top,
      bottom: r.bottom - cRect.top,
    });
  }

  if (pts.length === 0) return null;

  // Group cards into visual rows based on vertical center alignment
  const rows: { y: number; top: number; bottom: number; items: { idx: number; pt: CardPoint }[] }[] =
    [];
  pts.forEach((pt, idx) => {
    const existing = rows.find((row) => Math.abs(row.y - pt.cy) < 60);
    if (existing) {
      existing.items.push({ idx, pt });
      existing.y =
        existing.items.reduce((acc, it) => acc + it.pt.cy, 0) / existing.items.length;
      existing.top = Math.min(existing.top, pt.top);
      existing.bottom = Math.max(existing.bottom, pt.bottom);
    } else {
      rows.push({ y: pt.cy, top: pt.top, bottom: pt.bottom, items: [{ idx, pt }] });
    }
  });

  rows.forEach((row) => row.items.sort((a, b) => a.pt.cx - b.pt.cx));

  // Off-screen left and right margins so the beam genuinely enters from outside the viewport and exits the opposite side
  const leftBleed = Math.max(240, cRect.left + 160);
  const rightBleed = Math.max(240, window.innerWidth - cRect.right + 160);
  const startX = -leftBleed;
  const endX = cRect.width + rightBleed;

  const firstRow = rows[0];
  const segments: string[] = [`M ${startX.toFixed(1)} ${firstRow.y.toFixed(1)}`];

  // Draw serpentine across all visual rows
  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const row = rows[rIdx];
    const rowEndX =
      rIdx === rows.length - 1
        ? endX
        : Math.max(row.items[row.items.length - 1].pt.right + 28, cRect.width + 24);

    if (rIdx === 0) {
      segments.push(`L ${rowEndX.toFixed(1)} ${row.y.toFixed(1)}`);
    } else {
      // Coming down from the previous row turn into this row's horizontal midline
      segments.push(`L ${rowEndX.toFixed(1)} ${row.y.toFixed(1)}`);
    }

    // Smooth curved U-turn between Row rIdx and Row rIdx + 1
    if (rIdx < rows.length - 1) {
      const nextRow = rows[rIdx + 1];
      const gapMidY = (row.bottom + nextRow.top) / 2;
      const turnXRight = rowEndX + 22;
      const leftEntryX = Math.min(nextRow.items[0].pt.left - 28, -24);
      const turnXLeft = leftEntryX - 22;

      // Curve down from row.y into inter-row gutter, return left, curve down into nextRow.y
      segments.push(
        `C ${turnXRight.toFixed(1)} ${row.y.toFixed(1)}, ${turnXRight.toFixed(1)} ${gapMidY.toFixed(1)}, ${rowEndX.toFixed(1)} ${gapMidY.toFixed(1)}`,
        `L ${leftEntryX.toFixed(1)} ${gapMidY.toFixed(1)}`,
        `C ${turnXLeft.toFixed(1)} ${gapMidY.toFixed(1)}, ${turnXLeft.toFixed(1)} ${nextRow.y.toFixed(1)}, ${leftEntryX.toFixed(1)} ${nextRow.y.toFixed(1)}`,
      );
    }
  }

  return {
    d: segments.join(" "),
    minX: startX,
    maxX: endX,
    hitFractions: pts.map(() => 0),
  };
}

/**
 * Computes approximate fractional path positions (`0..1`) where the path touches each card center
 * by sampling points along the SVG path.
 */
function sampleCardHits(pathEl: SVGPathElement, container: HTMLElement, cards: (HTMLElement | null)[]) {
  const cRect = container.getBoundingClientRect();
  const totalLen = pathEl.getTotalLength();
  if (!totalLen) return cards.map(() => 0);

  const samples = 240;
  const sampledPts: { len: number; x: number; y: number }[] = [];
  for (let i = 0; i <= samples; i++) {
    const len = (i / samples) * totalLen;
    const p = pathEl.getPointAtLength(len);
    sampledPts.push({ len, x: p.x, y: p.y });
  }

  return cards.map((card) => {
    if (!card) return 0;
    const r = card.getBoundingClientRect();
    const cx = r.left - cRect.left + r.width / 2;
    const cy = r.top - cRect.top + Math.min(40, r.height * 0.28);

    let bestLen = 0;
    let bestDist = Infinity;
    for (const s of sampledPts) {
      const dx = s.x - cx;
      const dy = s.y - cy;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        bestLen = s.len;
      }
    }
    return bestLen / totalLen;
  });
}

/**
 * Ephemeral glowing magic-stick / arrow tracer that enters from off-page left,
 * glides node-by-node across the 7 protocol cards, shifts emerald green on Card 07,
 * and exits completely off the right side of the viewport (with zero permanent bar visible).
 */
export function ProtocolMagicBeam({
  containerRef,
  cardRefs,
  stepCount,
  paused,
  pinnedStep,
  onProgressUpdate,
}: ProtocolMagicBeamProps) {
  const uid = useId().replace(/:/g, "");
  const pathRef = useRef<SVGPathElement | null>(null);
  const [builtPath, setBuiltPath] = useState<BuiltPath | null>(null);
  const [totalLength, setTotalLength] = useState(0);
  const [inView, setInView] = useState(false);

  // Real-time tracer kinematics state
  const [beamState, setBeamState] = useState<{
    headLen: number;
    tipX: number;
    tipY: number;
    angleDeg: number;
    visible: boolean;
    isGreen: boolean;
    fadeAlpha: number;
  }>({
    headLen: 0,
    tipX: -300,
    tipY: 0,
    angleDeg: 0,
    visible: false,
    isGreen: false,
    fadeAlpha: 0,
  });

  const onProgressRef = useRef(onProgressUpdate);
  onProgressRef.current = onProgressUpdate;

  // Measure cards whenever layout changes
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const next = buildSerpentinePath(container, cardRefs.current.slice(0, stepCount));
      setBuiltPath(next);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    cardRefs.current.forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [containerRef, cardRefs, stepCount]);

  // Sample exact card hit fractions once SVG path updates
  useLayoutEffect(() => {
    const pathEl = pathRef.current;
    const container = containerRef.current;
    if (!pathEl || !container || !builtPath) return;

    const len = pathEl.getTotalLength();
    setTotalLength(len);
    const hits = sampleCardHits(pathEl, container, cardRefs.current.slice(0, stepCount));
    setBuiltPath((prev) => (prev ? { ...prev, hitFractions: hits } : prev));
  }, [builtPath?.d, containerRef, cardRefs, stepCount]);

  // Start sweeping once #protocol enters viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [containerRef]);

  const stickLength = useMemo(() => {
    if (!totalLength) return 180;
    return Math.min(230, Math.max(150, totalLength * 0.068));
  }, [totalLength]);

  // Continuous animation loop (or snapped to pinned card when hovered/clicked)
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl || !builtPath || !totalLength || !inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const step7Frac = builtPath.hitFractions[stepCount - 1] ?? 0.85;
      const targetLen = step7Frac * totalLength;
      const pt = pathEl.getPointAtLength(targetLen);
      setBeamState({
        headLen: targetLen,
        tipX: pt.x,
        tipY: pt.y,
        angleDeg: 0,
        visible: true,
        isGreen: true,
        fadeAlpha: 0.9,
      });
      onProgressRef.current({
        touchingStep: stepCount - 1,
        reachedStep: stepCount - 1,
        isFinalPhase: true,
        visible: true,
      });
      return;
    }

    // If user hovered or clicked a card, anchor the magic wand tip right on that card
    if (paused && pinnedStep !== null && builtPath.hitFractions[pinnedStep] !== undefined) {
      const targetLen = Math.min(totalLength, builtPath.hitFractions[pinnedStep] * totalLength);
      const pt = pathEl.getPointAtLength(targetLen);
      const prevPt = pathEl.getPointAtLength(Math.max(0, targetLen - 4));
      const angleDeg = (Math.atan2(pt.y - prevPt.y, pt.x - prevPt.x) * 180) / Math.PI;
      const isFinal = pinnedStep === stepCount - 1;

      setBeamState({
        headLen: targetLen,
        tipX: pt.x,
        tipY: pt.y,
        angleDeg,
        visible: true,
        isGreen: isFinal,
        fadeAlpha: 1,
      });
      onProgressRef.current({
        touchingStep: pinnedStep,
        reachedStep: pinnedStep,
        isFinalPhase: isFinal,
        visible: true,
      });
      return;
    }

    // Scenic cycle:
    // 0 -> 7.6s : Magic wand flies in from off-page left, glides across Row 1 -> U-turn -> Row 2 -> green at Step 07 -> exits off-page right
    // 7.6s -> 9.0s : Quiet off-screen pause (no visible bar!), Card 07 glow gently settles before next sweep
    const SWEEP_MS = 7600;
    const PAUSE_MS = 1400;
    const CYCLE_MS = SWEEP_MS + PAUSE_MS;
    const step7Frac = builtPath.hitFractions[stepCount - 1] ?? 0.82;
    const greenTriggerFrac = Math.max(0, step7Frac - 0.025);

    let rafId = 0;
    let startTs: number | null = null;
    let lastNotifiedStep = -2;
    let lastReached = -1;
    let lastGreen = false;

    const tick = (now: number) => {
      if (startTs === null) startTs = now;
      const elapsed = (now - startTs) % CYCLE_MS;

      if (elapsed > SWEEP_MS) {
        // Off-screen breather phase: progress bar/wand completely invisible
        if (lastNotifiedStep !== -1 || lastGreen) {
          lastNotifiedStep = -1;
          lastReached = -1;
          lastGreen = false;
          setBeamState((s) => (s.visible ? { ...s, visible: false, fadeAlpha: 0 } : s));
          onProgressRef.current({
            touchingStep: null,
            reachedStep: -1,
            isFinalPhase: false,
            visible: false,
          });
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Gentle ease-in-out glide with quick entry/exit momentum
      const rawT = elapsed / SWEEP_MS;
      // Head goes from 0 -> totalLength + stickLength so the trailing tail exits cleanly off the right edge
      const totalTravel = totalLength + stickLength;
      const headPos = rawT * totalTravel;
      const clampedTip = Math.min(totalLength, Math.max(0, headPos));
      const headFrac = clampedTip / totalLength;

      const pt = pathEl.getPointAtLength(clampedTip);
      const prevPt = pathEl.getPointAtLength(Math.max(0, clampedTip - 5));
      const angleDeg = (Math.atan2(pt.y - prevPt.y, pt.x - prevPt.x) * 180) / Math.PI;

      // Determine which card the wand is currently touching & highest card reached on this sweep
      let touching: number | null = null;
      let reached = -1;
      for (let i = 0; i < builtPath.hitFractions.length; i++) {
        const hf = builtPath.hitFractions[i];
        if (headPos <= totalLength && Math.abs(headFrac - hf) < 0.052) {
          touching = i;
        }
        if (headFrac >= hf - 0.015) {
          reached = i;
        }
      }

      const isGreen = headFrac >= greenTriggerFrac;
      // Fade in smoothly from very left, fade tail out softly as it exits far right
      const fadeAlpha =
        rawT < 0.04 ? rawT / 0.04 : rawT > 0.94 ? Math.max(0, (1 - rawT) / 0.06) : 1;

      setBeamState({
        headLen: headPos,
        tipX: pt.x,
        tipY: pt.y,
        angleDeg,
        visible: true,
        isGreen,
        fadeAlpha,
      });

      if (
        touching !== lastNotifiedStep ||
        reached !== lastReached ||
        isGreen !== lastGreen
      ) {
        lastNotifiedStep = touching ?? -99;
        lastReached = reached;
        lastGreen = isGreen;
        onProgressRef.current({
          touchingStep: touching,
          reachedStep: reached,
          isFinalPhase: isGreen,
          visible: true,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [builtPath, totalLength, stickLength, inView, paused, pinnedStep, stepCount]);

  if (!builtPath) return null;

  // Dash offset puts the visible stick segment `[headLen - stickLength, headLen]` along the path
  const dashOffset = stickLength - beamState.headLen;
  const strokeGradId = `be-magic-grad-${uid}`;
  const glowFilterId = `be-magic-glow-${uid}`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      aria-hidden="true"
      style={{
        opacity: beamState.visible ? beamState.fadeAlpha : 0,
        transition: "opacity 180ms ease-out",
      }}
    >
      <defs>
        <filter id={glowFilterId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Gradient shifts from burnt Bengal orange to molten 24k gold sheen on Step 07 */}
        <linearGradient
          id={strokeGradId}
          gradientUnits="userSpaceOnUse"
          x1={builtPath.minX}
          y1="0"
          x2={builtPath.maxX}
          y2="0"
        >
          <stop offset="0%" stopColor={beamState.isGreen ? "#fff3b0" : "#ffbb02"} />
          <stop offset="55%" stopColor={beamState.isGreen ? "#ffbb02" : "#ff6b1a"} />
          <stop offset="100%" stopColor={beamState.isGreen ? "#ff8c2f" : "#cc5406"} />
        </linearGradient>
      </defs>

      {/* Hidden geometry path used solely for exact path length & tangent measurement */}
      <path ref={pathRef} d={builtPath.d} fill="none" stroke="none" />

      {totalLength > 0 && beamState.visible && (
        <>
          {/* Outer soft luminous aura wand trail — disappears everywhere outside `stickLength` */}
          <path
            d={builtPath.d}
            fill="none"
            stroke={beamState.isGreen ? "rgba(255, 187, 2, 0.52)" : "rgba(255, 118, 34, 0.4)"}
            strokeWidth={11}
            strokeLinecap="round"
            strokeDasharray={`${stickLength} ${totalLength + stickLength * 2}`}
            strokeDashoffset={dashOffset}
            filter={`url(#${glowFilterId})`}
          />

          {/* Main magic stick shaft */}
          <path
            d={builtPath.d}
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={`${stickLength} ${totalLength + stickLength * 2}`}
            strokeDashoffset={dashOffset}
          />

          {/* Crisp bright core highlight inside the wand */}
          <path
            d={builtPath.d}
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeDasharray={`${stickLength * 0.55} ${totalLength + stickLength * 2}`}
            strokeDashoffset={dashOffset - stickLength * 0.45}
          />

          {/* Luminous directional Arrow / Magic Wand Tip riding the leading edge */}
          {beamState.headLen <= totalLength + 24 && (
            <g
              transform={`translate(${beamState.tipX}, ${beamState.tipY}) rotate(${beamState.angleDeg})`}
              filter={`url(#${glowFilterId})`}
            >
              {/* Soft outer halo behind arrow tip */}
              <circle
                r={12}
                fill={beamState.isGreen ? "rgba(255, 224, 102, 0.45)" : "rgba(255, 140, 47, 0.36)"}
              />
              {/* Sleek directional chevron arrow / magic-wand tip */}
              <path
                d="M -8 -6.5 L 9 0 L -8 6.5 L -3 0 Z"
                fill="#ffffff"
                stroke={beamState.isGreen ? "#ffbb02" : "#e06a12"}
                strokeWidth={1.4}
                strokeLinejoin="round"
              />
              {/* Tiny sparkling tip dot */}
              <circle
                cx={9}
                cy={0}
                r={2}
                fill={beamState.isGreen ? "#fff3b0" : "#ffbb02"}
              />
            </g>
          )}
        </>
      )}
    </svg>
  );
}
