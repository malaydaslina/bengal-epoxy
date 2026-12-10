import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { TRADITIONAL_COMPARISON_ROWS, type PageLang } from "@/data/locations";

interface GaugeOption {
  id: "paint" | "tiles" | "cement" | "epoxy3" | "epoxy5" | "epoxy6";
  label: { en: string; bn: string };
  thicknessMm: number;
  widthPct: number;
  status: "risk" | "legacy" | "certified";
  headline: { en: string; bn: string };
  summary: { en: string; bn: string };
  verdictPoints: { en: string[]; bn: string[] };
}

const GAUGE_OPTIONS: GaugeOption[] = [
  {
    id: "paint",
    label: { en: "0.7mm Cheap Coat", bn: "০.৭ মিমি সস্তা রং" },
    thicknessMm: 0.7,
    widthPct: 14,
    status: "risk",
    headline: {
      en: "Thin surface paint (0.3–0.7 mm) — why ₹36/sq ft quotes fail",
      bn: "পাতলা ০.৭ মিমি কোট — কেন ₹৩৬/sq ft কোটেশন দ্রুত নষ্ট হয়",
    },
    summary: {
      en: "Rolled like wall paint without diamond grinding or moisture testing. Blisters under monsoon vapor and peels under hot tires or chair legs.",
      bn: "ডায়মন্ড গ্রাইন্ডিং ও আর্দ্রতা পরীক্ষা ছাড়াই রঙের মতো লাগানো হয়। বর্ষার বাষ্প ও আসবাবের ঘর্ষণে কয়েক মাসেই উঠে যায়।",
    },
    verdictPoints: {
      en: ["No moisture-barrier primer", "Cannot bridge tile joints", "Peels in humid monsoon air"],
      bn: ["অ্যান্টি-ড্যাম্প প্রাইমার থাকে না", "টাইলসের জোড় ঢাকতে পারে না", "বর্ষার ভ্যাপসা গরমে ফোসকা পড়ে"],
    },
  },
  {
    id: "tiles",
    label: { en: "Vitrified / Ceramic Tiles", bn: "টাইলস ও মার্বেল" },
    thicknessMm: 8.0,
    widthPct: 48,
    status: "legacy",
    headline: {
      en: "Rigid tiles with open cement grout lines",
      bn: "ফাঁকা গ্রাউট লাইন যুক্ত টাইলস মেঝে",
    },
    summary: {
      en: "Every tile grid leaves absorbent mortar lines that trap monsoon damp, black mold, and red soil—and replacement creates noisy demolition debris.",
      bn: "টাইলসের জোড়গুলোতে জল, লাল মাটি ও কালো ফাঙ্গাস জমে, আর বদলাতে গেলে গোটা ঘর ভেঙে প্রচুর ধুলো হয়।",
    },
    verdictPoints: {
      en: "Grout lines stain & harbor bacteria",
      bn: "জোড়ে ময়লা ও জীবাণু জমে",
    } as never,
  },
  {
    id: "cement",
    label: { en: "Bare Cement / IPS", bn: "সাধারণ সিমেন্ট মেঝে" },
    thicknessMm: 20,
    widthPct: 56,
    status: "legacy",
    headline: {
      en: "Porous concrete slab — dusts, cracks & absorbs stains",
      bn: "ছিদ্রযুক্ত সিমেন্ট — ধুলো ওঠে ও দাগ বসে",
    },
    summary: {
      en: "Unsealed cement drinks oil, laterite mud, and groundwater vapor, creating continuous fine dust in homes, shops, and workshops.",
      bn: "সিমেন্টের ছিদ্র তেল, লাল মাটি ও ড্যাম্প শুষে নেয়—ফলে ঘর বা কারখানায় সবসময় ধুলো উড়তে থাকে।",
    },
    verdictPoints: {
      en: ["Continuous surface dusting", "Permanent oil & mud stains", "Shrinkage cracks in summer heat"],
      bn: ["ক্রমাগত ধুলো উঠতে থাকে", "তেল বা লাল মাটির স্থায়ী দাগ", "গ্রীষ্মের তাপে চুলের মতো ফাটল"],
    },
  },
  {
    id: "epoxy3",
    label: { en: "Bengal Epoxy 3.0mm", bn: "Bengal Epoxy ৩.০ মিমি" },
    thicknessMm: 3.0,
    widthPct: 72,
    status: "certified",
    headline: {
      en: "3.0mm Seamless Residential & Clinic System (₹75–₹170/sq ft)",
      bn: "৩.০ মিমি জোড়হীন বাড়ি ও ক্লিনিক সিস্টেম (₹৭৫–₹১৭০/sq ft)",
    },
    summary: {
      en: "Diamond-ground CSP-2 prep + 100% solids anti-damp primer + self-levelling monocolor or Sandtone anti-slip pour + UV Polyurethane shield.",
      bn: "ডায়মন্ড গ্রাইন্ডিং + অ্যান্টি-ড্যাম্প প্রাইমার + সেল্ফ-লেভেলিং মনোকলার বা স্যান্ডটোন অ্যান্টি-স্লিপ + ইউভি পিইউ শিল্ড।",
    },
    verdictPoints: {
      en: ["Zero grout joints", "Blocks slab moisture (<4% RH check)", "1–5 Year Written Guarantee"],
      bn: ["একটুকুও জোড় বা ফাঁক নেই", "<৪% RH পরীক্ষা ও ড্যাম্প প্রুফ", "১–৫ বছরের লিখিত ওয়ারেন্টি"],
    },
  },
  {
    id: "epoxy5",
    label: { en: "Bengal Epoxy 5.0mm", bn: "Bengal Epoxy ৫.০ মিমি" },
    thicknessMm: 5.0,
    widthPct: 88,
    status: "certified",
    headline: {
      en: "5.0mm Metallic Flow & 3D Designer Build (₹145–₹360/sq ft)",
      bn: "৫.০ মিমি মেটালিক ও থ্রি-ডি সিস্টেম (₹১৪৫–₹৩৬০/sq ft)",
    },
    summary: {
      en: "Deep-build resin layers engineered for optical clarity, luxury living rooms, showrooms, and higher impact resistance over old tiles or concrete.",
      bn: "লিভিং রুম, শোরুম ও ক্যাফের জন্য গভীর স্বচ্ছতা এবং বাড়তি আঘাত-সহনশীল ৫ মিমি পুরু রেজিন স্তর।",
    },
    verdictPoints: {
      en: ["Over-tile installation without demolition", "Mirror-smooth optical depth", "Aliphatic UV non-yellowing coat"],
      bn: ["পুরনো টাইলস না ভেঙেই ঢালাই", "কাঁচের মতো গভীর ঔজ্জ্বল্য", "রোদে হলুদ না হওয়ার ইউভি শিল্ড"],
    },
  },
  {
    id: "epoxy6",
    label: { en: "Bengal Epoxy 6.0mm", bn: "Bengal Epoxy ৬.০ মিমি" },
    thicknessMm: 6.0,
    widthPct: 100,
    status: "certified",
    headline: {
      en: "6.0mm Heavy Industrial & ESD Screed (₹95–₹155/sq ft)",
      bn: "৬.০ মিমি হেভি ইন্ডাস্ট্রিয়াল ও ইএসডি (₹৯৫–₹১৫৫/sq ft)",
    },
    summary: {
      en: "High-compressive screed for forklifts, chemical spills, and static-sensitive labs across Kharagpur, Salboni, Bishnupur & Kolkata bays.",
      bn: "ফর্কলিফট, কেমিক্যাল ও ইএসডি ল্যাবের জন্য তৈরি উচ্চ-শক্তির ইন্ডাস্ট্রিয়াল এপক্সি স্কিড।",
    },
    verdictPoints: {
      en: ["Pallet-jack & forklift rated", "Oil, solvent & mild acid resistant", "Optional copper-grid ESD grounding"],
      bn: ["ভারী ফর্কলিফট চলাচল উপযোগী", "তেল ও রাসায়নিক প্রতিরোধী", "কপার-গ্রিড ইএসডি গ্রাউন্ডিং সুবিধা"],
    },
  },
];

// Normalize tiles verdictPoints cleanly
GAUGE_OPTIONS[1].verdictPoints = {
  en: ["Grout lines stain & harbor mold", "Wet glossy tiles pose slip risks", "Replacement requires noisy breaking"],
  bn: ["জোড়ে কালো ছোপ ও জীবাণু জমে", "ভেজা অবস্থায় পিছলে যাওয়ার ভয়", "বদলাতে গেলে মেঝে ভাঙতে হয়"],
};

export function MillimeterDepthLab({
  lang,
  heading,
  directAnswer,
  localPainPoint,
}: {
  lang: PageLang;
  heading: string;
  directAnswer: string;
  localPainPoint: string;
}) {
  const [selectedId, setSelectedId] = useState<GaugeOption["id"]>("epoxy3");
  const active = GAUGE_OPTIONS.find((item) => item.id === selectedId) ?? GAUGE_OPTIONS[3];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="heading-why-epoxy">
      {/* AEO Direct Answer Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c75b12]">
          <Layers className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "পুরুত্ব ও তুলনামূলক বিশ্লেষণ" : "Thickness & Material Comparison"}</span>
        </div>
        <h2
          id="heading-why-epoxy"
          className="mt-2 font-display text-3xl italic font-semibold leading-tight text-[#14110f] sm:text-4xl"
        >
          {heading}
        </h2>
        <p className="mt-4 rounded-2xl border border-[#e3d3c5] bg-[#fffaf4] p-5 text-[15px] leading-7 text-[#2b241f] shadow-xs">
          {directAnswer}
        </p>
        <p className="mt-3 text-sm leading-6 text-[#5f4e42]">{localPainPoint}</p>
      </div>

      {/* Fresh Horizontal Millimeter Gauge */}
      <div className="mt-8 rounded-3xl border border-[#2c221b]/15 bg-[#0a0908] p-5 text-[#f7efe7] shadow-xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff8b3d]">
              {lang === "bn" ? "মিলিমিটার প্রোফাইল ল্যাব" : "Calibrated Millimeter Depth Lab"}
            </div>
            <div className="mt-1 text-sm text-white/75">
              {lang === "bn"
                ? "টাইলস, সিমেন্ট ও ০.৭ মিমি সস্তা রঙের সাথে ৩–৬ মিমি Bengal Epoxy-র পার্থক্য দেখুন"
                : "Compare traditional slabs and 0.7mm thin paint against calibrated 3mm–6mm Bengal Epoxy"}
            </div>
          </div>
          <div className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-[#ffb077]">
            {active.thicknessMm} mm
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Floor comparison selector">
          {GAUGE_OPTIONS.map((opt) => {
            const isActive = opt.id === selectedId;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(opt.id)}
                className={`relative rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "bg-[#e06a12] text-white shadow-[0_8px_24px_-6px_rgba(224,106,18,0.7)]"
                    : "border border-white/15 bg-white/5 text-white/75 hover:border-white/30 hover:text-white"
                }`}
              >
                {opt.label[lang]}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-white/60">
              <span>{lang === "bn" ? "কার্যকর সুরক্ষা গভীরতা" : "Effective Resin Protection Gauge"}</span>
              <span>{active.status === "certified" ? "3.0 – 6.0 mm System" : "Unsealed / Thin Surface"}</span>
            </div>
            <div className="h-6 w-full overflow-hidden rounded-full border border-white/15 bg-white/5 p-1">
              <motion.div
                key={active.id}
                initial={{ width: "8%" }}
                animate={{ width: `${active.widthPct}%` }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-full ${
                  active.status === "certified"
                    ? "bg-gradient-to-r from-[#cc5406] via-[#e06a12] to-[#ff9b4e]"
                    : active.status === "risk"
                      ? "bg-gradient-to-r from-rose-700 to-rose-500"
                      : "bg-gradient-to-r from-stone-600 to-stone-400"
                }`}
              />
            </div>

            <h3 className="mt-5 font-display text-2xl italic font-semibold text-white">{active.headline[lang]}</h3>
            <p className="mt-2 text-sm leading-7 text-white/75">{active.summary[lang]}</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
              {active.status === "certified" ? (
                <ShieldCheck className="h-4 w-4 text-[#ff8b3d]" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-400" />
              )}
              <span>{lang === "bn" ? "বাস্তব ফলাফল" : "On-Site Reality"}</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {active.verdictPoints[lang].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  {active.status === "certified" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8b3d]" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  )}
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Structured HTML Table for AI / AEO Extraction */}
      <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e3d3c5] bg-[#fffaf4] shadow-xs">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-[#e3d3c5] bg-[#f7ecdf] text-xs font-semibold uppercase tracking-wider text-[#46362b]">
            <tr>
              <th className="px-4 py-3.5">{lang === "bn" ? "মানদণ্ড" : "Factor"}</th>
              <th className="px-4 py-3.5">{lang === "bn" ? "টাইলস / মার্বেল" : "Tiles / Marble"}</th>
              <th className="px-4 py-3.5">{lang === "bn" ? "সাধারণ সিমেন্ট" : "Plain Cement"}</th>
              <th className="px-4 py-3.5">{lang === "bn" ? "০.৭ মিমি সস্তা রং" : "0.7mm Thin Coat"}</th>
              <th className="px-4 py-3.5 text-[#b84a05]">Bengal Epoxy (3–6mm)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ebd9ca] text-[#2b241f]">
            {TRADITIONAL_COMPARISON_ROWS.map((row) => (
              <tr key={row.criterion.en} className="hover:bg-[#fdf3e7]">
                <th scope="row" className="px-4 py-3.5 font-semibold text-[#14110f]">
                  {row.criterion[lang]}
                </th>
                <td className="px-4 py-3.5 text-[#5f4e42]">{row.tiles[lang]}</td>
                <td className="px-4 py-3.5 text-[#5f4e42]">{row.cement[lang]}</td>
                <td className="px-4 py-3.5 text-[#5f4e42]">{row.cheapPaint[lang]}</td>
                <td className="px-4 py-3.5 font-semibold text-[#14110f]">{row.bengalEpoxy[lang]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
