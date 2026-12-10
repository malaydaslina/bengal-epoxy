import { motion, useReducedMotion } from "framer-motion";
import type { CitySlug } from "@/data/locations";

interface MotifProps {
  city: CitySlug;
  className?: string;
}

/**
 * Hand-crafted inline SVG architectural & cultural line-art motifs unique to each Bengal city.
 * Lightweight vector art (zero stock images) animated via GPU-friendly stroke-path drawing.
 */
export function CityHeritageMotif({ city, className = "" }: MotifProps) {
  const prefersReduced = useReducedMotion();

  const drawTransition = (delay = 0) =>
    prefersReduced
      ? { duration: 0 }
      : { duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] as const };

  if (city === "kolkata") {
    // Alpona lotus geometry + North Kolkata khor-khori louvered shutter & bridge truss arc
    return (
      <svg
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {/* Bridge truss suspension arc */}
        <motion.path
          d="M20 210 Q110 85 210 135 Q310 85 400 210"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: prefersReduced ? 1 : 0, opacity: 0.25 }}
          animate={{ pathLength: 1, opacity: 0.65 }}
          transition={drawTransition(0.1)}
        />
        <motion.path
          d="M70 158 L70 210 M115 128 L115 210 M162 126 L162 210 M258 126 L258 210 M305 128 L305 210 M350 158 L350 210"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="4 4"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.35)}
        />
        {/* North Kolkata khor-khori shutter frame */}
        <motion.rect
          x="166"
          y="36"
          width="88"
          height="138"
          rx="44"
          stroke="currentColor"
          strokeWidth="1.4"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.25)}
        />
        <motion.path
          d="M180 78 H240 M180 92 H240 M180 106 H240 M180 120 H240 M180 134 H240 M180 148 H240"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.45)}
        />
        {/* Alpona concentric lotus petals at base */}
        <motion.circle
          cx="210"
          cy="210"
          r="28"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.55)}
        />
        <motion.path
          d="M168 210 Q189 182 210 210 Q231 182 252 210 Q231 238 210 210 Q189 238 168 210 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.7)}
        />
      </svg>
    );
  }

  if (city === "jhargram") {
    // Jangalmahal Sal-forest canopy + Santhal geometric chouk diamond art
    return (
      <svg viewBox="0 0 420 260" fill="none" aria-hidden="true" className={className}>
        {/* Sal forest layered tree canopies */}
        <motion.path
          d="M35 215 L65 130 L95 215 M95 215 L130 95 L165 215 M255 215 L292 98 L330 215 M325 215 L360 132 L390 215"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.15)}
        />
        {/* Santhal tribal chouk diamond centerpiece */}
        <motion.path
          d="M210 38 L278 122 L210 206 L142 122 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.25)}
        />
        <motion.path
          d="M210 64 L256 122 L210 180 L164 122 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.45)}
        />
        <motion.path
          d="M142 122 H278 M210 38 V206"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="3 4"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.6)}
        />
        <motion.circle
          cx="210"
          cy="122"
          r="12"
          stroke="currentColor"
          strokeWidth="1.4"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.75)}
        />
      </svg>
    );
  }

  if (city === "kharagpur") {
    // Heritage railway platform truss arch + precision industrial blueprint grid
    return (
      <svg viewBox="0 0 420 260" fill="none" aria-hidden="true" className={className}>
        {/* Industrial floor grid lines */}
        <motion.path
          d="M40 210 H380 M65 186 H355 M90 162 H330"
          stroke="currentColor"
          strokeWidth="0.9"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.15)}
        />
        {/* Iconic railway platform arch */}
        <motion.path
          d="M65 210 V115 Q210 22 355 115 V210"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.25)}
        />
        <motion.path
          d="M95 210 V125 Q210 50 325 125 V210"
          stroke="currentColor"
          strokeWidth="1.1"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.4)}
        />
        {/* Steel truss cross-bracing */}
        <motion.path
          d="M135 88 L155 210 M210 68 V210 M285 88 L265 210 M115 125 L210 85 L305 125"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="4 3"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.55)}
        />
      </svg>
    );
  }

  if (city === "medinipur") {
    // Patachitra scroll arch + Kansabati flowing river waves
    return (
      <svg viewBox="0 0 420 260" fill="none" aria-hidden="true" className={className}>
        {/* Patachitra framed scroll */}
        <motion.rect
          x="105"
          y="42"
          width="210"
          height="128"
          rx="16"
          stroke="currentColor"
          strokeWidth="1.4"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.15)}
        />
        <motion.path
          d="M92 58 V154 M328 58 V154"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.35)}
        />
        {/* Traditional lotus motif inside scroll */}
        <motion.path
          d="M165 122 Q210 64 255 122 Q210 144 165 122 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.45)}
        />
        {/* Kansabati river wave lines */}
        <motion.path
          d="M35 194 Q95 174 155 194 T275 194 T395 194"
          stroke="currentColor"
          strokeWidth="1.3"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.55)}
        />
        <motion.path
          d="M55 214 Q115 196 175 214 T295 214 T385 214"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeDasharray="5 4"
          initial={{ pathLength: prefersReduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.7)}
        />
      </svg>
    );
  }

  // Bankura & Bishnupur: Terracotta chala temple curves + Bankura Horse silhouette
  return (
    <svg viewBox="0 0 420 260" fill="none" aria-hidden="true" className={className}>
      {/* Bishnupur Pancharatna / Chala curved roof arch */}
      <motion.path
        d="M65 210 L82 115 Q210 72 338 115 L355 210"
        stroke="currentColor"
        strokeWidth="1.4"
        initial={{ pathLength: prefersReduced ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.15)}
      />
      <motion.path
        d="M125 102 Q210 38 295 102"
        stroke="currentColor"
        strokeWidth="1.3"
        initial={{ pathLength: prefersReduced ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.3)}
      />
      {/* Terracotta archway openings */}
      <motion.path
        d="M118 210 V158 Q145 130 172 158 V210 M184 210 V146 Q210 116 236 146 V210 M248 210 V158 Q275 130 302 158 V210"
        stroke="currentColor"
        strokeWidth="1.2"
        initial={{ pathLength: prefersReduced ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.45)}
      />
      {/* Minimalist Bankura Horse inspired crest */}
      <motion.path
        d="M210 32 L218 48 L210 56 L202 48 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        initial={{ pathLength: prefersReduced ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={drawTransition(0.65)}
      />
    </svg>
  );
}

/**
 * Subtle traditional border divider styled for Cream Plaster editorial sections.
 */
export function RegionalSectionDivider({ city }: { city: CitySlug }) {
  const labelMap: Record<CitySlug, string> = {
    kolkata: "আলপনা • ALPONA CRAFT",
    jhargram: "শালবন • JANGALMAHAL",
    kharagpur: "ইন্ডাস্ট্রি • RAIL & NH-6",
    medinipur: "পটচিত্র • PATACHITRA",
    bankura: "টেরাকোটা • BISHNUPUR ARCH",
  };

  return (
    <div className="my-2 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8a6a55]">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d8c4b4] to-[#c75b12]/40" />
      <span className="inline-flex items-center gap-2 rounded-full border border-[#d8c4b4]/80 bg-[#fffaf4] px-3 py-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#e06a12]" />
        <span className="font-bengali">{labelMap[city]}</span>
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d8c4b4] to-[#c75b12]/40" />
    </div>
  );
}
