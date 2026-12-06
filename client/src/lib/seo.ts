import { useEffect } from "react";

const SITE_URL = "https://bengalepoxy.com";

export type RouteSeoConfig = {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: "website" | "article";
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
  const serializedJsonLd = config.jsonLd ? JSON.stringify(config.jsonLd) : "";

  useEffect(() => {
    document.title = config.title;

    upsertMeta('meta[name="description"]', "name", "description", config.description);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    upsertMeta('meta[property="og:title"]', "property", "og:title", config.title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", config.description);
    upsertMeta('meta[property="og:type"]', "property", "og:type", ogType);
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", config.title);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", config.description);

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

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
  }, [config.title, config.description, canonicalUrl, ogType, serializedJsonLd]);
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
