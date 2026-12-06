import { useEffect, type CSSProperties } from "react";
import { Lock, ShieldCheck, X } from "lucide-react";

export interface ProtectedLightboxImage {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  badge?: string;
}

interface ProtectedImageLightboxProps {
  image: ProtectedLightboxImage | null;
  onClose: () => void;
}

/** Tiled diagonal SVG watermark data URI (BENGAL EPOXY) rendered inside the protective shield. */
const WATERMARK_TILE_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="170" viewBox="0 0 260 170">
    <g transform="rotate(-26 130 85)" font-family="system-ui, -apple-system, sans-serif" font-weight="700">
      <text x="18" y="64" font-size="18" letter-spacing="4" fill="rgba(255,255,255,0.22)">BENGAL EPOXY</text>
      <text x="34" y="88" font-size="10" letter-spacing="3" fill="rgba(255,210,125,0.20)">PROTECTED DESIGN PREVIEW</text>
      <text x="-30" y="148" font-size="16" letter-spacing="4" fill="rgba(255,255,255,0.16)">BENGAL EPOXY</text>
    </g>
  </svg>`,
);

const LOCKED_IMG_STYLE = {
  WebkitUserDrag: "none",
  WebkitTouchCallout: "none",
  userSelect: "none",
} as CSSProperties;

/** Fullscreen protected media lightbox with Bengal Epoxy watermark & browser download lock. */
export function ProtectedImageLightbox({ image, onClose }: ProtectedImageLightboxProps) {
  useEffect(() => {
    if (!image) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (key === "s" || key === "p" || key === "u")) {
        e.preventDefault();
      }
      if (e.key === "PrintScreen") {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="be-protected-media fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090604]/95 p-3 backdrop-blur-md select-none sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen protected preview: ${image.title ?? image.alt}`}
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Top Info & Close Header */}
      <div
        className="relative z-30 mb-3 flex w-full max-w-5xl items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/55 px-4 py-2.5 text-white shadow-lg backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {image.badge && (
              <span className="rounded-full border border-amber-300/35 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                {image.badge}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white/85">
              <Lock className="h-3 w-3 text-amber-300" />
              Protected View
            </span>
          </div>
          <h2 className="mt-1 truncate font-display text-base font-semibold sm:text-lg">
            {image.title ?? image.alt}
          </h2>
          {image.subtitle && (
            <p className="truncate text-[11px] text-white/65">{image.subtitle}</p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen preview"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition hover:bg-white/25"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Protected Image Viewport */}
      <div
        className="relative flex max-h-[82vh] max-w-[95vw] items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <img
          src={image.src}
          alt={image.alt}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={LOCKED_IMG_STYLE}
          className="pointer-events-none max-h-[80vh] max-w-[92vw] select-none object-contain"
        />

        {/* Transparent Interactive Shield + Repeating Tiled Watermark (intercepts right-click / drag / save) */}
        <div
          aria-hidden="true"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{
            backgroundImage: `url("data:image/svg+xml,${WATERMARK_TILE_SVG}")`,
            backgroundRepeat: "repeat",
            ...LOCKED_IMG_STYLE,
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center select-none"
        >
          {/* Crisp Central Bengal Epoxy Brand Watermark Stamp */}
          <div className="pointer-events-none rounded-2xl border border-white/20 bg-black/25 px-5 py-2.5 text-center backdrop-blur-[1px]">
            <div className="font-display text-lg font-bold tracking-[0.28em] text-white/55 sm:text-2xl">
              BENGAL EPOXY
            </div>
            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-amber-200/55">
              Official Architectural Finish • Do Not Reproduce
            </div>
          </div>

          {/* Top Corner Security Stamp */}
          <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[10px] font-semibold text-white/80 backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
            <span>Bengal Epoxy Watermark • Download Locked</span>
          </div>
        </div>
      </div>

      {/* Footer Hint */}
      <p className="relative z-30 mt-3 text-center text-[11px] text-white/55">
        Click outside or press <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white">Esc</kbd> to exit preview • Image downloads disabled
      </p>
    </div>
  );
}
