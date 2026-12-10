const SITE_URL = "https://bengalepoxy.com";

const BLOG_ROUTE_META = {
  "kolkata-homes-switching-to-epoxy": {
    shortTitle: "Why Kolkata homes are switching to epoxy",
    title: "Why Kolkata Homes Are Switching to Epoxy Flooring | Bengal Epoxy",
    description:
      "A story-led look at how Bengal homeowners are upgrading dull cement floors into glossy, durable surfaces with long-term value.",
    image: "/og/metallic-epoxy-floor-kolkata.webp",
  },
  "industrial-epoxy-for-haldia-factories": {
    shortTitle: "Why Haldia factories are choosing industrial epoxy",
    title: "Industrial Epoxy Flooring for Haldia Factories & Warehouses | Bengal Epoxy",
    description:
      "A practical guide to why warehouses, workshops, and production units are moving toward industrial epoxy for safety and durability.",
    image: "/og/industrial-epoxy-floor-kharagpur.webp",
  },
  "metallic-vs-solid-epoxy-guide": {
    shortTitle: "Metallic vs solid epoxy for Kolkata homes",
    title: "Metallic vs. Solid Epoxy Flooring Guide for Kolkata Homes | Bengal Epoxy",
    description:
      "A simple design guide for choosing between bold premium metallic finishes and calm, clean solid epoxy surfaces.",
    image: "/og/monocolor-epoxy-floor-medinipur.webp",
  },
  "before-and-after-epoxy-transformations": {
    shortTitle: "5 real epoxy transformations in Kolkata",
    title: "5 Real Kolkata Home Floor Transformations Before & After Epoxy | Bengal Epoxy",
    description:
      "A snapshot of how everyday homes changed visually and practically after switching from basic cement or tile to epoxy finishes.",
    image: "/og/designer-epoxy-floor-bankura.webp",
  },
};

const LOCATION_ROUTE_META = {
  kolkata: {
    name: "Kolkata",
    bnName: "কলকাতা",
    lat: 22.5726,
    lng: 88.3639,
    image: "/og/metallic-epoxy-floor-kolkata.webp",
    en: {
      title: "Epoxy Flooring in Kolkata – Metallic & 3D | Bengal Epoxy",
      description:
        "3mm monocolor, 5mm metallic flow, 3D & industrial epoxy floors in Kolkata by Bengal Epoxy. Free moisture audit, low-noise tile overlay, ₹75–₹360/sq ft.",
    },
    bn: {
      title: "কলকাতায় এপক্সি ফ্লোরিং – মেটালিক ও ৩ডি | Bengal Epoxy",
      description:
        "কলকাতার আর্দ্র আবহাওয়ায় টেকসই ৩–৬ মিমি এপক্সি মেঝে। পুরনো টাইলস না ভেঙে ড্যাম্প-প্রুফ ইনস্টলেশন ও লিখিত ওয়ারেন্টি।",
    },
  },
  jhargram: {
    name: "Jhargram",
    bnName: "ঝাড়গ্রাম",
    lat: 22.455,
    lng: 86.9974,
    image: "/og/sandtone-epoxy-floor-jhargram.webp",
    en: {
      title: "Epoxy Flooring in Jhargram – Local Team | Bengal Epoxy",
      description:
        "Jhargram’s own epoxy flooring specialist (HQ). Stain-proof 3mm–5mm seamless floors for homes, resorts, homestays & shops. Free site inspection.",
    },
    bn: {
      title: "ঝাড়গ্রামে এপক্সি ফ্লোরিং – নিজস্ব লোকাল টিম | Bengal Epoxy",
      description:
        "ঝাড়গ্রামে আমাদের হেডকোয়ার্টার টিম। লাল মাটির দাগ ও বর্ষার ড্যাম্প থেকে সুরক্ষিত বাড়ি, রিসর্ট ও হোমস্টের জোড়হীন এপক্সি মেঝে।",
    },
  },
  kharagpur: {
    name: "Kharagpur",
    bnName: "খড়গপুর",
    lat: 22.346,
    lng: 87.232,
    image: "/og/industrial-epoxy-floor-kharagpur.webp",
    en: {
      title: "Epoxy Flooring in Kharagpur – Industrial & Home | Bengal Epoxy",
      description:
        "5mm–6mm heavy industrial, chemical-resistant & ESD epoxy for Kharagpur Nimpura factories plus 3mm–5mm home floors. Free site audit near NH-6.",
    },
    bn: {
      title: "খড়গপুরে এপক্সি ফ্লোরিং – ইন্ডাস্ট্রিয়াল ও বাড়ি | Bengal Epoxy",
      description:
        "খড়গপুর ও নিমপুরা ইন্ডাস্ট্রিয়াল পার্কের কারখানা, ল্যাব ও বাড়ির জন্য ৫–৬ মিমি হেভি-ডিউটি, কেমিক্যাল ও ইএসডি এপক্সি মেঝে।",
    },
  },
  medinipur: {
    name: "Medinipur",
    bnName: "মেদিনীপুর",
    lat: 22.4257,
    lng: 87.3199,
    image: "/og/monocolor-epoxy-floor-medinipur.webp",
    en: {
      title: "Epoxy Flooring in Medinipur (Midnapore) | Bengal Epoxy",
      description:
        "Seamless 3mm–6mm epoxy flooring in Medinipur (Midnapore), Salboni & Goaltor for homes, clinics, schools & industrial units. Free slab moisture check.",
    },
    bn: {
      title: "মেদিনীপুরে (Midnapore) এপক্সি ফ্লোরিং | Bengal Epoxy",
      description:
        "মেদিনীপুর শহর, শালবনি ও গোয়ালতোড়ের বাড়ি, স্কুল, ক্লিনিক ও শিল্প ইউনিটের জন্য ড্যাম্প-প্রুফ ৩–৬ মিমি এপক্সি মেঝে।",
    },
  },
  bankura: {
    name: "Bankura",
    bnName: "বাঁকুড়া",
    lat: 23.2324,
    lng: 87.0716,
    image: "/og/designer-epoxy-floor-bankura.webp",
    en: {
      title: "Epoxy Flooring in Bankura & Bishnupur | Bengal Epoxy",
      description:
        "UV-resistant, heat-proof 3mm–6mm epoxy flooring in Bankura & Bishnupur for homes, clinics, guesthouses & Bishnupur Industrial Park.",
    },
    bn: {
      title: "বাঁকুড়া ও বিষ্ণুপুরে এপক্সি ফ্লোরিং | Bengal Epoxy",
      description:
        "বাঁকুড়ার চড়া রোদ ও ধুলো মোকাবিলায় ইউভি-সুরক্ষিত, জোড়হীন ৩–৬ মিমি এপক্সি মেঝে—বাড়ি, ক্লিনিক, গেস্ট হাউস ও বিষ্ণুপুর শিল্পাঞ্চলের জন্য।",
    },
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

function getRedirectTarget(url) {
  // 1. Canonical host redirect: www -> non-www
  if (url.hostname.toLowerCase() === "www.bengalepoxy.com") {
    const target = new URL(url.toString());
    target.hostname = "bengalepoxy.com";
    target.protocol = "https:";
    return target.toString();
  }

  // 2. Legacy hyphenated city links -> canonical slash city URLs
  const legacyMatch = url.pathname.match(/^\/epoxy-flooring-(kolkata|jhargram|kharagpur|medinipur|bankura)\/?$/i);
  if (legacyMatch) {
    return `${SITE_URL}/epoxy-flooring/${legacyMatch[1].toLowerCase()}/${url.search}`;
  }

  // 3. Enforce trailing slash on hub and location routes
  if (
    /^\/(?:bn\/)?epoxy-flooring$/.test(url.pathname) ||
    /^\/(?:bn\/)?epoxy-flooring\/(?:kolkata|jhargram|kharagpur|medinipur|bankura)$/.test(url.pathname)
  ) {
    return `${SITE_URL}${url.pathname}/${url.search}`;
  }

  return null;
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
      image: "/og/metallic-epoxy-floor-kolkata.webp",
      lang: "en-IN",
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
            name: ["Service Areas", "Epoxy Catalogue", "Floor Cost Calculator", "Epoxy Flooring Blog", "Book Free Site Visit"],
            url: [
              `${SITE_URL}/epoxy-flooring/`,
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

  if (path === "/epoxy-flooring" || path === "/bn/epoxy-flooring") {
    const isBn = path.startsWith("/bn/");
    const enPath = "/epoxy-flooring/";
    const bnPath = "/bn/epoxy-flooring/";
    return {
      title: isBn
        ? "পশ্চিমবঙ্গের সব পরিষেবা এলাকা – এপক্সি ফ্লোরিং | Bengal Epoxy"
        : "Epoxy Flooring Service Areas in West Bengal | Bengal Epoxy",
      description: isBn
        ? "কলকাতা, ঝাড়গ্রাম, খড়গপুর, মেদিনীপুর ও বাঁকুড়ায় Bengal Epoxy-র ৩–৬ মিমি এপক্সি ফ্লোরিং, স্থানীয় আবহাওয়া সমাধান ও খরচ জানুন।"
        : "Explore Bengal Epoxy’s Wave 1 service hubs: Kolkata, Jhargram (HQ), Kharagpur, Medinipur & Bankura—local climate specs, pricing ₹75–₹360/sq ft & free moisture checks.",
      canonical: `${SITE_URL}${isBn ? bnPath : enPath}`,
      ogType: "website",
      image: "/og/metallic-epoxy-floor-kolkata.webp",
      lang: isBn ? "bn-IN" : "en-IN",
      alternates: [
        { hrefLang: "en-IN", href: `${SITE_URL}${enPath}` },
        { hrefLang: "bn-IN", href: `${SITE_URL}${bnPath}` },
        { hrefLang: "x-default", href: `${SITE_URL}${enPath}` },
      ],
      noindex: false,
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          breadcrumb([
            { name: "Home", path: "/" },
            { name: isBn ? "এলাকা সমূহ" : "Locations", path: isBn ? bnPath : enPath },
          ]),
          {
            "@type": "CollectionPage",
            name: isBn ? "Bengal Epoxy পরিষেবা এলাকা" : "Bengal Epoxy Service Areas",
            url: `${SITE_URL}${isBn ? bnPath : enPath}`,
            inLanguage: isBn ? "bn-IN" : "en-IN",
            isPartOf: { "@id": `${SITE_URL}/#website` },
          },
        ],
      },
    };
  }

  const locMatch = path.match(/^(\/bn)?\/epoxy-flooring\/([^/]+)$/);
  if (locMatch) {
    const isBn = Boolean(locMatch[1]);
    const slug = locMatch[2].toLowerCase();
    const loc = LOCATION_ROUTE_META[slug];
    if (!loc) {
      return {
        title: "Page Not Found | Bengal Epoxy",
        description: "The requested location page on Bengal Epoxy could not be found.",
        canonical: `${SITE_URL}/epoxy-flooring/`,
        ogType: "website",
        noindex: true,
        schema: null,
      };
    }

    const enPath = `/epoxy-flooring/${slug}/`;
    const bnPath = `/bn/epoxy-flooring/${slug}/`;
    const canonicalPath = isBn ? bnPath : enPath;
    const copy = isBn ? loc.bn : loc.en;

    return {
      title: copy.title,
      description: copy.description,
      canonical: `${SITE_URL}${canonicalPath}`,
      ogType: "website",
      image: loc.image,
      lang: isBn ? "bn-IN" : "en-IN",
      alternates: [
        { hrefLang: "en-IN", href: `${SITE_URL}${enPath}` },
        { hrefLang: "bn-IN", href: `${SITE_URL}${bnPath}` },
        { hrefLang: "x-default", href: `${SITE_URL}${enPath}` },
      ],
      noindex: false,
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          breadcrumb([
            { name: "Home", path: "/" },
            { name: isBn ? "এলাকা সমূহ" : "Locations", path: isBn ? "/bn/epoxy-flooring/" : "/epoxy-flooring/" },
            { name: isBn ? loc.bnName : loc.name, path: canonicalPath },
          ]),
          {
            "@type": "WebPage",
            url: `${SITE_URL}${canonicalPath}`,
            name: copy.title,
            inLanguage: isBn ? "bn-IN" : "en-IN",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: {
              "@type": "Service",
              serviceType: "Epoxy Flooring Installation",
              provider: { "@id": `${SITE_URL}/#organization` },
              areaServed: {
                "@type": "City",
                name: loc.name,
                geo: { "@type": "GeoCoordinates", latitude: loc.lat, longitude: loc.lng },
              },
            },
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
      image: "/og/metallic-epoxy-floor-kolkata.webp",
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
      image: "/og/metallic-epoxy-floor-kolkata.webp",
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
        image: post.image,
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
    const url = new URL(request.url);
    const redirectUrl = getRedirectTarget(url);
    if (redirectUrl) {
      return Response.redirect(redirectUrl, 301);
    }

    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) {
      return response;
    }

    const meta = getRouteMeta(url.pathname);
    if (!meta) {
      return response;
    }

    const fullImage = meta.image
      ? meta.image.startsWith("http")
        ? meta.image
        : `${SITE_URL}${meta.image}`
      : `${SITE_URL}/og/metallic-epoxy-floor-kolkata.webp`;

    const rewriter = new HTMLRewriter()
      .on("html", {
        element(el) {
          el.setAttribute("lang", meta.lang || "en-IN");
        },
      })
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
      .on('meta[property="og:image"]', {
        element(el) {
          el.setAttribute("content", fullImage);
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
      .on('meta[name="twitter:image"]', {
        element(el) {
          el.setAttribute("content", fullImage);
        },
      })
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute("href", meta.canonical);
        },
      })
      .on('script#be-route-schema, link[data-be-hreflang="true"]', {
        element(el) {
          el.remove();
        },
      });

    if (meta.noindex) {
      rewriter.on('meta[name="robots"]', {
        element(el) {
          el.setAttribute("content", "noindex, nofollow");
        },
      });
    }

    if (meta.alternates || meta.schema) {
      rewriter.on("head", {
        element(el) {
          if (meta.alternates) {
            for (const alt of meta.alternates) {
              el.append(
                `\n    <link rel="alternate" hreflang="${alt.hrefLang}" href="${alt.href}" data-be-hreflang="true" />`,
                { html: true },
              );
            }
          }
          if (meta.schema) {
            const safeJson = JSON.stringify(meta.schema).replace(/</g, "\\u003c");
            el.append(
              `\n    <script type="application/ld+json" id="be-route-schema">${safeJson}</script>`,
              { html: true },
            );
          }
        },
      });
    }

    return rewriter.transform(response);
  },
};
