import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Factory,
  Home,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
} from "lucide-react";
import { useLocation } from "wouter";
import {
  CITY_ORDER,
  FLOOR_SYSTEMS,
  LOCATIONS_DATA,
  getHubUrl,
  getLocationUrl,
  type CitySlug,
  type PageLang,
} from "@/data/locations";
import { CityHeritageMotif, RegionalSectionDivider } from "@/components/locations/CityHeritageMotif";
import { MillimeterDepthLab } from "@/components/locations/MillimeterDepthLab";
import { ClimateCureTimeline } from "@/components/locations/ClimateCureTimeline";
import { SpaceSystemSelector } from "@/components/locations/SpaceSystemSelector";
import { RealBengalServiceMap } from "@/components/locations/RealBengalServiceMap";
import { buildBreadcrumbSchema, useRouteSeo } from "@/lib/seo";
import NotFound from "@/pages/not-found";

const WHATSAPP_NUMBER = "919732990333";

function trackLeadEvent(action: string, citySlug: string, lang: PageLang) {
  if (typeof window !== "undefined") {
    const win = window as unknown as { gtag?: (...args: unknown[]) => void };
    win.gtag?.("event", action, {
      location_slug: citySlug,
      page_language: lang,
    });
  }
}

function getSpaceIcon(id: string) {
  if (id === "home") return Home;
  if (id === "showroom") return Store;
  if (id === "factory") return Factory;
  return Building2;
}

export default function LocationPage({
  citySlug,
  lang = "en",
}: {
  citySlug: string;
  lang?: PageLang;
}) {
  const [, setLocation] = useLocation();
  const data = LOCATIONS_DATA[citySlug as CitySlug];

  const [leadName, setLeadName] = useState("");
  const [leadArea, setLeadArea] = useState("");
  const [leadSqFt, setLeadSqFt] = useState("");

  const enUrl = data ? getLocationUrl(data.slug, "en") : "/";
  const bnUrl = data ? getLocationUrl(data.slug, "bn") : "/";
  const canonicalPath = lang === "bn" ? bnUrl : enUrl;

  const jsonLd = useMemo(() => {
    if (!data) return undefined;
    return {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: lang === "bn" ? "এলাকা সমূহ" : "Locations", path: getHubUrl(lang) },
          { name: lang === "bn" ? data.bengaliName : data.name, path: canonicalPath },
        ]),
        {
          "@type": "WebPage",
          url: `https://bengalepoxy.com${canonicalPath}`,
          name: data.seo[lang].title,
          inLanguage: lang === "bn" ? "bn-IN" : "en-IN",
          isPartOf: { "@id": "https://bengalepoxy.com/#website" },
          about: {
            "@type": "City",
            name: data.name,
            alternateName: data.alternateNames,
          },
          mainEntity: {
            "@type": "Service",
            serviceType: "Epoxy Flooring Installation",
            provider: { "@id": "https://bengalepoxy.com/#organization" },
            areaServed: {
              "@type": "City",
              name: data.name,
              geo: {
                "@type": "GeoCoordinates",
                latitude: data.coordinates.lat,
                longitude: data.coordinates.lng,
              },
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `Bengal Epoxy Systems in ${data.name}`,
              itemListElement: FLOOR_SYSTEMS.map((sys) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: `${sys.name.en} (${sys.thickness})`,
                  description: sys.summary.en,
                },
              })),
            },
          },
        },
      ],
    };
  }, [data, lang, canonicalPath]);

  useRouteSeo({
    title: data ? data.seo[lang].title : "Location Not Found | Bengal Epoxy",
    description: data ? data.seo[lang].description : "Requested location page was not found.",
    canonicalPath,
    ogType: "website",
    ogImage: data?.ogImage,
    ogImageAlt: data?.ogImageAlt,
    lang,
    alternates: data
      ? [
          { hrefLang: "en-IN", path: enUrl },
          { hrefLang: "bn-IN", path: bnUrl },
          { hrefLang: "x-default", path: enUrl },
        ]
      : undefined,
    jsonLd,
  });

  if (!data) {
    return <NotFound />;
  }

  const cityDisplay = lang === "bn" ? data.bengaliName : data.name;
  const switchLangUrl = lang === "bn" ? enUrl : bnUrl;
  const quickMessage = leadName || leadArea || leadSqFt
    ? lang === "bn"
      ? `নমস্কার, আমি ${data.bengaliName}${leadArea ? ` (${leadArea})` : ""} থেকে লিখছি।${leadName ? ` নাম: ${leadName}।` : ""} আমার ${leadSqFt || "___"} sq ft জায়গায় epoxy floor নিয়ে জানতে চাই।`
      : `Hello Bengal Epoxy, I am writing from ${data.name}${leadArea ? ` (${leadArea})` : ""}.${leadName ? ` Name: ${leadName}.` : ""} I need an estimate for ${leadSqFt || "___"} sq ft epoxy flooring.`
    : data.hero.whatsappPrefill[lang];

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(quickMessage)}`;

  const handleHomeLocationsJump = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLocation("/#locations");
    setTimeout(() => {
      document.getElementById("locations")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  return (
    <div className="min-h-screen bg-[#fbf6ef] text-[#14110f]" data-testid={`page-location-${data.slug}-${lang}`}>
      {/* Sticky Top Navigation Bar linking to Home Locations Tab + Areas Hub + EN/বাংলা Switch */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0908]/95 text-[#f7efe7] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href="/#locations"
              onClick={handleHomeLocationsJump}
              data-testid="link-back-home-locations"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[#e06a12] hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#ff8b3d]" />
              <span>{lang === "bn" ? "হোম লোকেশন ট্যাব" : "Home · Locations"}</span>
            </a>

            <a
              href={getHubUrl(lang)}
              onClick={(e) => {
                e.preventDefault();
                setLocation(getHubUrl(lang));
              }}
              data-testid="link-locations-hub"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/30 hover:text-white"
            >
              <Compass className="h-3.5 w-3.5 text-[#2bb3a9]" />
              <span>{lang === "bn" ? "সব এলাকা" : "All Areas"}</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={switchLangUrl}
              onClick={(e) => {
                e.preventDefault();
                setLocation(switchLangUrl);
              }}
              data-testid="button-language-switch"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e06a12]/45 bg-[#e06a12]/12 px-3.5 py-1.5 text-xs font-semibold text-[#ffb077] transition hover:bg-[#e06a12]/25"
            >
              <Languages className="h-3.5 w-3.5" />
              <span className="font-bengali">{lang === "bn" ? "English" : "বাংলায় দেখুন"}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackLeadEvent("whatsapp_tap", data.slug, lang)}
              className="hidden items-center gap-1.5 rounded-full bg-[#e06a12] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#c75b12] sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "ফ্রি ভিজিট" : "Free Site Visit"}</span>
            </a>
          </div>
        </div>
      </header>

      {/* BLOCK 1: Bespoke Heritage Architectural Hero Stage (Night Black + Traditional Motif) */}
      <section className="relative overflow-hidden bg-[#0a0908] text-[#f7efe7]">
        {/* Subtle liquid-resin ambient radial highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(224,106,18,0.16),transparent_42%),radial-gradient(circle_at_85%_75%,rgba(255,155,78,0.08),transparent_38%)]"
        />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:py-20">
          <div>
            {/* Breadcrumb with direct link to Homepage Location Tab */}
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/60">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setLocation("/");
                }}
                className="hover:text-white"
              >
                Bengal Epoxy
              </a>
              <span>/</span>
              <a href="/#locations" onClick={handleHomeLocationsJump} className="hover:text-[#ffb077]">
                {lang === "bn" ? "লোকেশন" : "Where We Serve"}
              </a>
              <span>/</span>
              <a
                href={getHubUrl(lang)}
                onClick={(e) => {
                  e.preventDefault();
                  setLocation(getHubUrl(lang));
                }}
                className="hover:text-[#ffb077]"
              >
                {lang === "bn" ? "এপক্সি ফ্লোরিং" : "Epoxy Flooring"}
              </a>
              <span>/</span>
              <span className="font-semibold text-[#ffb077]">{cityDisplay}</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#e06a12]/35 bg-[#e06a12]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ffb077]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{data.heritageTag[lang]}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl italic font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {data.hero.h1[lang]}
            </h1>

            <p className="mt-3 font-bengali text-lg font-medium text-[#ffb077] sm:text-xl">
              {data.hero.subLine[lang]}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              {data.hero.promise[lang]}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackLeadEvent("whatsapp_tap", data.slug, lang)}
                data-testid="button-hero-whatsapp"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#e06a12] px-7 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(224,106,18,0.85)] transition hover:-translate-y-0.5 hover:bg-[#cc5406]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === "bn"
                    ? `${data.bengaliName}-এ হোয়াটসঅ্যাপে রেট জানুন`
                    : `WhatsApp for ${data.name} Quote`}
                </span>
              </a>
              <a
                href="tel:+919732990333"
                onClick={() => trackLeadEvent("call_tap", data.slug, lang)}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition hover:border-white/45 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#ff8b3d]" />
                <span>+91 97329 90333</span>
              </a>
            </div>

            {/* 4 Space Tiles */}
            <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {data.spaceTiles.map((tile) => {
                const Icon = getSpaceIcon(tile.id);
                return (
                  <div
                    key={tile.id}
                    className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                        <Icon className="h-3.5 w-3.5 text-[#ff8b3d]" />
                        {tile.label[lang]}
                      </span>
                      <span className="font-mono text-[11px] text-[#ffb077]">{tile.thickness}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-white/65">{tile.localUseCase[lang]}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Stage: Custom Traditional Heritage Line-Art + Climate & Spec Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-[#171310] via-[#100d0b] to-[#0a0908] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
              <span>{data.hero.climateBadge[lang]}</span>
              <span className="rounded-full border border-[#e06a12]/40 bg-[#e06a12]/10 px-2.5 py-0.5 font-mono text-[#ffb077]">
                {data.hero.thicknessBadge}
              </span>
            </div>

            <div className="my-4 flex items-center justify-center rounded-2xl border border-white/10 bg-[#0a0908]/80 p-4 text-[#ff8b3d]">
              <CityHeritageMotif city={data.slug} className="h-48 w-full max-w-[340px]" />
            </div>

            <p className="text-center text-[11px] italic text-white/55">{data.heritageTag.motifCaption[lang]}</p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/12">
              <img
                src={data.ogImage}
                alt={data.ogImageAlt}
                className="aspect-[16/9] w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/75">
              <span>{data.driveFromHq[lang]}</span>
              <span className="font-mono text-[#ffb077]">₹75 – ₹360 / sq ft</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BLOCK 2: Pillar 1 — What is Epoxy Flooring & Plain-Language Glossary */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="heading-what-is-epoxy">
        <RegionalSectionDivider city={data.slug} />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c75b12]">
              {lang === "bn" ? "সহজ ব্যাখ্যা ও ধরন" : "Epoxy Explained Clearly"}
            </div>
            <h2
              id="heading-what-is-epoxy"
              className="mt-2 font-display text-3xl italic font-semibold leading-tight text-[#14110f] sm:text-4xl"
            >
              {data.whatIsEpoxy.heading[lang]}
            </h2>
            <p className="mt-4 rounded-2xl border border-[#e3d3c5] bg-[#fffaf4] p-5 text-[15px] leading-7 text-[#2b241f] shadow-xs">
              {data.whatIsEpoxy.directAnswer[lang]}
            </p>

            {/* Areas Covered Strip + Real Interactive City Map */}
            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5f4e42]">
                {lang === "bn" ? `${data.bengaliName} অঞ্চলে পরিষেবা এলাকা:` : `Local areas served around ${data.name}:`}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {data.localZones.map((zone) => (
                  <span
                    key={zone}
                    className="rounded-full border border-[#d8c4b4] bg-white px-3 py-1 text-xs font-medium text-[#2b241f]"
                  >
                    {zone}
                  </span>
                ))}
              </div>
              <div className="mt-5">
                <RealBengalServiceMap
                  lang={lang}
                  selectedSlug={data.slug}
                  onSelectCity={(slug) => setLocation(getLocationUrl(slug, lang))}
                  mode="city"
                  heightClass="h-[240px] sm:h-[260px]"
                />
              </div>
            </div>
          </div>

          {/* Technical words explained in one line (per brand rules) */}
          <div className="rounded-3xl border border-[#e3d3c5] bg-[#f8efe5] p-6">
            <h3 className="font-display text-xl italic font-semibold text-[#14110f]">
              {lang === "bn" ? "সহজ ভাষায় এপক্সির পরিভাষা" : "Technical Terms in One Simple Line"}
            </h3>
            <dl className="mt-4 space-y-3.5">
              {data.whatIsEpoxy.glossaryTerms.map((item) => (
                <div key={item.term} className="rounded-2xl border border-[#e3d3c5] bg-white p-4">
                  <dt className="text-sm font-bold text-[#b84a05]">{item.term}</dt>
                  <dd className="mt-1 text-xs leading-5 text-[#2b241f]">{item.enMeaning}</dd>
                  <dd className="mt-1 font-bengali text-xs leading-5 text-[#5f4e42]">{item.bnMeaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* BLOCK 3: Pillar 2 — Why Epoxy Rather Than Traditional Options */}
      <MillimeterDepthLab
        lang={lang}
        heading={data.whyNotTraditional.heading[lang]}
        directAnswer={data.whyNotTraditional.directAnswer[lang]}
        localPainPoint={data.whyNotTraditional.localPainPoint[lang]}
      />

      {/* BLOCK 4 & 5: Pillars 3 & 4 — City Climate & 7-Step Execution Protocol */}
      <ClimateCureTimeline
        lang={lang}
        cityName={cityDisplay}
        climateHeading={data.climateProfile.heading[lang]}
        climateDirectAnswer={data.climateProfile.directAnswer[lang]}
        stressCards={data.climateProfile.stressCards}
        executionHeading={data.executionProtocol.heading[lang]}
        executionDirectAnswer={data.executionProtocol.directAnswer[lang]}
        siteLogisticsNote={data.executionProtocol.siteLogisticsNote[lang]}
        durationSummary={data.executionProtocol.durationSummary[lang]}
        steps={data.executionProtocol.steps}
      />

      {/* BLOCK 6: Systems & Honest Price Band */}
      <SpaceSystemSelector lang={lang} cityName={cityDisplay} spaceTiles={data.spaceTiles} />

      {/* BLOCK 7: Pillar 5 — Why Choose Bengal Epoxy & Honest Reviews Slot (Left Blank) */}
      <section className="border-y border-[#e3d3c5] bg-[#f8efe5] py-12 sm:py-16" aria-labelledby="heading-why-us">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c75b12]">
              <Award className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "কেন Bengal Epoxy" : "Why Choose Bengal Epoxy"}</span>
            </div>
            <h2
              id="heading-why-us"
              className="mt-2 font-display text-3xl italic font-semibold leading-tight text-[#14110f] sm:text-4xl"
            >
              {data.whyBengalEpoxy.heading[lang]}
            </h2>
            <p className="mt-4 rounded-2xl border border-[#e3d3c5] bg-white p-5 text-[15px] leading-7 text-[#2b241f] shadow-xs">
              {data.whyBengalEpoxy.directAnswer[lang]}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {data.whyBengalEpoxy.pillars.map((pillar) => (
              <article key={pillar.title.en} className="rounded-2xl border border-[#e3d3c5] bg-[#fffaf4] p-5 shadow-xs">
                <CheckCircle2 className="h-5 w-5 text-[#e06a12]" />
                <h3 className="mt-3 font-display text-xl italic font-semibold text-[#14110f]">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5f4e42]">{pillar.body[lang]}</p>
              </article>
            ))}
          </div>

          {/* Written Guarantee Summary + Intentionally Blank Reviews Note */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#e3d3c5] bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b84a05]">
                <ShieldCheck className="h-4 w-4" />
                <span>{lang === "bn" ? "লিখিত ওয়ারেন্টি" : "Written Workmanship Guarantee"}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#2b241f]">
                {lang === "bn"
                  ? "কাজের সিস্টেম অনুযায়ী ১ বছর (Silver), ৩ বছর (Gold) এবং ৫ বছর (Royal Platinum) পর্যন্ত লিখিত বন্ড ও পিলিং-প্রতিরোধী গ্যারান্টি সার্টিফিকেট দেওয়া হয়। কাজ শুরুর আগে মেঝের আর্দ্রতা পরীক্ষা (<৪% RH) বাধ্যতামূলক।"
                  : "Projects include written workmanship protection—1-Year Silver, 3-Year Gold, or 5-Year Royal Platinum depending on system thickness—backed by mandatory pre-pour slab moisture testing (<4% RH)."}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-[#5f4e42]">
                <span className="rounded-full bg-[#fdf3e7] px-3 py-1">Pidilite</span>
                <span className="rounded-full bg-[#fdf3e7] px-3 py-1">Sika</span>
                <span className="rounded-full bg-[#fdf3e7] px-3 py-1">Ardex Endura</span>
                <span className="rounded-full bg-[#fdf3e7] px-3 py-1">MYK Arment</span>
                <span className="rounded-full bg-[#fdf3e7] px-3 py-1">Atul India</span>
              </div>
            </div>

            {/* Blank Reviews Slot (no fabricated testimonials) */}
            <div className="rounded-2xl border border-dashed border-[#c8b3a2] bg-[#fffaf4] p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a604f]">
                {lang === "bn" ? `${data.bengaliName} গ্রাহক রিভিউ` : `${data.name} Local Reviews & Case Studies`}
              </div>
              <p className="mt-3 text-sm leading-6 text-[#5f4e42]">
                {lang === "bn"
                  ? "আমরা কখনোই ভুয়া বা বানানো রিভিউ প্রকাশ করি না। এই এলাকার অনুমোদিত গ্রাহক রিভিউ ও কাজের ছবি শীঘ্রই যুক্ত হবে। ততক্ষণ আমাদের Trustpilot প্রোফাইল দেখতে বা সরাসরি স্যাম্পল দেখার জন্য ফ্রি ভিজিট বুক করতে পারেন।"
                  : "We never publish fabricated reviews. Verified local customer reviews and permission-approved project photos for this city will be added here directly. Meanwhile, you can check our verified Trustpilot page or request real material samples during a free inspection."}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="https://www.trustpilot.com/review/bengalepoxy.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4b4] bg-white px-4 py-2 text-xs font-semibold text-[#14110f] hover:border-[#e06a12]"
                >
                  <span>Trustpilot Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation("/catalogue");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4b4] bg-white px-4 py-2 text-xs font-semibold text-[#14110f] hover:border-[#e06a12]"
                >
                  <span>{lang === "bn" ? "ডিজাইন ক্যাটালগ দেখুন" : "View Design Catalogue"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 8: Pillar 6 — Always-Visible AEO / GEO Q&A Cards */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="heading-aeo-questions">
        <div className="max-w-3xl">
          <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c75b12]">
            {lang === "bn" ? "সাধারণ প্রশ্ন ও স্পষ্ট উত্তর" : `Key Questions About Epoxy in ${data.name}`}
          </div>
          <h2
            id="heading-aeo-questions"
            className="mt-2 font-display text-3xl italic font-semibold leading-tight text-[#14110f] sm:text-4xl"
          >
            {lang === "bn"
              ? `${data.bengaliName}-এ এপক্সি মেঝে সম্পর্কে জরুরি প্রশ্নোত্তর`
              : `Direct Answers Before You Book in ${data.name}`}
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {data.aeoQuestions.map((item, idx) => (
            <article
              key={item.q.en}
              className="rounded-2xl border border-[#e3d3c5] bg-[#fffaf4] p-5 shadow-xs"
            >
              <div className="font-mono text-[11px] font-semibold text-[#c75b12]">
                Q{String(idx + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-1 font-display text-xl italic font-semibold leading-snug text-[#14110f]">
                {item.q[lang]}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#2b241f]">{item.directAnswer[lang]}</p>
              <p className="mt-2 border-t border-[#ebd9ca] pt-2 text-xs leading-5 text-[#5f4e42]">
                {item.detail[lang]}
              </p>
            </article>
          ))}
        </div>

        {/* Honest Seasonal Scheduling Note (no fake urgency) */}
        <div className="mt-6 rounded-2xl border border-[#e06a12]/25 bg-[#fff2e6] p-4 text-xs leading-6 text-[#692704]">
          <strong>{lang === "bn" ? "উৎসব বা অনুষ্ঠানের আগে পরিকল্পনা: " : "Festival & Event Scheduling: "}</strong>
          {lang === "bn"
            ? "দুর্গাপূজা বা অনুষ্ঠানের অন্তত ১০–১৪ দিন আগে ফ্রি সাইট ভিজিট বুক করলে কোনো তাড়াহুড়ো ছাড়াই নিখুঁত কিউরিং সহ কাজ শেষ করা যায়।"
            : "Book your free site visit at least 10–14 days before Durga Puja, winter weddings, or plant shutdowns so resin curing completes without rushing."}
        </div>
      </section>

      {/* BLOCK 9: Easy Next Step — 3-Field Quick Estimate + City-Tagged WhatsApp */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl bg-[#0a0908] p-6 text-[#f7efe7] shadow-2xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ff8b3d]">
                {lang === "bn" ? "পরবর্তী সহজ ধাপ" : "Easy Next Step"}
              </div>
              <h2 className="mt-2 font-display text-3xl italic font-semibold text-white sm:text-4xl">
                {lang === "bn"
                  ? `${data.bengaliName}-এ ফ্রি সাইট ভিজিট ও অনুমান নিন`
                  : `Send a photo & room size for a quick ${data.name} estimate`}
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/75">
                {lang === "bn"
                  ? "কোনো বাধ্যবাধকতা নেই—আপনার নাম, এলাকার নাম ও আনুমানিক sq ft লিখে হোয়াটসঅ্যাপে পাঠান, অথবা সরাসরি কল করুন।"
                  : "Zero pressure—enter your locality and rough sq ft to prefill WhatsApp, or call directly for a free pinless slab moisture check."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="tel:+919732990333"
                  onClick={() => trackLeadEvent("call_tap", data.slug, lang)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-white/40"
                >
                  <Phone className="h-4 w-4 text-[#ff8b3d]" />
                  +91 97329 90333
                </a>
                <a
                  href="/#locations"
                  onClick={handleHomeLocationsJump}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white/80 hover:border-[#e06a12] hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#ff8b3d]" />
                  {lang === "bn" ? "হোম পেজের লোকেশন ট্যাবে ফিরুন" : "Back to Home Locations Tab"}
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                trackLeadEvent("quick_estimate_submit", data.slug, lang);
                window.open(whatsappHref, "_blank", "noopener,noreferrer");
              }}
              className="grid gap-3 rounded-2xl border border-white/12 bg-white/[0.04] p-5"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs text-white/75">
                  <span className="mb-1 block font-semibold">{lang === "bn" ? "আপনার নাম" : "Your Name"}</span>
                  <input
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder={lang === "bn" ? "যেমন: অনির্বাণ" : "e.g. Anirban"}
                    className="w-full rounded-xl border border-white/15 bg-[#120e0b] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#e06a12] focus:outline-none"
                  />
                </label>
                <label className="block text-xs text-white/75">
                  <span className="mb-1 block font-semibold">{lang === "bn" ? "এলাকা / পাড়া" : `Locality in ${data.name}`}</span>
                  <input
                    type="text"
                    value={leadArea}
                    onChange={(e) => setLeadArea(e.target.value)}
                    placeholder={data.localZones[0]}
                    className="w-full rounded-xl border border-white/15 bg-[#120e0b] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#e06a12] focus:outline-none"
                  />
                </label>
              </div>
              <label className="block text-xs text-white/75">
                <span className="mb-1 block font-semibold">{lang === "bn" ? "আনুমানিক জায়গা (sq ft)" : "Approx. Area (sq ft)"}</span>
                <input
                  type="text"
                  value={leadSqFt}
                  onChange={(e) => setLeadSqFt(e.target.value)}
                  placeholder="e.g. 650"
                  className="w-full rounded-xl border border-white/15 bg-[#120e0b] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#e06a12] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="mt-1 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#e06a12] px-6 text-sm font-semibold text-white transition hover:bg-[#cc5406]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === "bn"
                    ? `${data.bengaliName} হোয়াটসঅ্যাপ মেসেজ পাঠান`
                    : `Send ${data.name} Estimate on WhatsApp`}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Night Black Footer with Sibling City Links & Home Location Tab Link */}
      <footer className="border-t border-white/10 bg-[#0a0908] py-10 text-[#f7efe7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="font-display text-2xl italic font-semibold text-white">
                Bengal <span className="text-[#ff8b3d]">Epoxy</span>
              </div>
              <p className="mt-1 text-xs text-white/60">
                {lang === "bn"
                  ? "ঝাড়গ্রাম হেডকোয়ার্টার • কলকাতা, খড়গপুর, মেদিনীপুর, ঝাড়গ্রাম ও বাঁকুড়ায় পরিষেবা"
                  : "HQ: Jhargram, West Bengal • Serving Kolkata, Jhargram, Kharagpur, Medinipur & Bankura"}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="/#locations"
                onClick={handleHomeLocationsJump}
                className="rounded-full border border-[#e06a12]/50 bg-[#e06a12]/10 px-3.5 py-1.5 text-xs font-semibold text-[#ffb077] hover:bg-[#e06a12]/20"
              >
                {lang === "bn" ? "হোম: Where We Serve" : "Home: Locations Tab"}
              </a>
              <a
                href={getHubUrl(lang)}
                onClick={(e) => {
                  e.preventDefault();
                  setLocation(getHubUrl(lang));
                }}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/80 hover:border-white/35"
              >
                {lang === "bn" ? "সব এলাকার ম্যাপ" : "Areas Hub"}
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs text-white/50">
              {lang === "bn" ? "অন্যান্য শহর:" : "Service Locations:"}
            </span>
            {CITY_ORDER.map((slug) => {
              const city = LOCATIONS_DATA[slug];
              const url = getLocationUrl(slug, lang);
              return (
                <a
                  key={slug}
                  href={url}
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation(url);
                  }}
                  className={`rounded-full px-3 py-1 text-xs transition ${
                    slug === data.slug
                      ? "bg-[#e06a12] font-semibold text-white"
                      : "border border-white/15 text-white/75 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {lang === "bn" ? city.bengaliName : city.name}
                </a>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
