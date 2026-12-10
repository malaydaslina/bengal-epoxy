import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import {
  CITY_ORDER,
  FLOOR_SYSTEMS,
  LOCATIONS_DATA,
  QUOTE_INCLUDES_CHECKLIST,
  TRADITIONAL_COMPARISON_ROWS,
  getHubUrl,
  getLocationUrl,
  type CityLocationData,
  type PageLang,
} from "../client/src/data/locations";

const SITE_URL = "https://bengalepoxy.com";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function injectHeadAndRoot(
  template: string,
  opts: {
    lang: "en-IN" | "bn-IN";
    title: string;
    description: string;
    canonicalUrl: string;
    ogImage: string;
    ogImageAlt: string;
    alternates?: Array<{ hrefLang: string; href: string }>;
    rootHtml: string;
  },
): string {
  let html = template;

  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${opts.lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(opts.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(opts.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(opts.canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(opts.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(opts.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(opts.ogImage)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeHtml(opts.ogImageAlt)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(opts.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(opts.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(opts.ogImage)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(opts.canonicalUrl)}" />`,
  );

  if (opts.alternates?.length) {
    const links = opts.alternates
      .map(
        (alt) =>
          `    <link rel="alternate" hreflang="${escapeHtml(alt.hrefLang)}" href="${escapeHtml(alt.href)}" data-be-hreflang="true" />`,
      )
      .join("\n");
    html = html.replace("</head>", `${links}\n  </head>`);
  }

  html = html.replace(/<div id="root"><\/div>/i, `<div id="root">${opts.rootHtml}</div>`);
  return html;
}

function renderCityStaticHtml(data: CityLocationData, lang: PageLang): string {
  const cityDisplay = lang === "bn" ? data.bengaliName : data.name;
  const switchLangUrl = getLocationUrl(data.slug, lang === "bn" ? "en" : "bn");

  const systemsRows = FLOOR_SYSTEMS.map(
    (s) =>
      `<tr><td>${escapeHtml(s.name[lang])}</td><td>${escapeHtml(s.thickness)}</td><td>${escapeHtml(s.pricePerSqFt)} / sq ft</td><td>${escapeHtml(s.localExample[lang])}</td><td>${escapeHtml(s.warranty)}</td></tr>`,
  ).join("");

  const comparisonRows = TRADITIONAL_COMPARISON_ROWS.map(
    (r) =>
      `<tr><th>${escapeHtml(r.criterion[lang])}</th><td>${escapeHtml(r.tiles[lang])}</td><td>${escapeHtml(r.cement[lang])}</td><td>${escapeHtml(r.cheapPaint[lang])}</td><td>${escapeHtml(r.bengalEpoxy[lang])}</td></tr>`,
  ).join("");

  const stressHtml = data.climateProfile.stressCards
    .map(
      (c) =>
        `<article><h3>${escapeHtml(c.metric)} — ${escapeHtml(c.title[lang])}</h3><p>${escapeHtml(c.problem[lang])}</p><p>${escapeHtml(c.solution[lang])}</p></article>`,
    )
    .join("");

  const stepsHtml = data.executionProtocol.steps
    .map(
      (s) =>
        `<li><strong>Step ${escapeHtml(s.step)}: ${escapeHtml(s.title[lang])} (${escapeHtml(s.technicalSpec)})</strong> — ${escapeHtml(s.localDetail[lang])}</li>`,
    )
    .join("");

  const qaHtml = data.aeoQuestions
    .map(
      (q) =>
        `<article><h3>${escapeHtml(q.q[lang])}</h3><p>${escapeHtml(q.directAnswer[lang])}</p><p>${escapeHtml(q.detail[lang])}</p></article>`,
    )
    .join("");

  const siblingLinks = CITY_ORDER.map((slug) => {
    const c = LOCATIONS_DATA[slug];
    return `<a href="${getLocationUrl(slug, lang)}">${escapeHtml(lang === "bn" ? c.bengaliName : c.name)}</a>`;
  }).join(" · ");

  return `<main class="be-prerender" data-city="${data.slug}" data-lang="${lang}">
  <header>
    <nav aria-label="Primary navigation">
      <a href="/#locations">Home · Where We Serve</a> ·
      <a href="${getHubUrl(lang)}">${lang === "bn" ? "সব এলাকা" : "All Areas"}</a> ·
      <a href="${switchLangUrl}">${lang === "bn" ? "English" : "বাংলা"}</a>
    </nav>
    <h1>${escapeHtml(data.hero.h1[lang])}</h1>
    <p>${escapeHtml(data.hero.subLine[lang])}</p>
    <p>${escapeHtml(data.hero.promise[lang])}</p>
    <p><a href="tel:+919732990333">+91 97329 90333</a></p>
  </header>
  <section>
    <h2>${escapeHtml(data.whatIsEpoxy.heading[lang])}</h2>
    <p>${escapeHtml(data.whatIsEpoxy.directAnswer[lang])}</p>
    <p>${escapeHtml(data.localZones.join(" · "))}</p>
  </section>
  <section>
    <h2>${escapeHtml(data.whyNotTraditional.heading[lang])}</h2>
    <p>${escapeHtml(data.whyNotTraditional.directAnswer[lang])}</p>
    <table><tbody>${comparisonRows}</tbody></table>
  </section>
  <section>
    <h2>${escapeHtml(data.climateProfile.heading[lang])}</h2>
    <p>${escapeHtml(data.climateProfile.directAnswer[lang])}</p>
    ${stressHtml}
  </section>
  <section>
    <h2>${escapeHtml(data.executionProtocol.heading[lang])}</h2>
    <p>${escapeHtml(data.executionProtocol.directAnswer[lang])}</p>
    <ol>${stepsHtml}</ol>
  </section>
  <section>
    <h2>${escapeHtml(cityDisplay)} Epoxy Flooring Pricing (₹ / sq ft)</h2>
    <table><tbody>${systemsRows}</tbody></table>
    <ul>${QUOTE_INCLUDES_CHECKLIST[lang].map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
  </section>
  <section>
    <h2>${escapeHtml(data.whyBengalEpoxy.heading[lang])}</h2>
    <p>${escapeHtml(data.whyBengalEpoxy.directAnswer[lang])}</p>
  </section>
  <section>
    <h2>Frequently Asked Questions</h2>
    ${qaHtml}
  </section>
  <footer>
    <p><a href="/#locations">Back to Home Locations Tab</a> · ${siblingLinks}</p>
  </footer>
</main>`;
}

function renderHubStaticHtml(lang: PageLang): string {
  const cityCards = CITY_ORDER.map((slug) => {
    const c = LOCATIONS_DATA[slug];
    return `<article><h2><a href="${getLocationUrl(slug, lang)}">${escapeHtml(c.hero.h1[lang])}</a></h2><p>${escapeHtml(c.hero.promise[lang])}</p></article>`;
  }).join("");

  return `<main class="be-prerender" data-page="locations-hub" data-lang="${lang}">
  <header>
    <nav><a href="/#locations">Home · Locations Tab</a> · <a href="${getHubUrl(lang === "bn" ? "en" : "bn")}">${lang === "bn" ? "English" : "বাংলা"}</a></nav>
    <h1>${lang === "bn" ? "পশ্চিমবঙ্গে Bengal Epoxy পরিষেবা এলাকা" : "Bengal Epoxy Service Areas Across West Bengal"}</h1>
    <p>${lang === "bn" ? "কলকাতা, ঝাড়গ্রাম, খড়গপুর, মেদিনীপুর ও বাঁকুড়ায় ৩–৬ মিমি এপক্সি ফ্লোরিং।" : "Climate-specific 3mm–6mm seamless epoxy flooring across Kolkata, Jhargram (HQ), Kharagpur, Medinipur & Bankura."}</p>
  </header>
  ${cityCards}
</main>`;
}

function renderHomeStaticHtml(): string {
  const cityLinks = CITY_ORDER.map((slug) => {
    const c = LOCATIONS_DATA[slug];
    return `<li><a href="${getLocationUrl(slug, "en")}">${escapeHtml(c.name)} Epoxy Flooring</a> (<a href="${getLocationUrl(slug, "bn")}">${escapeHtml(c.bengaliName)}</a>)</li>`;
  }).join("");

  return `<main class="be-prerender" data-page="home">
  <header>
    <h1>Bengal Epoxy — Metallic, Seamless &amp; Industrial Epoxy Flooring in Kolkata &amp; West Bengal</h1>
    <p>3mm monocolor, 3mm Sandtone anti-slip, 5mm metallic flow, 3D optical, and 5mm–6mm heavy industrial &amp; ESD epoxy floors installed on-site with <4% RH pinless moisture audits, HEPA diamond grinding, and 1–5 year written warranties. Pricing: ₹75–₹360/sq ft.</p>
    <nav>
      <a href="/epoxy-flooring/">All Service Areas</a> ·
      <a href="/catalogue">Catalogue</a> ·
      <a href="/blog">Blog</a> ·
      <a href="/#locations">Where We Serve</a>
    </nav>
  </header>
  <section id="locations">
    <h2>Where We Serve in West Bengal</h2>
    <ul>${cityLinks}</ul>
  </section>
</main>`;
}

export async function runPrerender(distPublicDir: string): Promise<void> {
  const indexPath = path.join(distPublicDir, "index.html");
  const template = await readFile(indexPath, "utf-8");

  // 1. Pre-render home page `/` so initial HTML body is never empty for crawlers
  const homeHtml = injectHeadAndRoot(template, {
    lang: "en-IN",
    title: "Bengal Epoxy | Metallic, Seamless & Industrial Epoxy Flooring in Kolkata & West Bengal",
    description:
      "Bengal Epoxy is West Bengal's premier epoxy flooring specialist serving Kolkata, Kharagpur, Medinipur, Jhargram & Bankura—seamless 3mm monocolor, 5mm metallic flow, marble-inspired, 3D optical, waterproofing, ESD anti-static & 5mm–6mm heavy industrial epoxy floors with free site inspections.",
    canonicalUrl: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/og/metallic-epoxy-floor-kolkata.webp`,
    ogImageAlt: "Bengal Epoxy luxury seamless metallic epoxy flooring in Kolkata",
    rootHtml: renderHomeStaticHtml(),
  });
  await writeFile(indexPath, homeHtml, "utf-8");

  // 2. Pre-render `/epoxy-flooring/` and `/bn/epoxy-flooring/` hubs
  for (const lang of ["en", "bn"] as const) {
    const hubPath = getHubUrl(lang);
    const outDir = path.join(distPublicDir, ...hubPath.split("/").filter(Boolean));
    await mkdir(outDir, { recursive: true });
    const hubHtml = injectHeadAndRoot(template, {
      lang: lang === "bn" ? "bn-IN" : "en-IN",
      title:
        lang === "bn"
          ? "পশ্চিমবঙ্গের সব পরিষেবা এলাকা – এপক্সি ফ্লোরিং | Bengal Epoxy"
          : "Epoxy Flooring Service Areas in West Bengal | Bengal Epoxy",
      description:
        lang === "bn"
          ? "কলকাতা, ঝাড়গ্রাম, খড়গপুর, মেদিনীপুর ও বাঁকুড়ায় Bengal Epoxy-র ৩–৬ মিমি এপক্সি ফ্লোরিং, স্থানীয় আবহাওয়া সমাধান ও খরচ জানুন।"
          : "Explore Bengal Epoxy’s Wave 1 service hubs: Kolkata, Jhargram (HQ), Kharagpur, Medinipur & Bankura—local climate specs, pricing ₹75–₹360/sq ft & free moisture checks.",
      canonicalUrl: `${SITE_URL}${hubPath}`,
      ogImage: `${SITE_URL}/og/metallic-epoxy-floor-kolkata.webp`,
      ogImageAlt: "Bengal Epoxy service areas across West Bengal",
      alternates: [
        { hrefLang: "en-IN", href: `${SITE_URL}${getHubUrl("en")}` },
        { hrefLang: "bn-IN", href: `${SITE_URL}${getHubUrl("bn")}` },
        { hrefLang: "x-default", href: `${SITE_URL}${getHubUrl("en")}` },
      ],
      rootHtml: renderHubStaticHtml(lang),
    });
    await writeFile(path.join(outDir, "index.html"), hubHtml, "utf-8");
  }

  // 3. Pre-render all 5 Wave 1 cities in English and Bengali
  for (const slug of CITY_ORDER) {
    const city = LOCATIONS_DATA[slug];
    for (const lang of ["en", "bn"] as const) {
      const routePath = getLocationUrl(slug, lang);
      const outDir = path.join(distPublicDir, ...routePath.split("/").filter(Boolean));
      await mkdir(outDir, { recursive: true });
      const cityHtml = injectHeadAndRoot(template, {
        lang: lang === "bn" ? "bn-IN" : "en-IN",
        title: city.seo[lang].title,
        description: city.seo[lang].description,
        canonicalUrl: `${SITE_URL}${routePath}`,
        ogImage: `${SITE_URL}${city.ogImage}`,
        ogImageAlt: city.ogImageAlt,
        alternates: [
          { hrefLang: "en-IN", href: `${SITE_URL}${getLocationUrl(slug, "en")}` },
          { hrefLang: "bn-IN", href: `${SITE_URL}${getLocationUrl(slug, "bn")}` },
          { hrefLang: "x-default", href: `${SITE_URL}${getLocationUrl(slug, "en")}` },
        ],
        rootHtml: renderCityStaticHtml(city, lang),
      });
      await writeFile(path.join(outDir, "index.html"), cityHtml, "utf-8");
    }
  }
}
