import { useEffect, type CSSProperties } from "react";
import { ShieldCheck, X } from "lucide-react";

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

/** Subtle, soft-blended diagonal watermark pattern that stays unobtrusive over photos. */
const WATERMARK_TILE_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">
    <g transform="rotate(-24 160 110)" font-family="system-ui, -apple-system, sans-serif" font-weight="600">
      <text x="36" y="78" font-size="13" letter-spacing="4" fill="rgba(255,255,255,0.11)">BENGAL EPOXY</text>
      <text x="-12" y="182" font-size="12" letter-spacing="4" fill="rgba(255,235,190,0.09)">BENGAL EPOXY</text>
    </g>
  </svg>`,
);

const LOCKED_IMG_STYLE = {
  WebkitUserDrag: "none",
  WebkitTouchCallout: "none",
  userSelect: "none",
} as CSSProperties;

/** Fullscreen protected media lightbox with subtle blended watermark & browser download lock. */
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
      className="be-protected-media fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090604]/96 p-1.5 backdrop-blur-md select-none sm:p-3"
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen protected preview: ${image.title ?? image.alt}`}
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Compact Header Bar */}
      <div
        className="relative z-30 mb-1.5 flex w-full max-w-[97vw] items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-black/50 px-3 py-1.5 text-white backdrop-blur-md sm:px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          {image.badge && (
            <span className="hidden shrink-0 rounded-full border border-amber-300/30 bg-amber-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-200 sm:inline-flex">
              {image.badge}
            </span>
          )}
          <div className="min-w-0">
            <h2 className="truncate font-display text-sm font-semibold sm:text-base">
              {image.title ?? image.alt}
            </h2>
            {image.subtitle && (
              <p className="truncate text-[10px] text-white/60">{image.subtitle}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen preview"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/25"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Maximized Protected Image Viewport */}
      <div
        className="relative flex max-h-[89vh] max-w-[97vw] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl sm:rounded-2xl"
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
          className="pointer-events-none max-h-[88vh] max-w-[96vw] select-none object-contain"
        />

        {/* Subtle Blended Watermark Shield (intercepts right-click / drag / save without distracting) */}
        <div
          aria-hidden="true"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{
            backgroundImage: `url("data:image/svg+xml,${WATERMARK_TILE_SVG}")`,
            backgroundRepeat: "repeat",
            mixBlendMode: "screen",
            ...LOCKED_IMG_STYLE,
          }}
          className="absolute inset-0 z-20 select-none"
        >
          <div className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[9px] font-medium text-white/55 backdrop-blur-[2px]">
            <ShieldCheck className="h-2.5 w-2.5 text-amber-300/70" />
            <span>Bengal Epoxy</span>
          </div>
        </div>
      </div>

      {/* Discreet Footer Hint */}
      <p className="relative z-30 mt-1 text-center text-[10px] text-white/40">
        Tap outside or press <kbd className="rounded bg-white/10 px-1 py-0.5 font-mono text-[9px] text-white/70">Esc</kbd> to close
      </p>
    </div>
  );
}
