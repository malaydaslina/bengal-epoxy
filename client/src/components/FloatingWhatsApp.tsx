import { useLocation } from "wouter";
import { LOCATIONS_DATA, isCitySlug } from "@/data/locations";

const WHATSAPP_NUMBER = "919732990333";

function getPrefilledMessage(pathname: string): string {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  if (cleanPath === "/catalogue" || cleanPath === "/catalog") {
    return "Hi Bengal Epoxy! I am exploring your catalogue and would like help selecting a finish or booking a site inspection.";
  }
  if (cleanPath.startsWith("/blog")) {
    return "Hi Bengal Epoxy! I was reading your flooring guide and have a quick question about my project.";
  }
  const bnMatch = cleanPath.match(/^\/bn\/epoxy-flooring\/([^/]+)$/);
  if (bnMatch && isCitySlug(bnMatch[1])) {
    return LOCATIONS_DATA[bnMatch[1]].hero.whatsappPrefill.bn;
  }
  const enMatch = cleanPath.match(/^\/epoxy-flooring\/([^/]+)$/);
  if (enMatch && isCitySlug(enMatch[1])) {
    return LOCATIONS_DATA[enMatch[1]].hero.whatsappPrefill.en;
  }
  if (cleanPath === "/bn/epoxy-flooring") {
    return "নমস্কার Bengal Epoxy, আমি আমার এলাকার জন্য এপক্সি ফ্লোরিং সম্পর্কে জানতে চাই।";
  }
  if (cleanPath === "/epoxy-flooring") {
    return "Hello Bengal Epoxy, I am browsing your West Bengal service areas and would like an estimate for my location.";
  }
  return "Hi Bengal Epoxy! I would like to discuss epoxy flooring options and book a free site visit.";
}

/**
 * Compact floating WhatsApp quick-access button rendered across core pages
 * (`/`, `/catalogue`, `/catalog`, `/blog/*`, `/epoxy-flooring/*`, `/bn/epoxy-flooring/*`).
 */
export function FloatingWhatsApp() {
  const [location] = useLocation();
  const cleanPath = location.replace(/\/+$/, "") || "/";

  const isCatalog = cleanPath === "/catalogue" || cleanPath === "/catalog";
  const isBlog = cleanPath === "/blog" || cleanPath.startsWith("/blog/");
  const isLocation =
    cleanPath === "/epoxy-flooring" ||
    cleanPath.startsWith("/epoxy-flooring/") ||
    cleanPath === "/bn/epoxy-flooring" ||
    cleanPath.startsWith("/bn/epoxy-flooring/");
  const isCrucialPage = cleanPath === "/" || isCatalog || isBlog || isLocation;

  if (!isCrucialPage) return null;

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    getPrefilledMessage(cleanPath),
  )}`;

  // Clear the mobile sticky bottom app bar on `/catalogue` screens under `md`
  const positionClass = isCatalog
    ? "bottom-16 right-4 md:bottom-6 md:right-6"
    : "bottom-5 right-4 sm:bottom-6 sm:right-6";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Quick chat on WhatsApp"
      data-testid="button-floating-whatsapp"
      className={`group fixed ${positionClass} z-40 inline-flex items-center gap-2 rounded-full transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/70 focus-visible:ring-offset-2`}
    >
      <span className="pointer-events-none hidden rounded-full border border-[#25D366]/25 bg-[#140e09]/92 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-lg backdrop-blur transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:inline-flex md:translate-x-1">
        WhatsApp Us
      </span>
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_10px_28px_rgba(18,140,126,0.42)] ring-2 ring-white/85 transition-shadow duration-300 group-hover:shadow-[0_14px_34px_rgba(37,211,102,0.55)] sm:h-12 sm:w-12">
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5 fill-current sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.6 4.47 1.72 6.4L3.1 28.8l6.58-1.73a12.75 12.75 0 0 0 6.33 1.68h.01c7.07 0 12.79-5.73 12.79-12.8s-5.73-12.75-12.8-12.75Zm7.46 18.08c-.31.88-1.82 1.68-2.51 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.25-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.26-1.54-2.05-1.54-3.91 0-1.86.98-2.77 1.32-3.15.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.24.01.55-.09.86.66.31.76 1.07 2.61 1.16 2.8.1.19.16.41.03.66-.13.26-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.99 1.63 2.12 2.64 1.46 1.3 2.69 1.7 3.07 1.89.38.19.6.16.82-.1.22-.25.95-1.1 1.2-1.48.25-.38.51-.32.85-.19.35.13 2.22 1.04 2.6 1.23.38.19.63.28.73.44.09.16.09.91-.22 1.79Z" />
        </svg>
      </span>
    </a>
  );
}
