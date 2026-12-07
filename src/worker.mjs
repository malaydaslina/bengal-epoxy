const SITE_URL = "https://bengalepoxy.com";

const BLOG_ROUTE_META = {
  "kolkata-homes-switching-to-epoxy": {
    shortTitle: "Why Kolkata homes are switching to epoxy",
    title: "Why Kolkata Homes Are Switching to Epoxy Flooring | Bengal Epoxy",
    description:
      "A story-led look at how Bengal homeowners are upgrading dull cement floors into glossy, durable surfaces with long-term value.",
    image: "/bengal-epoxy-logo.png",
  },
  "industrial-epoxy-for-haldia-factories": {
    shortTitle: "Why Haldia factories are choosing industrial epoxy",
    title: "Industrial Epoxy Flooring for Haldia Factories & Warehouses | Bengal Epoxy",
    description:
      "A practical guide to why warehouses, workshops, and production units are moving toward industrial epoxy for safety and durability.",
    image: "/bengal-epoxy-logo.png",
  },
  "metallic-vs-solid-epoxy-guide": {
    shortTitle: "Metallic vs solid epoxy for Kolkata homes",
    title: "Metallic vs. Solid Epoxy Flooring Guide for Kolkata Homes | Bengal Epoxy",
    description:
      "A simple design guide for choosing between bold premium metallic finishes and calm, clean solid epoxy surfaces.",
    image: "/bengal-epoxy-logo.png",
  },
  "before-and-after-epoxy-transformations": {
    shortTitle: "5 real epoxy transformations in Kolkata",
    title: "5 Real Kolkata Home Floor Transformations Before & After Epoxy | Bengal Epoxy",
    description:
      "A snapshot of how everyday homes changed visually and practically after switching from basic cement or tile to epoxy finishes.",
    image: "/bengal-epoxy-logo.png",
  },
};

function normalizePath(pathname) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function breadcrumb(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function getRouteMeta(pathname) {
  const path = normalizePath(pathname);

  if (path === "/") {
    return {
      title: "Bengal Epoxy | Metallic, Seamless & Industrial Epoxy Flooring in Kolkata & West Bengal",
      description:
        "Bengal Epoxy is West Bengal's premier epoxy flooring specialist serving Kolkata, Kharagpur, Medinipur, Jhargram & Bankura—seamless 3mm monocolor, 5mm metallic flow, marble-inspired, 3D optical, waterproofing, ESD anti-static & 5mm–6mm heavy industrial epoxy floors with free site inspections.",
      canonical: `${SITE_URL}/`,
      ogType: "website",
      noindex: false,
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          breadcrumb([{ name: "Home", path: "/" }]),
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/#webpage`,
            url: `${SITE_URL}/`,
            name: "Bengal Epoxy — Official Website",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#brand` },
            mainEntity: { "@id": `${SITE_URL}/#organization` },
          },
          {
            "@type": "SiteNavigationElement",
            name: ["Epoxy Catalogue", "Floor Cost Calculator", "Epoxy Flooring Blog", "Book Free Site Visit"],
            url: [
              `${SITE_URL}/catalogue`,
              `${SITE_URL}/#pricing`,
              `${SITE_URL}/blog`,
              `${SITE_URL}/#contact`,
            ],
          },
        ],
      },
    };
  }

  if (path === "/catalogue" || path === "/catalog") {
    return {
      title: "Bengal Epoxy | Architectural Surfaces & Systems Catalogue",
      description:
        "Explore Bengal Epoxy's resin flooring catalogue: Metallic Flow, 3D Optical UV Vinyl, Seamless Monocolor, Granular Terrazzo, ESD Anti-Static & Heavy-Duty Industrial Epoxy across Kolkata & West Bengal.",
      canonical: `${SITE_URL}/catalogue`,
      ogType: "website",
      noindex: false,
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Catalogue", path: "/catalogue" },
          ]),
          {
            "@type": "CollectionPage",
            name: "Bengal Epoxy Architectural Surfaces & Systems Catalogue",
            url: `${SITE_URL}/catalogue`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#brand` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        ],
      },
    };
  }

  if (path === "/blog") {
    return {
      title: "Bengal Epoxy Blog | Epoxy Flooring Guides & Cost Insights",
      description:
        "Practical guides on metallic vs solid epoxy, Kolkata home floor upgrades, Haldia industrial epoxy coatings, and real before-and-after epoxy floor transformations.",
      canonical: `${SITE_URL}/blog`,
      ogType: "website",
      noindex: false,
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          {
            "@type": "Blog",
            name: "Bengal Epoxy Blog",
            url: `${SITE_URL}/blog`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#brand` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        ],
      },
    };
  }

  if (path.startsWith("/blog/")) {
    const slug = path.slice("/blog/".length);
    const post = BLOG_ROUTE_META[slug];
    if (post) {
      return {
        title: post.title,
        description: post.description,
        canonical: `${SITE_URL}/blog/${slug}`,
        ogType: "article",
        noindex: false,
        schema: {
          "@context": "https://schema.org",
          "@graph": [
            breadcrumb([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.shortTitle, path: `/blog/${slug}` },
            ]),
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#brand` },
              author: { "@id": `${SITE_URL}/#organization` },
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        },
      };
    }

    return {
      title: "Page Not Found | Bengal Epoxy",
      description: "The requested page on Bengal Epoxy could not be found.",
      canonical: `${SITE_URL}/blog`,
      ogType: "website",
      noindex: true,
      schema: null,
    };
  }

  return null;
}

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) {
      return response;
    }

    const url = new URL(request.url);
    const meta = getRouteMeta(url.pathname);
    if (!meta) {
      return response;
    }

    const rewriter = new HTMLRewriter()
      .on("title", {
        element(el) {
          el.setInnerContent(meta.title);
        },
      })
      .on('meta[name="description"]', {
        element(el) {
          el.setAttribute("content", meta.description);
        },
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute("content", meta.canonical);
        },
      })
      .on('meta[property="og:title"]', {
        element(el) {
          el.setAttribute("content", meta.title);
        },
      })
      .on('meta[property="og:description"]', {
        element(el) {
          el.setAttribute("content", meta.description);
        },
      })
      .on('meta[property="og:type"]', {
        element(el) {
          el.setAttribute("content", meta.ogType);
        },
      })
      .on('meta[name="twitter:title"]', {
        element(el) {
          el.setAttribute("content", meta.title);
        },
      })
      .on('meta[name="twitter:description"]', {
        element(el) {
          el.setAttribute("content", meta.description);
        },
      })
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute("href", meta.canonical);
        },
      });

    if (meta.noindex) {
      rewriter.on('meta[name="robots"]', {
        element(el) {
          el.setAttribute("content", "noindex, nofollow");
        },
      });
    }

    if (meta.schema) {
      const safeJson = JSON.stringify(meta.schema).replace(/</g, "\\u003c");
      rewriter.on("head", {
        element(el) {
          el.append(
            `\n    <script type="application/ld+json" id="be-route-schema">${safeJson}</script>`,
            { html: true },
          );
        },
      });
    }

    return rewriter.transform(response);
  },
};
