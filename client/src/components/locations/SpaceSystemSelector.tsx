import { useState } from "react";
import { motion } from "framer-motion";
import { Check, IndianRupee, Sparkles } from "lucide-react";
import {
  FLOOR_SYSTEMS,
  QUOTE_INCLUDES_CHECKLIST,
  type PageLang,
  type SpaceTile,
} from "@/data/locations";

export function SpaceSystemSelector({
  lang,
  cityName,
  spaceTiles,
}: {
  lang: PageLang;
  cityName: string;
  spaceTiles: SpaceTile[];
}) {
  const [selectedSpace, setSelectedSpace] = useState<SpaceTile["id"] | "all">("all");

  const filteredSystems =
    selectedSpace === "all"
      ? FLOOR_SYSTEMS
      : FLOOR_SYSTEMS.filter((sys) => sys.bestForSpaces.includes(selectedSpace));

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="heading-systems-pricing">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c75b12]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "সঠিক সিস্টেম ও স্বচ্ছ মূল্য" : "Pick Your Floor & Honest Price Band"}</span>
          </div>
          <h2
            id="heading-systems-pricing"
            className="mt-2 font-display text-3xl italic font-semibold leading-tight text-[#14110f] sm:text-4xl"
          >
            {lang === "bn"
              ? `${cityName}-এর জন্য ৩–৬ মিমি এপক্সি সিস্টেম ও খরচ (₹ / sq ft)`
              : `3mm–6mm Epoxy Systems & Real Price Ranges in ${cityName}`}
          </h2>
        </div>

        {/* Space Filter Tabs */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter epoxy systems by space">
          <button
            type="button"
            onClick={() => setSelectedSpace("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedSpace === "all"
                ? "bg-[#14110f] text-white"
                : "border border-[#d8c4b4] bg-[#fffaf4] text-[#46362b] hover:border-[#e06a12]"
            }`}
          >
            {lang === "bn" ? "সব সিস্টেম" : "All Spaces"}
          </button>
          {spaceTiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => setSelectedSpace(tile.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedSpace === tile.id
                  ? "bg-[#e06a12] text-white"
                  : "border border-[#d8c4b4] bg-[#fffaf4] text-[#46362b] hover:border-[#e06a12]"
              }`}
            >
              {tile.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* System Cards Grid */}
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredSystems.map((sys) => (
          <motion.article
            key={sys.id}
            layout
            className="flex flex-col justify-between rounded-2xl border border-[#e3d3c5] bg-[#fffaf4] p-5 shadow-xs transition hover:border-[#e06a12]/60"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#14110f] px-3 py-1 font-mono text-[11px] font-semibold text-[#ffb077]">
                  {sys.thickness}
                </span>
                <span className="inline-flex items-center gap-0.5 font-mono text-sm font-bold text-[#b84a05]">
                  <IndianRupee className="h-3.5 w-3.5" />
                  {sys.pricePerSqFt.replace("₹", "")} / sq ft
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl italic font-semibold text-[#14110f]">
                {sys.name[lang]}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#3e332c]">{sys.summary[lang]}</p>
              <div className="mt-3 rounded-xl border border-[#ebd9ca] bg-[#fdf3e7] p-3 text-xs leading-5 text-[#5f4e42]">
                {sys.plainGlossary[lang]}
              </div>
            </div>

            <div className="mt-4 border-t border-[#ebd9ca] pt-3 text-xs">
              <div className="font-semibold text-[#14110f]">
                {lang === "bn" ? "উপযুক্ত স্থান:" : "Best suited for:"}{" "}
                <span className="font-normal text-[#5f4e42]">{sys.localExample[lang]}</span>
              </div>
              <div className="mt-1 font-medium text-[#b84a05]">{sys.warranty}</div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* What's Inside the Quote Box */}
      <div className="mt-8 grid gap-6 rounded-3xl border border-[#e3d3c5] bg-[#f8efe5] p-6 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <h3 className="font-display text-2xl italic font-semibold text-[#14110f]">
            {lang === "bn"
              ? "Bengal Epoxy-র কোটেশনে কী কী অন্তর্ভুক্ত থাকে?"
              : `What is included in your ${cityName} quote?`}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#5f4e42]">
            {lang === "bn"
              ? "বাজারে অনেকেই প্রাইমার বা ডায়মন্ড গ্রাইন্ডিং বাদ দিয়ে কম রেট দেখায়। আমাদের কোটেশনে কাজের শুরু থেকে ওয়ারেন্টি পর্যন্ত প্রতিটি ধাপ অন্তর্ভুক্ত থাকে।"
              : "Low public quotes often omit mechanical diamond grinding, crack putty, or anti-damp priming. Every Bengal Epoxy quote specifies exact millimeter thickness and full slab preparation."}
          </p>
        </div>
        <ul className="grid gap-2.5 text-sm text-[#2b241f]">
          {QUOTE_INCLUDES_CHECKLIST[lang].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e06a12]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
