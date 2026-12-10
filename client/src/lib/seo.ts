import { useEffect } from "react";

const SITE_URL = "https://bengalepoxy.com";

export type HreflangAlternate = {
  hrefLang: string;
  path: string;
};

export type RouteSeoConfig = {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: "website" | "article";
  ogImage?: string;
  ogImageAlt?: string;
  lang?: "en" | "bn";
  alternates?: HreflangAlternate[];
  jsonLd?: Record<string, unknown>;
};

function upsertMeta(selector: string, attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Synchronizes document title, canonical URL, Open Graph tags, and route-level JSON-LD
 * during client-side SPA navigation so crawlers and users always see accurate route metadata.
 */
export function useRouteSeo(config: RouteSeoConfig) {
  const canonicalUrl = `${SITE_URL}${config.canonicalPath.startsWith("/") ? config.canonicalPath : `/${config.canonicalPath}`}`;
  const ogType = config.ogType ?? "website";
  const ogImageUrl = config.ogImage
    ? config.ogImage.startsWith("http")
      ? config.ogImage
      : `${SITE_URL}${config.ogImage.startsWith("/") ? config.ogImage : `/${config.ogImage}`}`
    : `${SITE_URL}/og/metallic-epoxy-floor-kolkata.webp`;
  const serializedJsonLd = config.jsonLd ? JSON.stringify(config.jsonLd) : "";
  const serializedAlternates = config.alternates ? JSON.stringify(config.alternates) : "";
  const docLang = config.lang === "bn" ? "bn-IN" : "en-IN";

  useEffect(() => {
    document.documentElement.lang = docLang;
    document.title = config.title;

    upsertMeta('meta[name="description"]', "name", "description", config.description);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    upsertMeta('meta[property="og:title"]', "property", "og:title", config.title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", config.description);
    upsertMeta('meta[property="og:type"]', "property", "og:type", ogType);
    upsertMeta('meta[property="og:image"]', "property", "og:image", ogImageUrl);
    if (config.ogImageAlt) {
      upsertMeta('meta[property="og:image:alt"]', "property", "og:image:alt", config.ogImageAlt);
    }
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", config.title);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", config.description);
    upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImageUrl);

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    document.head
      .querySelectorAll('link[rel="alternate"][data-be-hreflang="true"]')
      .forEach((el) => el.remove());

    if (serializedAlternates) {
      const alternates = JSON.parse(serializedAlternates) as HreflangAlternate[];
      for (const alt of alternates) {
        const link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = alt.hrefLang;
        link.href = `${SITE_URL}${alt.path.startsWith("/") ? alt.path : `/${alt.path}`}`;
        link.setAttribute("data-be-hreflang", "true");
        document.head.appendChild(link);
      }
    }

    let schemaEl = document.head.querySelector<HTMLScriptElement>("#be-route-schema");
    if (serializedJsonLd) {
      if (!schemaEl) {
        schemaEl = document.createElement("script");
        schemaEl.id = "be-route-schema";
        schemaEl.type = "application/ld+json";
        document.head.appendChild(schemaEl);
      }
      schemaEl.textContent = serializedJsonLd;
    } else if (schemaEl) {
      schemaEl.remove();
    }
  }, [config.title, config.description, config.ogImageAlt, canonicalUrl, ogType, ogImageUrl, serializedJsonLd, serializedAlternates, docLang]);
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
