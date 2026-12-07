import { useEffect, useRef, useState } from "react";
import topImg from "@assets/top_l_1783187570414.png";
import designImg from "@assets/design_l_1773334642896.webp";
import baseImg from "@assets/base_l_1773334642896.webp";
import screedImg from "@assets/screed_l_1773334642896.webp";
import primerImg from "@assets/primer_l_1773334642897.webp";
import concreteImg from "@assets/concret_1773334642895.webp";
import { cn } from "@/lib/utils";

type LayerId = "primer" | "screed" | "base" | "design" | "top";

type LayerSpec = {
  id: LayerId;
  number: string;
  name: string;
  tagline: string;
  benefits: [string, string];
  image: string;
  thumbBg: string;
  side: "left" | "right";
  stackedZ: number;
  expandedZ: number;
};

// Ordered bottom-to-top for 3D Z stacking
const LAYER_SPECS: LayerSpec[] = [
  {
    id: "primer",
    number: "05",
    name: "Primer",
    tagline: "Deep-penetrating bonding grip",
    benefits: ["Seals concrete & vapor", "Prevents peeling & flaking"],
    image: primerImg,
    thumbBg: "bg-amber-900/90",
    side: "right",
    stackedZ: 0,
    expandedZ: 0,
  },
  {
    id: "screed",
    number: "04",
    name: "Screed",
    tagline: "Self-levelling — eliminates dips",
    benefits: ["Laser-flat slab leveling", "High compressive strength"],
    image: screedImg,
    thumbBg: "bg-stone-700",
    side: "left",
    stackedZ: 14,
    expandedZ: 76,
  },
  {
    id: "base",
    number: "03",
    name: "Base Coat",
    tagline: "High-build pigmented structural base",
    benefits: ["True colour lock & cushion", "Bridges hairline stress"],
    image: baseImg,
    thumbBg: "bg-zinc-900",
    side: "right",
    stackedZ: 28,
    expandedZ: 152,
  },
  {
    id: "design",
    number: "02",
    name: "Design Layer",
    tagline: "Artistic metallic or Alpona finish",
    benefits: ["3D depth & mirror swirl", "Grout-free easy cleaning"],
    image: designImg,
    thumbBg: "bg-slate-800",
    side: "left",
    stackedZ: 42,
    expandedZ: 228,
  },
  {
    id: "top",
    number: "01",
    name: "Top Coat",
    tagline: "Crystal-clear gloss protection",
    benefits: ["10-yr UV non-yellowing", "Scratch & chemical shield"],
    image: topImg,
    thumbBg: "bg-slate-50",
    side: "right",
    stackedZ: 56,
    expandedZ: 304,
  },
];

// Top-to-bottom display order for indicator dots & mobile switcher
const DISPLAY_ORDER: LayerSpec[] = [...LAYER_SPECS].reverse();

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const PERSPECTIVE_PX = 2000;
const DESKTOP_ISO_OFFSET_Y = 96;

/**
 * Projects a 3D isometric Z offset onto screen Y pixels relative to the isoGroup origin,
 * keeping 2D callout pointer lines aligned with each expanding 3D slab.
 */
function projectZToScreenY(tz: number, rotateXDeg: number): number {
  const rad = (rotateXDeg * Math.PI) / 180;
  const yCam = -tz * Math.sin(rad);
  const zCam = tz * Math.cos(rad);
  const perspectiveScale = PERSPECTIVE_PX / (PERSPECTIVE_PX - zCam);
  return yCam * perspectiveScale;
}

export default function EpoxyLayers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<LayerId | null>(null);
  const [selectedLayer, setSelectedLayer] = useState<LayerId | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<LayerId | null>(null);
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);

  const manualOverrideRef = useRef<LayerId | null>(null);
  const selectedLayerRef = useRef<LayerId | null>(null);
  selectedLayerRef.current = selectedLayer;
  manualOverrideRef.current = hoveredLayer ?? selectedLayer;

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const inView = rect.top <= windowHeight && rect.bottom >= 0;
      setIsInView(inView);
      if (!inView) {
        if (selectedLayerRef.current) {
          setSelectedLayer(null);
        }
        return;
      }

      const totalScroll = Math.max(1, rect.height - windowHeight);
      const currentScroll = -rect.top;
      const p = clamp(currentScroll / totalScroll, 0, 1);
      setProgress(p);

      if (!manualOverrideRef.current) {
        if (p < 0.08) {
          setActiveLayer(null);
        } else {
          // Walk focus sequentially 01 (Top Coat) -> 05 (Primer) across the scroll range
          const focusProgress = clamp((p - 0.12) / 0.8, 0, 1);
          const idx = clamp(
            Math.round(focusProgress * (DISPLAY_ORDER.length - 1)),
            0,
            DISPLAY_ORDER.length - 1,
          );
          setActiveLayer(DISPLAY_ORDER[idx].id);
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const focal: LayerId | null = hoveredLayer ?? selectedLayer ?? activeLayer;

  // Expansion finishes cleanly by ~68% scroll so users can inspect all separated layers
  const ep = easeInOutQuad(clamp(progress * 1.48, 0, 1));
  const rotateXDeg = lerp(57, 50, ep);
  const rotateZDeg = lerp(-45, -43, ep);

  // Smoothly reveal side callouts as layers lift apart vertically
  const calloutReveal = clamp((ep - 0.12) / 0.42, 0, 1);
  const isSticky = progress > 0 && progress < 0.99 && isInView;

  const activeSpec =
    DISPLAY_ORDER.find((item) => item.id === focal) ?? DISPLAY_ORDER[0];

  const handleSelectLayer = (id: LayerId) => {
    setSelectedLayer((prev) => (prev === id ? null : id));
    setActiveLayer(id);
  };

  return (
    <section
      className="relative bg-background text-foreground font-sans"
      id="engineered-system"
      aria-label="Engineered 5-Layer Epoxy System"
    >
      {/* Fixed top scroll progress indicator while section is pinned */}
      <div
        className={cn(
          "fixed top-0 left-0 h-[3px] bg-gradient-to-r from-orange-500 to-orange-700 z-[999] transition-opacity duration-300 pointer-events-none",
          isSticky ? "opacity-100" : "opacity-0",
        )}
        style={{ width: `${progress * 100}%` }}
      />

      <div ref={containerRef} className="h-[340vh] md:h-[380vh]">
        <div className="sticky top-0 h-screen min-h-[640px] w-full overflow-hidden flex flex-col justify-between bg-[radial-gradient(ellipse_75%_65%_at_50%_52%,hsl(var(--muted)/0.55)_0%,hsl(var(--background))_100%)] px-4 pt-20 pb-20 sm:pt-24 md:pb-6">
          {/* Subtle architectural dot texture */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.055)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-45" />

          {/* Ambient warm glow behind stack */}
          <div
            className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-[75px] md:blur-[110px] pointer-events-none transition-[width,height,opacity] duration-150 ease-out"
            style={{
              width: `${220 + ep * 420}px`,
              height: `${220 + ep * 420}px`,
              opacity: 0.08 + ep * 0.36,
            }}
          />

          {/* Top centered eyebrow */}
          <div className="relative z-20 text-center shrink-0">
            <p className="text-[10px] sm:text-xs tracking-[0.22em] uppercase font-semibold text-[#ea580c]">
              <span className="font-bengali">প্রযুক্তিগত কাঠামো</span> • Engineered System
            </p>
          </div>

          {/* Center interactive stage: giant watermark + 3D isometric stack + desktop side callouts */}
          <div className="relative flex-1 w-full max-w-6xl mx-auto flex items-center justify-center min-h-0">
            {/* Giant architectural watermark behind 3D stack */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center text-center z-0 leading-[0.88] -translate-y-4 md:translate-y-0"
            >
              <span
                className="font-display font-bold tracking-tight bg-gradient-to-b from-[#9bb8bf]/80 via-[#b4cdcf]/65 to-[#cde0de]/45 bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(24,48,54,0.06)]"
                style={{ fontSize: "clamp(64px, 8.5vw, 122px)" }}
              >
                5
              </span>
              <span
                className="font-display font-bold uppercase tracking-[0.09em] bg-gradient-to-b from-[#8da8b3]/70 via-[#aac3c8]/55 to-[#c8dbd9]/38 bg-clip-text text-transparent -mt-1"
                style={{ fontSize: "clamp(52px, 8.8vw, 126px)" }}
              >
                LAYER
              </span>
              <span
                className="font-display font-bold uppercase tracking-[0.06em] whitespace-nowrap bg-gradient-to-b from-[#7f97a3]/75 via-[#9ab0ba]/55 to-[#bccdd4]/40 bg-clip-text text-transparent mt-1"
                style={{ fontSize: "clamp(30px, 6vw, 84px)" }}
              >
                ONE PERFECT
              </span>
              <span
                className="font-display font-bold uppercase tracking-[0.09em] bg-gradient-to-b from-[#8da8b5]/68 via-[#abc2cc]/50 to-[#cbdce0]/32 bg-clip-text text-transparent mt-1"
                style={{ fontSize: "clamp(48px, 7.8vw, 110px)" }}
              >
                FLOOR
              </span>
            </div>

            {/* 3D Isometric Stack Anchor */}
            <div
              className="relative z-10 w-full h-full flex items-center justify-center"
              style={{
                perspective: `${PERSPECTIVE_PX}px`,
                perspectiveOrigin: "50% 42%",
              }}
            >
              {/* Soft floor shadow beneath concrete base */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[76%] md:top-[78%] -translate-x-1/2 w-[230px] md:w-[320px] h-[42px] bg-[radial-gradient(ellipse,rgba(0,0,0,0.16)_0%,transparent_72%)] blur-[16px] pointer-events-none"
              />

              {/* Centered isometric anchor positioned at lower-middle so layers expand upward cleanly */}
              <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] translate-y-[26px] md:translate-y-[96px] scale-[0.74] sm:scale-[0.84] md:scale-100">
                {/* Fixed concrete foundation slab */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: "rotateX(57deg) rotateZ(-45deg)",
                  }}
                >
                  <div
                    className="absolute w-[250px] h-[250px] left-1/2 top-1/2"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: "translate3d(-125px, -125px, -90px)",
                    }}
                  >
                    <img
                      src={concreteImg}
                      alt="Prepared concrete substrate slab"
                      className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl scale-[1.82]"
                      style={{
                        transform: "rotateZ(45deg) rotateX(-57deg)",
                        transformOrigin: "center center",
                        maskImage:
                          "linear-gradient(to top, transparent 22%, black 58%)",
                        WebkitMaskImage:
                          "linear-gradient(to top, transparent 20%, black 54%)",
                      }}
                    />
                  </div>
                </div>

                {/* Expanding 5-layer isometric stack */}
                <div
                  id="isoGroup"
                  className="absolute inset-0"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateX(${rotateXDeg}deg) rotateZ(${rotateZDeg}deg)`,
                  }}
                >
                  {LAYER_SPECS.map((layer) => {
                    const tz = lerp(layer.stackedZ, layer.expandedZ, ep);
                    const isFocused = focal === layer.id;

                    return (
                      <button
                        key={layer.id}
                        id={`lc-${layer.id}`}
                        type="button"
                        aria-label={`${layer.name}: ${layer.tagline}`}
                        aria-pressed={isFocused}
                        className="absolute w-[250px] h-[250px] left-1/2 top-1/2 cursor-pointer border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-2xl"
                        style={{
                          transformStyle: "preserve-3d",
                          transform: `translate3d(-125px, -125px, ${tz}px)`,
                        }}
                        onClick={() => handleSelectLayer(layer.id)}
                        onMouseEnter={() => setHoveredLayer(layer.id)}
                        onMouseLeave={() => setHoveredLayer(null)}
                      >
                        <img
                          src={layer.image}
                          alt={layer.name}
                          className={cn(
                            "absolute inset-0 w-full h-full object-contain transition-all duration-300 pointer-events-none",
                            isFocused
                              ? "opacity-100 scale-[1.13] drop-shadow-[0_20px_32px_rgba(234,88,12,0.28)]"
                              : "opacity-95 scale-[1.02] drop-shadow-xl",
                          )}
                          style={{
                            transform: `rotateZ(${-rotateZDeg}deg) rotateX(${-rotateXDeg}deg)`,
                            transformOrigin: "center center",
                          }}
                        />

                        {/* Specular glass reflection sweep on Top Coat */}
                        {layer.id === "top" && (
                          <div
                            className="absolute inset-0 pointer-events-none overflow-hidden rounded-[20px]"
                            style={{
                              maskImage: `url(${topImg})`,
                              maskSize: "contain",
                              maskPosition: "center",
                              maskRepeat: "no-repeat",
                              WebkitMaskImage: `url(${topImg})`,
                              WebkitMaskSize: "contain",
                              WebkitMaskPosition: "center",
                              WebkitMaskRepeat: "no-repeat",
                              transform: `rotateZ(${-rotateZDeg}deg) rotateX(${-rotateXDeg}deg) scale(1.06)`,
                              transformOrigin: "center center",
                            }}
                          >
                            <div className="absolute top-0 -left-[100%] w-[150%] h-full bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12 animate-glass-sweep" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DESKTOP CALLOUTS + POINTER LINES BESIDE EACH EXPANDED LAYER (md+) */}
              <div
                className="hidden md:block absolute inset-0 pointer-events-none z-20"
                style={{
                  opacity: calloutReveal,
                  transition: "opacity 160ms linear",
                }}
              >
                {DISPLAY_ORDER.map((layer) => {
                  const tz = lerp(layer.stackedZ, layer.expandedZ, ep);
                  const screenY = projectZToScreenY(tz, rotateXDeg);
                  const isFocused = focal === layer.id;
                  const isRight = layer.side === "right";

                  return (
                    <div
                      key={layer.id}
                      className="absolute left-0 right-0 top-1/2"
                      style={{
                        transform: `translateY(${DESKTOP_ISO_OFFSET_Y + screenY}px) translateY(-50%)`,
                      }}
                    >
                      {/* Pointer dot on slab + crisp horizontal leader line */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute top-1/2 -translate-y-1/2 flex items-center transition-all duration-300",
                          isRight
                            ? "left-[calc(50%+34px)] lg:left-[calc(50%+44px)] flex-row"
                            : "right-[calc(50%+34px)] lg:right-[calc(50%+44px)] flex-row-reverse",
                        )}
                      >
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full shrink-0 transition-all duration-300",
                            isFocused
                              ? "bg-orange-500 ring-4 ring-orange-500/25 scale-110"
                              : "bg-foreground/75",
                          )}
                        />
                        <span
                          className={cn(
                            "h-[1px] w-[66px] lg:w-[108px] transition-all duration-300",
                            isFocused
                              ? isRight
                                ? "bg-gradient-to-r from-orange-500 to-orange-400/70"
                                : "bg-gradient-to-l from-orange-500 to-orange-400/70"
                              : "bg-foreground/35",
                          )}
                        />
                      </div>

                      {/* Frosted callout card with thumbnail, layer name & benefits */}
                      <button
                        type="button"
                        data-testid={`layer-callout-${layer.id}`}
                        onClick={() => handleSelectLayer(layer.id)}
                        onMouseEnter={() => setHoveredLayer(layer.id)}
                        onMouseLeave={() => setHoveredLayer(null)}
                        aria-label={`${layer.name}: ${layer.tagline}. ${layer.benefits.join(". ")}`}
                        aria-pressed={isFocused}
                        className={cn(
                          "pointer-events-auto absolute top-1/2 -translate-y-1/2 text-left rounded-2xl border backdrop-blur-md px-3 lg:px-3.5 py-2 transition-all duration-300 cursor-pointer w-[212px] lg:w-[272px] xl:w-[292px]",
                          isRight
                            ? "left-[calc(50%+104px)] lg:left-[calc(50%+156px)]"
                            : "right-[calc(50%+104px)] lg:right-[calc(50%+156px)]",
                          isFocused
                            ? "bg-white/95 border-orange-400/70 shadow-[0_14px_34px_rgba(234,88,12,0.14)] scale-[1.02]"
                            : "bg-white/85 border-border/60 shadow-[0_8px_24px_rgba(0,0,0,0.05)] hover:bg-white/95 hover:border-border",
                        )}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className={cn(
                              "w-8 h-8 lg:w-9 lg:h-9 rounded-xl shrink-0 border border-black/10 overflow-hidden flex items-center justify-center p-0.5 mt-0.5",
                              layer.thumbBg,
                            )}
                          >
                            <img
                              src={layer.image}
                              alt=""
                              className="w-full h-full object-contain scale-[1.35] drop-shadow-xs"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-semibold text-xs lg:text-sm text-foreground leading-tight">
                                {layer.name}
                              </span>
                              <span
                                className={cn(
                                  "font-display text-[11px] font-semibold italic tabular-nums",
                                  isFocused
                                    ? "text-orange-600"
                                    : "text-muted-foreground/70",
                                )}
                              >
                                {layer.number}
                              </span>
                            </div>
                            <p className="text-[11px] text-muted-foreground leading-tight mt-0.5 truncate">
                              {layer.tagline}
                            </p>

                            {/* Layer benefits list */}
                            <ul className="mt-1 space-y-0.5 border-t border-border/45 pt-1">
                              {layer.benefits.map((benefit) => (
                                <li
                                  key={benefit}
                                  className={cn(
                                    "flex items-center gap-1.5 text-[10px] lg:text-[11px] leading-tight",
                                    isFocused
                                      ? "text-foreground font-medium"
                                      : "text-foreground/75",
                                  )}
                                >
                                  <span
                                    aria-hidden="true"
                                    className={cn(
                                      "h-1.5 w-1.5 rounded-full shrink-0",
                                      isFocused
                                        ? "bg-orange-500"
                                        : "bg-teal-600/70",
                                    )}
                                  />
                                  <span className="truncate">{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MOBILE LAYER INDICATOR CARD & SELECTOR (< md) */}
          <div className="relative z-20 md:hidden w-full max-w-md mx-auto shrink-0 space-y-2.5">
            <div className="rounded-2xl border border-orange-300/60 bg-white/95 backdrop-blur-md px-3.5 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.07)]">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl shrink-0 border border-black/10 overflow-hidden flex items-center justify-center p-0.5",
                    activeSpec.thumbBg,
                  )}
                >
                  <img
                    src={activeSpec.image}
                    alt={activeSpec.name}
                    className="w-full h-full object-contain scale-[1.35]"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold text-sm text-foreground">
                      {activeSpec.name}
                    </span>
                    <span className="font-display text-xs font-semibold italic text-orange-600">
                      Layer {activeSpec.number} / 05
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {activeSpec.tagline}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeSpec.benefits.map((benefit) => (
                      <span
                        key={benefit}
                        className="inline-flex items-center gap-1 rounded-full bg-orange-50 border border-orange-200/80 px-2 py-0.5 text-[10px] font-medium text-orange-950"
                      >
                        <span className="h-1 w-1 rounded-full bg-orange-500" />
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="grid grid-cols-5 gap-1.5"
              role="group"
              aria-label="Select epoxy floor layer"
            >
              {DISPLAY_ORDER.map((layer) => {
                const isSelected = activeSpec.id === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => handleSelectLayer(layer.id)}
                    aria-label={`${layer.number} ${layer.name}`}
                    aria-pressed={isSelected}
                    className={cn(
                      "rounded-xl border px-1.5 py-1.5 text-center transition-all text-[10px] font-semibold leading-tight",
                      isSelected
                        ? "border-orange-500 bg-orange-500 text-white shadow-sm"
                        : "border-border/70 bg-white/80 text-foreground/80 hover:bg-white",
                    )}
                  >
                    <span className="block text-[9px] opacity-80">
                      {layer.number}
                    </span>
                    <span className="block truncate">
                      {layer.name.replace(" Layer", "").replace(" Coat", "")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom frosted explanatory caption matching architectural layout */}
          <div className="hidden md:block relative z-20 mx-auto max-w-md rounded-3xl border border-white/80 bg-white/85 backdrop-blur-md px-7 py-4 text-center shadow-[0_12px_36px_rgba(0,0,0,0.06)] shrink-0">
            <p className="text-xs lg:text-[13px] text-muted-foreground leading-relaxed">
              Scroll to explore each structural layer of our premium epoxy system
              — from deep-penetrating bonding primer to the final scratch-resistant
              gloss coat.
            </p>
          </div>
        </div>
      </div>

      {/* Side vertical progress track + clickable 01-05 layer dots */}
      <div
        className={cn(
          "fixed right-3 md:right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-[100] transition-opacity duration-300 pointer-events-none md:pointer-events-auto",
          isSticky ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="w-[2px] h-10 md:h-14 bg-border rounded-full overflow-hidden">
          <div
            className="w-full bg-orange-500 rounded-full transition-[height] duration-100 ease-linear"
            style={{ height: `${progress * 100}%` }}
          />
        </div>
        <div className="flex flex-col gap-1.5 pointer-events-auto">
          {DISPLAY_ORDER.map((layer) => {
            const isFocal = focal === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                aria-label={`Jump to ${layer.name}`}
                aria-pressed={isFocal}
                onClick={() => handleSelectLayer(layer.id)}
                className={cn(
                  "rounded-full transition-all duration-300 cursor-pointer border-0 p-0",
                  isFocal
                    ? "w-2 h-2 md:w-2.5 md:h-2.5 bg-orange-500 scale-125"
                    : "w-1.5 h-1.5 bg-border hover:bg-muted-foreground",
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
