interface BengalEpoxyWatermarkProps {
  variant: "hero" | "footer";
}

export function BengalEpoxyWatermark({ variant }: BengalEpoxyWatermarkProps) {
  const isHero = variant === "hero";

  return (
    <div
      className={`pointer-events-none relative flex w-full select-none items-center justify-center overflow-hidden ${
        isHero ? "py-4" : "pt-8 sm:pt-12"
      }`}
      aria-hidden="true"
    >
      {/* Monumental Background Wordmark */}
      <div
        className={`relative text-center font-serif font-bold uppercase leading-[0.82] tracking-[0.04em] ${
          isHero
            ? "text-[clamp(4.5rem,17vw,13.5rem)] text-white/[0.06]"
            : "text-[clamp(4.4rem,19.5vw,17rem)] text-[#f7efe7]/[0.07]"
        }`}
        style={{
          textShadow: isHero
            ? "0 8px 32px rgba(0, 0, 0, 0.35)"
            : "0 12px 40px rgba(0, 0, 0, 0.45)",
          maskImage: isHero
            ? "radial-gradient(ellipse at center, black 45%, transparent 92%)"
            : "linear-gradient(180deg, rgba(0,0,0,1) 35%, rgba(0,0,0,0.18) 100%)",
          WebkitMaskImage: isHero
            ? "radial-gradient(ellipse at center, black 45%, transparent 92%)"
            : "linear-gradient(180deg, rgba(0,0,0,1) 35%, rgba(0,0,0,0.18) 100%)",
        }}
      >
        BENGAL
      </div>

      {/* Centered Overlaid "— EPOXY —" Stamp */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${
          isHero ? "pt-4" : "pt-8 sm:pt-12"
        }`}
      >
        <div
          className={`inline-flex items-center gap-2.5 sm:gap-4 font-serif font-semibold uppercase ${
            isHero
              ? "text-[11px] tracking-[0.55em] text-[#d4af37]/38 sm:text-base sm:tracking-[0.65em]"
              : "text-xs tracking-[0.55em] text-orange-200/45 sm:text-lg sm:tracking-[0.72em]"
          }`}
        >
          <span
            className={`h-px w-5 sm:w-10 ${
              isHero ? "bg-[#d4af37]/35" : "bg-orange-300/40"
            }`}
          />
          <span className="pl-[0.55em] sm:pl-[0.72em]">EPOXY</span>
          <span
            className={`h-px w-5 sm:w-10 ${
              isHero ? "bg-[#d4af37]/35" : "bg-orange-300/40"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
