import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Home } from "lucide-react";
import { useLocation } from "wouter";

import logoImg from "@assets/Screenshot_2026-04-05_174356_1775577488474.webp";
import coverTextureImg from "@/assets/book/cover-texture.webp";
import metallicFloorImg from "@/assets/book/metallic-floor.webp";
import threeDFloorImg from "@/assets/book/3d-floor.webp";
import flakeFloorImg from "@/assets/book/flake-floor.webp";
import industrialFloorImg from "@/assets/book/industrial-floor.webp";
import riverTableImg from "@/assets/book/river-table.webp";
import { BengalEpoxyWatermark } from "./BengalEpoxyWatermark";
import "@/pages/catalog-book.css";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_SHEETS = 7;
const PAGE_W = 400;
const PAGE_H = 566;
const TURN_DURATION_MS = 900;

const COLOUR_SWATCHES = [
  { name: "Hooghly Teal", code: "BE-101", c1: "#0f5f5c", c2: "#12807b" },
  { name: "Sundarban Jade", code: "BE-102", c1: "#1f6f4a", c2: "#2f8f5f" },
  { name: "Monsoon Slate", code: "BE-103", c1: "#4b5a66", c2: "#6b7a86" },
  { name: "Copper Court", code: "BE-104", c1: "#b87333", c2: "#d99a55" },
  { name: "Jamuna Pearl", code: "BE-105", c1: "#cfd4d8", c2: "#eef1f3" },
  { name: "Midnight Dak", code: "BE-106", c1: "#14202b", c2: "#23374a" },
  { name: "Terracotta Rickshaw", code: "BE-107", c1: "#b5542d", c2: "#d4754a" },
  { name: "Ivory Howrah", code: "BE-108", c1: "#e9e2d0", c2: "#f7f2e6" },
  { name: "Mishti Rose", code: "BE-109", c1: "#c98a8a", c2: "#e2b3ab" },
  { name: "Paddy Gold", code: "BE-110", c1: "#c9a227", c2: "#e0be55" },
  { name: "Char Kali", code: "BE-111", c1: "#1c1c1e", c2: "#3a3a3f" },
  { name: "Lagoon Nil", code: "BE-112", c1: "#1668b0", c2: "#3f93d4" },
];

function AlponaMotif({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 88 C20 70 14 40 32 26 C46 15 66 22 68 40 C70 56 54 64 44 55 C37 48 42 37 51 39"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="50" cy="90" r="2.4" fill="currentColor" />
      <circle cx="26" cy="70" r="2" fill="currentColor" />
      <circle cx="76" cy="70" r="2" fill="currentColor" />
    </svg>
  );
}

function getClosedScale() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  return vw < 640
    ? Math.min(0.46, (vw - 48) / PAGE_W, (vh * 0.4) / PAGE_H)
    : Math.min(0.6, (vh * 0.44) / PAGE_H);
}

function getOpenScale() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  return Math.min((vw - 28) / (PAGE_W * 2 + 40), (vh - 175) / (PAGE_H + 40), 1);
}

interface BookHeroSectionProps {
  isModalOpen: boolean;
}

export function BookHeroSection({ isModalOpen }: BookHeroSectionProps) {
  const [, setLocation] = useLocation();

  const wrapperRef = useRef<HTMLDivElement>(null);
  const auroraCanvasRef = useRef<HTMLCanvasElement>(null);
  const glitterCanvasRef = useRef<HTMLCanvasElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroWatermarkRef = useRef<HTMLDivElement>(null);
  const scrollRigRef = useRef<HTMLDivElement>(null);
  const floatRigRef = useRef<HTMLDivElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);
  const bookScalerRef = useRef<HTMLDivElement>(null);
  const bookOpenShiftRef = useRef<HTMLDivElement>(null);
  const sheet0Ref = useRef<HTMLElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);

  const scrollEndRef = useRef<number>(1400);
  const isOpenedRef = useRef(false);
  const isModalOpenRef = useRef(isModalOpen);
  const auroraHiddenRef = useRef(false);

  const [isOpened, setIsOpened] = useState(false);
  const [currentSheet, setCurrentSheet] = useState(1);
  const [turningSheet, setTurningSheet] = useState<number | null>(null);
  const [showHomeBadge, setShowHomeBadge] = useState(false);
  const currentSheetRef = useRef(1);
  const busyRef = useRef(false);
  const touchXRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setShowHomeBadge((prev) => !prev);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    currentSheetRef.current = currentSheet;
  }, [currentSheet]);

  useEffect(() => {
    isOpenedRef.current = isOpened;
  }, [isOpened]);

  useEffect(() => {
    isModalOpenRef.current = isModalOpen;
  }, [isModalOpen]);

  // Aurora & Glitter Canvas Loop (lightweight & automatically paused when scrolled away)
  useEffect(() => {
    const auroraCanvas = auroraCanvasRef.current;
    const glitterCanvas = glitterCanvasRef.current;
    if (!auroraCanvas || !glitterCanvas) return;

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const auroraCtx = auroraCanvas.getContext("2d");
    const glitterCtx = glitterCanvas.getContext("2d");
    if (!auroraCtx || !glitterCtx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    let rafId = 0;
    let time = 0;
    let lastFrameTime = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      // Render background aurora at 0.5x on mobile for fast GPU fill
      const scale = isMobile ? 0.5 : 1;
      auroraCanvas.width = Math.max(1, Math.round(width * scale));
      auroraCanvas.height = Math.max(1, Math.round(height * scale));
      glitterCanvas.width = width;
      glitterCanvas.height = height;
    };
    window.addEventListener("resize", resize);
    resize();

    const auroraBands = [
      { color: "rgba(255, 122, 0, 0.15)", offset: 0, amp: 120, freq: 1.2, width: 200 },
      { color: "rgba(255, 215, 0, 0.15)", offset: 20, amp: 150, freq: 0.8, width: 300 },
      { color: "rgba(227, 24, 55, 0.12)", offset: 40, amp: 90, freq: 1.5, width: 250 },
      { color: "rgba(46, 139, 87, 0.15)", offset: 60, amp: 200, freq: 0.9, width: 400 },
    ];

    class Glitter {
      x = 0;
      y = 0;
      size = 1;
      speedY = 0.2;
      speedX = 0;
      opacity = 0.6;
      twinkleSpeed = 0.02;

      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = width / 2 + (Math.random() - 0.5) * 300;
        this.y = initial ? Math.random() * height : -20;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedY = Math.random() * 0.3 + 0.1;
        this.speedX = Math.sin(Math.random() * Math.PI * 2) * 0.1;
        this.opacity = Math.random() * 0.6 + 0.4;
        this.twinkleSpeed = Math.random() * 0.03 + 0.01;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(time * 10 + this.y * 0.01) * 0.1;
        this.opacity += Math.sin(time * 50 * this.twinkleSpeed) * 0.02;
        if (this.y > height + 20) {
          this.reset();
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.translate(this.x, this.y);
        const currentAlpha = Math.max(0, Math.min(1, this.opacity));
        const distFromCenter = Math.abs(this.x - width / 2);
        const edgeFade = Math.max(0, 1 - distFromCenter / 150);
        ctx.globalAlpha = currentAlpha * edgeFade;
        ctx.fillStyle = "#FFD700";

        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.quadraticCurveTo(0, 0, this.size, 0);
        ctx.quadraticCurveTo(0, 0, 0, this.size);
        ctx.quadraticCurveTo(0, 0, -this.size, 0);
        ctx.quadraticCurveTo(0, 0, 0, -this.size);
        ctx.fill();
        ctx.restore();
      }
    }

    const glitterCount = isMobile ? 48 : 110;
    const glitters = Array.from({ length: glitterCount }, () => new Glitter());

    const renderLoop = (now: number) => {
      rafId = requestAnimationFrame(renderLoop);
      if (auroraHiddenRef.current || document.hidden) return;
      // Cap mobile canvas at ~30fps to leave main thread snappy for scroll/touch
      if (isMobile && now - lastFrameTime < 32) return;
      lastFrameTime = now;

      const aw = auroraCanvas.width;
      const ah = auroraCanvas.height;
      const scale = aw / Math.max(1, width);

      auroraCtx.clearRect(0, 0, aw, ah);
      time += 0.005;

      auroraBands.forEach((band, index) => {
        auroraCtx.beginPath();
        auroraCtx.lineWidth = band.width * scale;
        auroraCtx.strokeStyle = band.color;

        const startX = (width / 2 + Math.sin(time * band.freq + band.offset) * 300) * scale;
        auroraCtx.moveTo(startX, -200 * scale);

        const cp1x = startX + Math.sin(time + index) * band.amp * 2 * scale;
        const cp1y = ah * 0.4;
        const cp2x = startX - Math.sin(time - index) * band.amp * 2 * scale;
        const cp2y = ah * 0.8;
        const endX = startX + Math.cos(time + index) * 150 * scale;
        const endY = ah + 200 * scale;

        auroraCtx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
        auroraCtx.stroke();
      });

      glitterCtx.clearRect(0, 0, width, height);
      glitters.forEach((g) => {
        g.update();
        g.draw(glitterCtx);
      });
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // GSAP Scroll-to-Open Choreography
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const scrollDist = 1400;
      scrollEndRef.current = scrollDist;

      gsap.set(floatRigRef.current, {
        rotationX: 15,
        rotationY: -20,
        rotationZ: 5,
        y: 0,
      });
      gsap.set(scrollRigRef.current, {
        y: () => (window.innerWidth < 640 ? window.innerHeight * 0.13 : window.innerHeight * 0.22),
      });
      gsap.set(bookScalerRef.current, { scale: () => getClosedScale() });
      gsap.set(bookOpenShiftRef.current, { x: -(PAGE_W / 2) });
      gsap.set(sheet0Ref.current, { rotationY: 0, zIndex: 10 });
      gsap.set(floorShadowRef.current, { opacity: 1, scale: 1 });
      gsap.set(controlsRef.current, { opacity: 0, y: 16, pointerEvents: "none" });

      const floatAnim = gsap.to(floatRigRef.current, {
        y: "-=36",
        rotationX: "+=10",
        rotationY: "-=8",
        rotationZ: "+=3",
        duration: 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      const shadowAnim = gsap.to(floorShadowRef.current, {
        scale: 1.28,
        opacity: 0.35,
        duration: 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: `+=${scrollDist}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress > 0.01) {
              floatAnim.pause();
              shadowAnim.pause();
            } else {
              floatAnim.play();
              shadowAnim.play();
            }
            auroraHiddenRef.current = self.progress >= 0.48;

            const openedNow = self.progress >= 0.94;
            if (openedNow !== isOpenedRef.current) {
              isOpenedRef.current = openedNow;
              setIsOpened(openedNow);
              if (!openedNow) {
                setCurrentSheet(1);
                setTurningSheet(null);
                busyRef.current = false;
              }
            }
          },
        },
      });

      tl.to(
        floatRigRef.current,
        { rotationX: 0, rotationY: 0, rotationZ: 0, y: 0, duration: 1, ease: "power2.inOut" },
        0,
      )
        .to(floorShadowRef.current, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, 0)
        .to(scrollRigRef.current, { y: -22, duration: 1.1, ease: "power2.inOut" }, 0)
        .to(heroTextRef.current, { opacity: 0, y: -50, duration: 0.8, ease: "power1.inOut" }, 0)
        .to(heroWatermarkRef.current, { opacity: 0, duration: 0.9, ease: "power1.inOut" }, 0)
        .to(
          [auroraCanvasRef.current, glitterCanvasRef.current],
          { opacity: 0, duration: 1, ease: "power1.inOut" },
          0,
        );

      tl.to(
        sheet0Ref.current,
        {
          rotationY: -180,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: function () {
            const rot = Number(gsap.getProperty(sheet0Ref.current, "rotationY"));
            if (sheet0Ref.current) {
              sheet0Ref.current.style.zIndex = rot < -90 ? "1" : "10";
            }
          },
        },
        0.85,
      )
        .to(bookOpenShiftRef.current, { x: 0, duration: 1.4, ease: "power2.inOut" }, 0.85)
        .to(
          bookScalerRef.current,
          { scale: () => getOpenScale(), duration: 1.4, ease: "power2.out" },
          0.85,
        );

      tl.to(
        controlsRef.current,
        { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.45, ease: "power2.out" },
        2.05,
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToOpenBook = useCallback(() => {
    window.scrollTo({ top: scrollEndRef.current, behavior: "smooth" });
  }, []);

  const scrollToCloseBook = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const triggerTurnVisual = useCallback((sheetIdx: number) => {
    setTurningSheet(sheetIdx);
    busyRef.current = true;
    window.setTimeout(() => {
      setTurningSheet((prev) => (prev === sheetIdx ? null : prev));
      busyRef.current = false;
    }, TURN_DURATION_MS);
  }, []);

  const next = useCallback(() => {
    if (!isOpenedRef.current) {
      scrollToOpenBook();
      return;
    }
    if (busyRef.current || currentSheetRef.current >= TOTAL_SHEETS) return;
    const sheetToTurn = currentSheetRef.current;
    triggerTurnVisual(sheetToTurn);
    setCurrentSheet((c) => Math.min(TOTAL_SHEETS, c + 1));
  }, [scrollToOpenBook, triggerTurnVisual]);

  const prev = useCallback(() => {
    if (!isOpenedRef.current || busyRef.current) return;
    if (currentSheetRef.current <= 1) {
      scrollToCloseBook();
      return;
    }
    const sheetToTurn = currentSheetRef.current - 1;
    triggerTurnVisual(sheetToTurn);
    setCurrentSheet((c) => Math.max(1, c - 1));
  }, [scrollToCloseBook, triggerTurnVisual]);

  const goTo = useCallback(
    (target: number) => {
      if (!isOpenedRef.current) {
        scrollToOpenBook();
        return;
      }
      if (busyRef.current) return;
      const clamped = Math.max(1, Math.min(TOTAL_SHEETS, target));
      if (clamped === currentSheetRef.current) return;

      busyRef.current = true;
      const step = clamped > currentSheetRef.current ? 1 : -1;
      let cursor = currentSheetRef.current;
      const tick = () => {
        if (cursor === clamped) return;
        const sheetToTurn = step > 0 ? cursor : cursor - 1;
        setTurningSheet(sheetToTurn);
        cursor += step;
        setCurrentSheet(cursor);
        if (cursor !== clamped) {
          window.setTimeout(tick, 120);
        } else {
          window.setTimeout(() => {
            setTurningSheet(null);
            busyRef.current = false;
          }, TURN_DURATION_MS);
        }
      };
      tick();
    },
    [scrollToOpenBook],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpenRef.current || !isOpenedRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(1);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(TOTAL_SHEETS);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev, goTo]);

  const handleBookClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isOpenedRef.current) {
      scrollToOpenBook();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const mid = rect.left + rect.width / 2;
    if (e.clientX >= mid) next();
    else prev();
  };

  const getSheetZIndex = (index: number) => {
    if (turningSheet === index) return 20;
    const flipped = index < currentSheet;
    return flipped ? index + 1 : TOTAL_SHEETS - index + 1;
  };

  const isFinished = isOpened && currentSheet === TOTAL_SHEETS;
  const bookClasses = [
    "book",
    !isOpened ? "closed is-scrubbing" : "",
    isFinished ? "finished" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div id="book-hero" className="be-catalog-hero-root">
      <div
        ref={wrapperRef}
        id="main-wrapper"
        className="relative h-screen w-full overflow-hidden"
      >
        <canvas
          ref={auroraCanvasRef}
          id="aurora-canvas"
          className="aurora-mask pointer-events-none absolute inset-0 z-0 opacity-80 blur-2xl sm:blur-[40px]"
        />
        <canvas
          ref={glitterCanvasRef}
          id="glitter-canvas"
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Blended Monumental Brand Watermark Behind/Below the Book */}
        <div
          ref={heroWatermarkRef}
          className="pointer-events-none absolute inset-x-0 top-[63%] z-[12] -translate-y-1/2 sm:bottom-[10%] sm:top-auto sm:translate-y-0"
        >
          <BengalEpoxyWatermark variant="hero" />
        </div>

        {/* Hero Top Bar */}
        <header className="pointer-events-auto absolute top-0 z-30 flex w-full items-center justify-between px-3.5 py-3.5 sm:px-5 sm:py-5 lg:px-12">
          <button
            type="button"
            onClick={() => setLocation("/")}
            aria-label="Bengal Epoxy — Go to Home"
            className="group inline-flex h-9 w-[156px] items-center justify-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-white/5 px-2.5 text-left backdrop-blur transition-all duration-300 hover:border-[#d4af37]/70 hover:bg-[#d4af37]/15 sm:h-auto sm:w-auto sm:justify-start sm:gap-2.5 sm:py-1.5 sm:pl-1.5 sm:pr-4"
            data-testid="button-catalog-home"
          >
            <span className="relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#d4af37]/40 bg-[#0b2320] shadow-inner sm:h-9 sm:w-9">
              <img
                src={logoImg}
                alt="Bengal Epoxy Logo"
                className={`absolute inset-0 h-full w-full rounded-full object-cover transition-all duration-500 ${
                  showHomeBadge
                    ? "scale-75 rotate-[-15deg] opacity-0 group-hover:scale-75 group-hover:opacity-0"
                    : "scale-100 rotate-0 opacity-100 group-hover:scale-75 group-hover:opacity-0"
                }`}
              />
              <Home
                className={`h-3.5 w-3.5 text-[#d4af37] transition-all duration-500 sm:h-4 sm:w-4 ${
                  showHomeBadge
                    ? "scale-100 rotate-0 opacity-100 group-hover:scale-110 group-hover:opacity-100"
                    : "scale-75 rotate-[15deg] opacity-0 group-hover:scale-110 group-hover:rotate-0 group-hover:opacity-100"
                }`}
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.11em] text-white sm:text-xs sm:tracking-[0.2em]">
                Bengal Epoxy
              </span>
              <span className="mt-0.5 whitespace-nowrap text-[7.5px] uppercase tracking-[0.14em] text-[#d4af37]/85 transition-opacity sm:mt-1 sm:text-[9px] sm:tracking-[0.22em]">
                {showHomeBadge ? "Return Home" : "Architectural"}
              </span>
            </span>
          </button>

          <a
            href="https://wa.me/919732990333?text=Hi%20Bengal%20Epoxy%2C%20I%20would%20like%20to%20book%20a%20free%20site%20visit%20from%20the%20catalogue."
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-[156px] items-center justify-center rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#d4af37] transition-colors duration-300 hover:bg-[#d4af37] hover:text-black sm:h-auto sm:w-auto sm:px-5 sm:py-2 sm:text-xs sm:tracking-[0.15em]"
          >
            Contact Us
          </a>
        </header>

        {/* Top Hero Typography */}
        <div
          ref={heroTextRef}
          id="hero-text"
          className="pointer-events-none absolute top-[15.5%] z-20 flex w-full flex-col items-center px-4 text-center sm:top-[11%]"
        >
          <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-[#d4af37]">
            Architectural Surfaces
          </p>
          <h1
            className="mb-4 text-5xl leading-[1.02] text-white md:text-7xl lg:text-8xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Art<span className="bindi-i">ı</span>stry
            <br />
            <span className="italic text-[#d4af37]">you walk on.</span>
          </h1>
          <p className="mx-auto max-w-md text-xs leading-relaxed text-gray-300/85 md:text-sm">
            Scroll to open the catalogue book, flip through pages, or continue down for the Smart
            Floor Finder &amp; Estimator.
          </p>
        </div>

        {/* Centered 3D Book Stage */}
        <div className="perspective-container pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <div ref={scrollRigRef} className="scroll-rig preserve-3d pointer-events-auto">
            <div ref={floorShadowRef} className="float-floor-shadow" />

            <div ref={floatRigRef} className="float-rig preserve-3d">
              <div ref={bookScalerRef} className="book-scaler preserve-3d">
                <div
                  ref={bookOpenShiftRef}
                  className={bookClasses}
                  onClick={handleBookClick}
                  onTouchStart={(e) => {
                    touchXRef.current = e.changedTouches[0].clientX;
                  }}
                  onTouchEnd={(e) => {
                    if (touchXRef.current === null) return;
                    const dx = e.changedTouches[0].clientX - touchXRef.current;
                    if (Math.abs(dx) > 40) {
                      if (dx < 0) next();
                      else prev();
                    }
                    touchXRef.current = null;
                  }}
                >
                  <div className="book-spread-shadow" />
                  <div className="book-edge edge-right" />
                  <div className="book-edge edge-left" />

                  {/* Sheet 0 : Cover / Studio Letter */}
                  <section
                    ref={sheet0Ref}
                    className={`sheet ${!isOpened ? "is-scrubbing" : "flipped"}`}
                    style={{ zIndex: isOpened ? 1 : 10 }}
                  >
                    <div
                      className="face front cover-face"
                      style={{
                        backgroundImage: `linear-gradient(rgba(8, 20, 22, 0.55), rgba(8, 20, 22, 0.68)), url(${coverTextureImg})`,
                      }}
                    >
                      <div className="cover-art">
                        <div className="cover-frame">
                          <p className="cover-bn">বেঙ্গল এপক্সি</p>
                          <h2 className="cover-title">
                            Bengal
                            <br />
                            Epoxy
                          </h2>
                          <div className="cover-rule" />
                          <p className="cover-sub">Product Catalogue</p>
                          <p className="cover-tag">Molten craft for modern floors &amp; furniture</p>
                          <p className="cover-foot">Vol. I · MMXXVI · Jhargram, West Bengal</p>
                        </div>
                        <p className="cover-hint">scroll or click to open</p>
                      </div>
                    </div>

                    <div className="face back">
                      <div className="page">
                        <p className="kicker">The Studio</p>
                        <h2 className="h-title">
                          A letter from
                          <br />
                          the pour room
                        </h2>
                        <p className="drop">
                          Every floor we pour begins as two quiet liquids — resin and hardener — and
                          ends as a single seamless sheet of stone-bright colour. Headquartered in
                          Jhargram, Bengal Epoxy installs floors, counters and river tables across
                          Kolkata, Kharagpur, Medinipur, Jhargram and Bankura.
                        </p>
                        <p>
                          Our palettes borrow from home — the teal of the Hooghly at dusk, jade from
                          the Sundarbans, copper from temple courts — and our patterns nod to
                          alpona, the painted floors of Bengali households.
                        </p>
                        <p>
                          Turn the page. Each spread is a collection we install, with honest
                          build-ups and indicative pricing.
                        </p>
                        <p className="sig">— Team Bengal Epoxy</p>
                        <AlponaMotif className="motif corner-br" />
                        <span className="folio">01</span>
                      </div>
                    </div>
                  </section>

                  {/* Sheet 1 : Contents / Metallic Marble */}
                  <section
                    className={`sheet ${currentSheet > 1 ? "flipped" : ""} ${turningSheet === 1 ? "turning" : ""}`}
                    style={{ zIndex: getSheetZIndex(1) }}
                  >
                    <div className="face front">
                      <div className="page">
                        <p className="kicker">Catalogue · Vol. I</p>
                        <h2 className="h-title">Contents</h2>
                        <ul className="toc">
                          {[
                            { num: "01", label: "Metallic Marble", pg: "03", sheet: 2 },
                            { num: "02", label: "3D Motif Floors", pg: "04", sheet: 2 },
                            { num: "03", label: "Flake & Quartz", pg: "05", sheet: 3 },
                            { num: "04", label: "Industrial Self-Levelling", pg: "06", sheet: 3 },
                            { num: "05", label: "River Tables & Décor", pg: "07", sheet: 4 },
                            { num: "", label: "Colour Chart", pg: "08", sheet: 4 },
                            { num: "", label: "The Process", pg: "09", sheet: 5 },
                            { num: "", label: "Partners & Care", pg: "10", sheet: 5 },
                            { num: "", label: "Visit · Contact", pg: "11", sheet: 6 },
                          ].map((entry) => (
                            <li
                              key={entry.pg}
                              className="toc-link"
                              onClick={(e) => {
                                e.stopPropagation();
                                goTo(entry.sheet);
                              }}
                            >
                              <span>
                                {entry.num && <em>{entry.num}</em>}
                                {entry.label}
                              </span>
                              <b>{entry.pg}</b>
                            </li>
                          ))}
                        </ul>
                        <p className="note-line">
                          All systems are poured on site by our own crews — never subcontracted.
                        </p>
                        <AlponaMotif className="motif corner-bl" />
                        <span className="folio">02</span>
                      </div>
                    </div>

                    <div className="face back">
                      <div className="page">
                        <p className="kicker">Collection 01 · মেটালিক</p>
                        <h2 className="h-title">Metallic Marble</h2>
                        <figure className="photo tilt-l">
                          <span className="tape t1" />
                          <span className="tape t2" />
                          <img
                            src={metallicFloorImg}
                            alt="Metallic marble epoxy floor in a showroom"
                            width={640}
                            height={427}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption>Pearl &amp; graphite pour, boutique showroom</figcaption>
                        </figure>
                        <p>
                          Pigmented metallic powders are drifted through a clear self-levelling
                          pour, so no two floors ever repeat. The result reads like polished marble —
                          but seamless, warmer underfoot, and far tougher.
                        </p>
                        <dl className="specs">
                          <div>
                            <dt>Build-up</dt>
                            <dd>Primer + metallic pour + PU seal</dd>
                          </div>
                          <div>
                            <dt>Thickness</dt>
                            <dd>5.0 mm</dd>
                          </div>
                          <div>
                            <dt>Pot life</dt>
                            <dd>≈ 40 min @ 30 °C</dd>
                          </div>
                          <div>
                            <dt>Foot traffic</dt>
                            <dd>24 h · full cure 7 days</dd>
                          </div>
                          <div>
                            <dt>Indicative</dt>
                            <dd>₹ 255–280 per sq ft installed</dd>
                          </div>
                        </dl>
                        <ul className="tags">
                          <li>Showrooms</li>
                          <li>Salons</li>
                          <li>Living rooms</li>
                        </ul>
                        <span className="folio">03</span>
                      </div>
                    </div>
                  </section>

                  {/* Sheet 2 : 3D Motif Floors / Flake & Quartz */}
                  <section
                    className={`sheet ${currentSheet > 2 ? "flipped" : ""} ${turningSheet === 2 ? "turning" : ""}`}
                    style={{ zIndex: getSheetZIndex(2) }}
                  >
                    <div className="face front">
                      <div className="page">
                        <p className="kicker">Collection 02 · থ্রিডি</p>
                        <h2 className="h-title">3D Motif Floors</h2>
                        <figure className="photo tilt-r">
                          <span className="tape t1" />
                          <span className="tape t2" />
                          <img
                            src={threeDFloorImg}
                            alt="3D epoxy floor with koi pond motif"
                            width={640}
                            height={427}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption>Koi lagoon sealed under crystal resin</figcaption>
                        </figure>
                        <p>
                          A printed or hand-painted mural — koi ponds, ocean beds, alpona florals —
                          is sealed beneath a deep crystal pour. The floor gains real visual depth
                          while staying a smooth, mop-clean surface.
                        </p>
                        <dl className="specs">
                          <div>
                            <dt>Build-up</dt>
                            <dd>Primer + motif + deep clear pour</dd>
                          </div>
                          <div>
                            <dt>Thickness</dt>
                            <dd>3.0 mm / 5.0 mm (Standard &amp; UV Vinyl)</dd>
                          </div>
                          <div>
                            <dt>Design</dt>
                            <dd>Any image, scaled to your slab</dd>
                          </div>
                          <div>
                            <dt>Foot traffic</dt>
                            <dd>48 h · full cure 7 days</dd>
                          </div>
                          <div>
                            <dt>Indicative</dt>
                            <dd>₹ 215–375 per sq ft installed</dd>
                          </div>
                        </dl>
                        <ul className="tags">
                          <li>Hotels</li>
                          <li>Lounges</li>
                          <li>Feature rooms</li>
                        </ul>
                        <span className="folio">04</span>
                      </div>
                    </div>

                    <div className="face back">
                      <div className="page">
                        <p className="kicker">Collection 03 · ফ্লেক</p>
                        <h2 className="h-title">Flake &amp; Quartz</h2>
                        <figure className="photo tilt-l">
                          <span className="tape t1" />
                          <span className="tape t2" />
                          <img
                            src={flakeFloorImg}
                            alt="Decorative flake epoxy garage floor"
                            width={640}
                            height={427}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption>Full-broadcast flake, residential garage</figcaption>
                        </figure>
                        <p>
                          Vinyl flakes or coloured quartz are broadcast to refusal into the wet base
                          coat, then locked under a satin clear. Cheerfully speckled, quietly
                          anti-slip, and almost impossible to stain.
                        </p>
                        <dl className="specs">
                          <div>
                            <dt>Build-up</dt>
                            <dd>Primer + base + broadcast + clear</dd>
                          </div>
                          <div>
                            <dt>Thickness</dt>
                            <dd>3.0 mm</dd>
                          </div>
                          <div>
                            <dt>Slip rating</dt>
                            <dd>R10 texture option</dd>
                          </div>
                          <div>
                            <dt>Foot traffic</dt>
                            <dd>24 h · vehicles 72 h</dd>
                          </div>
                          <div>
                            <dt>Indicative</dt>
                            <dd>₹ 140–165 per sq ft installed</dd>
                          </div>
                        </dl>
                        <ul className="tags">
                          <li>Garages</li>
                          <li>Clinics</li>
                          <li>Commercial kitchens</li>
                        </ul>
                        <span className="folio">05</span>
                      </div>
                    </div>
                  </section>

                  {/* Sheet 3 : Industrial Self-Levelling / River Tables */}
                  <section
                    className={`sheet ${currentSheet > 3 ? "flipped" : ""} ${turningSheet === 3 ? "turning" : ""}`}
                    style={{ zIndex: getSheetZIndex(3) }}
                  >
                    <div className="face front">
                      <div className="page">
                        <p className="kicker">Collection 04 · ইন্ডাস্ট্রিয়াল</p>
                        <h2 className="h-title">
                          Industrial
                          <br />
                          Self-Levelling
                        </h2>
                        <figure className="photo tilt-r">
                          <span className="tape t1" />
                          <span className="tape t2" />
                          <img
                            src={industrialFloorImg}
                            alt="Self-levelling epoxy floor in a warehouse"
                            width={640}
                            height={427}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption>Safety-green SL system with aisle marking</figcaption>
                        </figure>
                        <p>
                          High-build self-levelling epoxy for factories, pharma plants and
                          warehouses. Forklift-rated, dust-proof and resistant to oils, acids and
                          alkalis — with ESD and line-marking options.
                        </p>
                        <dl className="specs">
                          <div>
                            <dt>Build-up</dt>
                            <dd>Primer + SL 5.0–6.0 mm + topcoat</dd>
                          </div>
                          <div>
                            <dt>Compressive</dt>
                            <dd>&gt; 60 N/mm²</dd>
                          </div>
                          <div>
                            <dt>Options</dt>
                            <dd>ESD · anti-slip · coving</dd>
                          </div>
                          <div>
                            <dt>Foot traffic</dt>
                            <dd>24 h · heavy loads 72 h</dd>
                          </div>
                          <div>
                            <dt>Indicative</dt>
                            <dd>₹ 165–185 per sq ft installed</dd>
                          </div>
                        </dl>
                        <ul className="tags">
                          <li>Factories</li>
                          <li>Warehouses</li>
                          <li>Pharma</li>
                        </ul>
                        <span className="folio">06</span>
                      </div>
                    </div>

                    <div className="face back">
                      <div className="page">
                        <p className="kicker">Collection 05 · ডেকোর</p>
                        <h2 className="h-title">
                          River Tables
                          <br />
                          &amp; Décor Resins
                        </h2>
                        <figure className="photo tilt-l">
                          <span className="tape t1" />
                          <span className="tape t2" />
                          <img
                            src={riverTableImg}
                            alt="Walnut river table with sapphire epoxy"
                            width={640}
                            height={427}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption>Walnut &amp; sapphire deep-pour river table</figcaption>
                        </figure>
                        <p>
                          Slow-cure deep-pour resins for river tables, counters, wall art and
                          keepsakes — cast up to 50 mm per layer, bubble-free and glass-clear.
                          Food-safe topcoat available for counters.
                        </p>
                        <dl className="specs">
                          <div>
                            <dt>Mix ratio</dt>
                            <dd>2:1 by volume</dd>
                          </div>
                          <div>
                            <dt>Pour depth</dt>
                            <dd>Up to 50 mm per layer</dd>
                          </div>
                          <div>
                            <dt>Demould</dt>
                            <dd>48–72 h · full cure 14 days</dd>
                          </div>
                          <div>
                            <dt>Tints</dt>
                            <dd>Transparent, opaque or metallic</dd>
                          </div>
                          <div>
                            <dt>Indicative</dt>
                            <dd>Tables from ₹ 45,000</dd>
                          </div>
                        </dl>
                        <ul className="tags">
                          <li>Dining</li>
                          <li>Reception desks</li>
                          <li>Gifting</li>
                        </ul>
                        <span className="folio">07</span>
                      </div>
                    </div>
                  </section>

                  {/* Sheet 4 : Colour Chart / Process */}
                  <section
                    className={`sheet ${currentSheet > 4 ? "flipped" : ""} ${turningSheet === 4 ? "turning" : ""}`}
                    style={{ zIndex: getSheetZIndex(4) }}
                  >
                    <div className="face front">
                      <div className="page">
                        <p className="kicker">Palette · রং</p>
                        <h2 className="h-title">Colour Chart</h2>
                        <p className="chart-intro">
                          Twelve house tints, mixed to order. Custom matches on request.
                        </p>
                        <ul className="swatches">
                          {COLOUR_SWATCHES.map((swatch) => (
                            <li key={swatch.code}>
                              <i
                                style={{
                                  background: `linear-gradient(135deg, ${swatch.c1}, ${swatch.c2})`,
                                }}
                              />
                              <span>
                                {swatch.name}
                                <em>{swatch.code}</em>
                              </span>
                            </li>
                          ))}
                        </ul>
                        <span className="folio">08</span>
                      </div>
                    </div>

                    <div className="face back">
                      <div className="page">
                        <p className="kicker">Method · প্রক্রিয়া</p>
                        <h2 className="h-title">The Process</h2>
                        <ol className="steps">
                          <li>
                            <b>Grind &amp; moisture test</b>
                            <span>Diamond-grind the slab; vapour test before any pour.</span>
                            <em>Day 1</em>
                          </li>
                          <li>
                            <b>Prime</b>
                            <span>Penetrating epoxy primer seals pores and anchors the system.</span>
                            <em>Day 1</em>
                          </li>
                          <li>
                            <b>Design pour</b>
                            <span>Pigmented self-level, metallic drift or motif base goes down.</span>
                            <em>Day 2</em>
                          </li>
                          <li>
                            <b>Artwork &amp; broadcast</b>
                            <span>Swirls, flakes or 3D murals laid in while the pour is live.</span>
                            <em>Day 2</em>
                          </li>
                          <li>
                            <b>Clear topcoat</b>
                            <span>UV-stable PU or polyaspartic seal, gloss to matte.</span>
                            <em>Day 3</em>
                          </li>
                          <li>
                            <b>Cure &amp; handover</b>
                            <span>Foot traffic in 24 h; full chemical cure at day seven.</span>
                            <em>Day 7</em>
                          </li>
                        </ol>
                        <span className="folio">09</span>
                      </div>
                    </div>
                  </section>

                  {/* Sheet 5 : Partners & Care / Contact */}
                  <section
                    className={`sheet ${currentSheet > 5 ? "flipped" : ""} ${turningSheet === 5 ? "turning" : ""}`}
                    style={{ zIndex: getSheetZIndex(5) }}
                  >
                    <div className="face front">
                      <div className="page">
                        <p className="kicker">Trusted materials</p>
                        <h2 className="h-title">Partners &amp; Care</h2>
                        <ul className="partners">
                          <li>
                            <i>A</i>
                            <div>
                              <b>Atul</b>
                              <span>Epoxy resins &amp; hardeners</span>
                            </div>
                          </li>
                          <li>
                            <i>M</i>
                            <div>
                              <b>MYK arment</b>
                              <span>Construction chemicals</span>
                            </div>
                          </li>
                          <li>
                            <i>P</i>
                            <div>
                              <b>Pidilite</b>
                              <span>Adhesives &amp; sealants</span>
                            </div>
                          </li>
                        </ul>
                        <h3 className="h-sub">Caring for your floor</h3>
                        <ul className="care">
                          <li>Mop with a pH-neutral cleaner — skip acids and bleach.</li>
                          <li>Felt pads under furniture; lift, never drag.</li>
                          <li>Wipe solvent and oil spills promptly.</li>
                          <li>Refresh the sacrificial topcoat every 5–7 years in heavy traffic.</li>
                        </ul>
                        <AlponaMotif className="motif corner-br" />
                        <span className="folio">10</span>
                      </div>
                    </div>

                    <div className="face back">
                      <div className="page">
                        <p className="kicker">Visit · যোগাযোগ</p>
                        <h2 className="h-title">
                          Book a free
                          <br />
                          site visit
                        </h2>
                        <div className="contact">
                          <div>
                            <b>Studio Jhargram</b>
                            <p>
                              Only Physical Office
                              <br />
                              Jhargram, West Bengal 721507
                            </p>
                            <p>+91 97329 90333</p>
                          </div>
                          <div>
                            <b>On-Site Service Regions</b>
                            <p>
                              Kolkata · Kharagpur · Medinipur
                              <br />
                              Jhargram · Bankura
                            </p>
                            <p>Free slab survey across West Bengal</p>
                          </div>
                        </div>
                        <p className="contact-line">hello@bengalepoxy.com · @bengalepoxy.co</p>
                        <p className="contact-line">
                          Open Mon–Sat, 10:00–19:00 · visits by appointment
                        </p>
                        <p className="cta">
                          Bring us a room —
                          <br />
                          we&apos;ll bring the river.
                        </p>
                        <p className="fineprint">
                          Demonstration catalogue. Specifications, coverage and prices are
                          indicative and confirmed after a site survey.
                        </p>
                        <span className="folio">11</span>
                      </div>
                    </div>
                  </section>

                  {/* Sheet 6 : Colophon / Back Cover */}
                  <section
                    className={`sheet ${currentSheet > 6 ? "flipped" : ""} ${turningSheet === 6 ? "turning" : ""}`}
                    style={{ zIndex: getSheetZIndex(6) }}
                  >
                    <div className="face front">
                      <div className="page colophon">
                        <AlponaMotif className="motif big" />
                        <p className="colophon-bn">প্রতিটি মেঝে একটি গল্প</p>
                        <p className="colophon-en">“Every floor is a story.”</p>
                        <p className="colophon-meta">
                          Hand-poured in Bengal
                          <br />
                          Catalogue Vol. I · Printed on pixels, not paper
                        </p>
                        <span className="folio">12</span>
                      </div>
                    </div>

                    <div
                      className="face back cover-face"
                      style={{
                        backgroundImage: `linear-gradient(rgba(8, 20, 22, 0.55), rgba(8, 20, 22, 0.68)), url(${coverTextureImg})`,
                      }}
                    >
                      <div className="cover-art back-art">
                        <div className="cover-frame">
                          <AlponaMotif className="motif big light" />
                          <p className="back-word">Bengal Epoxy</p>
                          <p className="back-tag">Poured by hand. Made to last.</p>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Flipbook Controls */}
        <div
          ref={controlsRef}
          className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <nav className="controls" aria-label="Catalogue controls">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous page"
              data-testid="button-book-prev"
            >
              ‹ Prev
            </button>
            <div className="dots">
              {Array.from({ length: TOTAL_SHEETS }, (_, i) => {
                const sheetNum = i + 1;
                return (
                  <button
                    key={sheetNum}
                    type="button"
                    aria-label={`Go to spread ${sheetNum}`}
                    className={i < currentSheet ? "on" : ""}
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(sheetNum);
                    }}
                  />
                );
              })}
            </div>
            <button
              type="button"
              onClick={next}
              disabled={isOpened && currentSheet >= TOTAL_SHEETS}
              aria-label="Next page"
              data-testid="button-book-next"
            >
              Next ›
            </button>
          </nav>
          <p className="hint px-4 text-center">
            click a page edge to turn · ← → keys work · scroll down to explore systems
          </p>
        </div>
      </div>
    </div>
  );
}
