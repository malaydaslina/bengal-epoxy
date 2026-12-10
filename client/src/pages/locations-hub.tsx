import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Compass, Languages, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { useLocation } from "wouter";
import { RealBengalServiceMap } from "@/components/locations/RealBengalServiceMap";
import {
  CITY_ORDER,
  FLOOR_SYSTEMS,
  LOCATIONS_DATA,
  getHubUrl,
  getLocationUrl,
  type CitySlug,
  type PageLang,
} from "@/data/locations";
import { buildBreadcrumbSchema, useRouteSeo } from "@/lib/seo";

const WHATSAPP_NUMBER = "919732990333";

export default function LocationsHubPage({ lang = "en" }: { lang?: PageLang }) {
  const [, setLocation] = useLocation();
  const [selectedSlug, setSelectedSlug] = useState<CitySlug>("kolkata");

  const enUrl = getHubUrl("en");
  const bnUrl = getHubUrl("bn");
  const canonicalPath = lang === "bn" ? bnUrl : enUrl;
  const switchUrl = lang === "bn" ? enUrl : bnUrl;
  const selectedCity = LOCATIONS_DATA[selectedSlug];

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: lang === "bn" ? "এপক্সি ফ্লোরিং এলাকা" : "Epoxy Flooring Areas", path: canonicalPath },
        ]),
        {
          "@type": "CollectionPage",
          name:
            lang === "bn"
              ? "পশ্চিমবঙ্গে Bengal Epoxy পরিষেবা এলাকা"
              : "Bengal Epoxy Service Areas Across West Bengal",
          url: `https://bengalepoxy.com${canonicalPath}`,
          inLanguage: lang === "bn" ? "bn-IN" : "en-IN",
          isPartOf: { "@id": "https://bengalepoxy.com/#website" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: CITY_ORDER.map((slug, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: `${LOCATIONS_DATA[slug].name} Epoxy Flooring`,
              url: `https://bengalepoxy.com${getLocationUrl(slug, lang)}`,
            })),
          },
        },
      ],
    }),
    [lang, canonicalPath],
  );

  useRouteSeo({
    title:
      lang === "bn"
        ? "পশ্চিমবঙ্গের সব পরিষেবা এলাকা – এপক্সি ফ্লোরিং | Bengal Epoxy"
        : "Epoxy Flooring Service Areas in West Bengal | Bengal Epoxy",
    description:
      lang === "bn"
        ? "কলকাতা, ঝাড়গ্রাম, খড়গপুর, মেদিনীপুর ও বাঁকুড়ায় Bengal Epoxy-র ৩–৬ মিমি এপক্সি ফ্লোরিং, স্থানীয় আবহাওয়া সমাধান ও খরচ জানুন।"
        : "Explore Bengal Epoxy’s Wave 1 service hubs: Kolkata, Jhargram (HQ), Kharagpur, Medinipur & Bankura—local climate specs, pricing ₹75–₹360/sq ft & free moisture checks.",
    canonicalPath,
    ogType: "website",
    ogImage: "/og/metallic-epoxy-floor-kolkata.webp",
    ogImageAlt: "Bengal Epoxy service areas across West Bengal",
    lang,
    alternates: [
      { hrefLang: "en-IN", path: enUrl },
      { hrefLang: "bn-IN", path: bnUrl },
      { hrefLang: "x-default", path: enUrl },
    ],
    jsonLd,
  });

  const handleHomeLocationsJump = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLocation("/#locations");
    setTimeout(() => {
      document.getElementById("locations")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  return (
    <div className="min-h-screen bg-[#fbf6ef] text-[#14110f]" data-testid={`page-locations-hub-${lang}`}>
      {/* Header bar with link back to Homepage Location Tab */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0908]/95 text-[#f7efe7] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="/#locations"
            onClick={handleHomeLocationsJump}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[#e06a12]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#ff8b3d]" />
            <span>{lang === "bn" ? "হোম লোকেশন ট্যাব" : "Home · Locations Tab"}</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href={switchUrl}
              onClick={(e) => {
                e.preventDefault();
                setLocation(switchUrl);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e06a12]/45 bg-[#e06a12]/12 px-3.5 py-1.5 text-xs font-semibold text-[#ffb077]"
            >
              <Languages className="h-3.5 w-3.5" />
              <span className="font-bengali">{lang === "bn" ? "English" : "বাংলা"}</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                lang === "bn"
                  ? "নমস্কার Bengal Epoxy, আমি আমার এলাকার জন্য এপক্সি ফ্লোরিং সম্পর্কে জানতে চাই।"
                  : "Hello Bengal Epoxy, I want to check epoxy flooring service and pricing for my area in West Bengal.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#e06a12] px-4 py-1.5 text-xs font-semibold text-white sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero + Map Teal Service-Area Map */}
      <section className="bg-[#0a0908] py-14 text-[#f7efe7] sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1a9c91]/40 bg-[#1a9c91]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5ce1d6]">
              <Compass className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "পশ্চিমবঙ্গ পরিষেবা নেটওয়ার্ক" : "West Bengal Service Map"}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl italic font-semibold leading-tight text-white sm:text-5xl">
              {lang === "bn"
                ? "ঝাড়গ্রাম থেকে কলকাতা ও দক্ষিণবঙ্গ — প্রতিটি শহরের নিজস্ব জলবায়ু অনুযায়ী এপক্সি"
                : "Epoxy Flooring Built for Every Bengal City’s Climate"}
            </h1>

            <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
              {lang === "bn"
                ? "ম্যাপে আপনার শহর বেছে নিন—প্রতিটি শহরের ড্যাম্প, তাপমাত্রা, খরচ (₹৭৫–₹৩৬০/sq ft) ও ৭-ধাপের ইনস্টলেশন গাইড দেখুন।"
                : "Select your city on the Map Teal route network to inspect local weather challenges, slab preparation protocols, real ₹/sq ft price bands, and direct WhatsApp estimates."}
            </p>

            {/* Quick City Selector Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CITY_ORDER.map((slug) => {
                const c = LOCATIONS_DATA[slug];
                const active = slug === selectedSlug;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => setSelectedSlug(slug)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#e06a12] text-white"
                        : "border border-white/15 bg-white/5 text-white/80 hover:border-white/35"
                    }`}
                  >
                    <MapPin className="h-3 w-3" />
                    <span>{lang === "bn" ? c.bengaliName : c.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected City Live Dossier */}
            <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.04] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5ce1d6]">
                  {selectedCity.isHeadquarters
                    ? lang === "bn"
                      ? "হেডকোয়ার্টার"
                      : "Headquarters"
                    : selectedCity.driveFromHq[lang]}
                </span>
                <span className="font-mono text-xs text-[#ffb077]">{selectedCity.hero.thicknessBadge}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl italic font-semibold text-white">
                {selectedCity.hero.h1[lang]}
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/75">{selectedCity.hero.promise[lang]}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={getLocationUrl(selectedCity.slug, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation(getLocationUrl(selectedCity.slug, lang));
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e06a12] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#cc5406]"
                >
                  <span>
                    {lang === "bn"
                      ? `${selectedCity.bengaliName} পেজ দেখুন`
                      : `Open ${selectedCity.name} Guide`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="/#locations"
                  onClick={handleHomeLocationsJump}
                  className="text-xs font-medium text-white/70 underline hover:text-white"
                >
                  {lang === "bn" ? "হোম লোকেশন ট্যাবে দেখুন" : "View on Home Locations Tab"}
                </a>
              </div>
            </div>
          </div>

          {/* Real Interactive Map Teal Service-Area Map (Strictly adhering to brand kit: Map Teal ONLY here) */}
          <div className="rounded-3xl border border-[#1a9c91]/30 bg-[#0d1414] p-4 shadow-2xl sm:p-5">
            <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5ce1d6]">
              <span>{lang === "bn" ? "দক্ষিণবঙ্গ রুট ম্যাপ" : "South Bengal Service Corridor"}</span>
              <span>HQ: Jhargram</span>
            </div>

            <RealBengalServiceMap
              lang={lang}
              selectedSlug={selectedSlug}
              onSelectCity={(slug) => setSelectedSlug(slug)}
              mode="hub"
            />
          </div>
        </div>
      </section>

      {/* Wave 1 City Cards */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl italic font-semibold text-[#14110f]">
            {lang === "bn" ? "আমাদের প্রধান ৫টি পরিষেবা অঞ্চল" : "Explore All 5 Wave-1 City Guides"}
          </h2>
          <p className="mt-2 text-sm text-[#5f4e42]">
            {lang === "bn"
              ? "প্রতিটি শহরের নিজস্ব আবহাওয়া, খরচ ও ৭-ধাপের কাজের বিবরণ দেখতে কার্ডে ক্লিক করুন।"
              : "Every location page details local climate risks, traditional-vs-epoxy comparisons, 3–6mm specs, and city-specific answers."}
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CITY_ORDER.map((slug) => {
            const city = LOCATIONS_DATA[slug];
            const url = getLocationUrl(slug, lang);
            return (
              <article
                key={slug}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e3d3c5] bg-[#fffaf4] shadow-xs transition hover:-translate-y-0.5 hover:border-[#e06a12]/60"
              >
                <div>
                  <img
                    src={city.ogImage}
                    alt={city.ogImageAlt}
                    className="aspect-[16/9] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#b84a05]">
                      <span>{city.hero.climateBadge[lang]}</span>
                      <span className="font-mono">{city.hero.thicknessBadge}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl italic font-semibold text-[#14110f]">
                      {lang === "bn" ? city.bengaliName : city.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#5f4e42]">{city.hero.promise[lang]}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#ebd9ca] px-5 py-3.5">
                  <a
                    href={url}
                    onClick={(e) => {
                      e.preventDefault();
                      setLocation(url);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b84a05] hover:text-[#14110f]"
                  >
                    <span>{lang === "bn" ? "বিস্তারিত দেখুন" : "Open Location Guide"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="/#locations"
                    onClick={handleHomeLocationsJump}
                    className="text-[11px] font-medium text-[#7a604f] hover:underline"
                  >
                    {lang === "bn" ? "হোম ট্যাব" : "Home Tab"}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Summary AEO Price Table */}
        <div className="mt-12 rounded-3xl border border-[#e3d3c5] bg-[#f8efe5] p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#b84a05]">
            <ShieldCheck className="h-4 w-4" />
            <span>{lang === "bn" ? "পশ্চিমবঙ্গ এপক্সি রেট গাইড" : "West Bengal Epoxy System Rate Overview"}</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FLOOR_SYSTEMS.map((sys) => (
              <div key={sys.id} className="rounded-2xl border border-[#e3d3c5] bg-white p-4 text-xs">
                <div className="font-bold text-[#14110f]">{sys.name[lang]}</div>
                <div className="mt-1 font-mono font-semibold text-[#b84a05]">
                  {sys.pricePerSqFt} / sq ft · {sys.thickness}
                </div>
                <div className="mt-1 text-[#5f4e42]">{sys.warranty}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
