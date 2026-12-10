import { useState } from "react";
import { motion } from "framer-motion";
import { CloudRain, CheckCircle2, Clock, Wrench } from "lucide-react";
import type { ClimateStressCard, ExecutionStepCity, PageLang } from "@/data/locations";

export function ClimateCureTimeline({
  lang,
  cityName,
  climateHeading,
  climateDirectAnswer,
  stressCards,
  executionHeading,
  executionDirectAnswer,
  siteLogisticsNote,
  durationSummary,
  steps,
}: {
  lang: PageLang;
  cityName: string;
  climateHeading: string;
  climateDirectAnswer: string;
  stressCards: ClimateStressCard[];
  executionHeading: string;
  executionDirectAnswer: string;
  siteLogisticsNote: string;
  durationSummary: string;
  steps: ExecutionStepCity[];
}) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = steps[activeStepIndex] ?? steps[0];

  return (
    <section className="border-y border-[#e3d3c5] bg-[#f8efe5] py-12 sm:py-16" aria-labelledby="heading-climate">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Pillar 3: City Climate & Problems */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c75b12]">
            <CloudRain className="h-3.5 w-3.5" />
            <span>
              {lang === "bn" ? `${cityName} আবহাওয়া ও মেঝের চ্যালেঞ্জ` : `${cityName} Climate & Substrate Stressors`}
            </span>
          </div>
          <h2
            id="heading-climate"
            className="mt-2 font-display text-3xl italic font-semibold leading-tight text-[#14110f] sm:text-4xl"
          >
            {climateHeading}
          </h2>
          <p className="mt-4 rounded-2xl border border-[#e3d3c5] bg-white p-5 text-[15px] leading-7 text-[#2b241f] shadow-xs">
            {climateDirectAnswer}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {stressCards.map((card) => (
            <article
              key={card.metric}
              className="flex flex-col justify-between rounded-2xl border border-[#e3d3c5] bg-[#fffaf4] p-5 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-[#e06a12]/50"
            >
              <div>
                <div className="inline-flex rounded-full bg-[#14110f] px-3 py-1 font-mono text-[11px] font-semibold text-[#ffb077]">
                  {card.metric}
                </div>
                <h3 className="mt-3 font-display text-xl italic font-semibold text-[#14110f]">
                  {card.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5f4e42]">{card.problem[lang]}</p>
              </div>
              <div className="mt-4 rounded-xl border border-[#e06a12]/25 bg-[#fff2e6] p-3 text-xs leading-5 font-medium text-[#7c2e04]">
                <span className="font-semibold uppercase tracking-wider text-[#b84a05]">
                  {lang === "bn" ? "সমাধান: " : "Fix: "}
                </span>
                {card.solution[lang]}
              </div>
            </article>
          ))}
        </div>

        {/* Pillar 4: How We Execute a Perfect Floor in That Climate */}
        <div className="mt-14 max-w-3xl" id="execution-protocol">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c75b12]">
            <Wrench className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "নিখুঁত কাজের ৭-ধাপ পদ্ধতি" : "7-Step Climate Cure Sequence"}</span>
          </div>
          <h2 className="mt-2 font-display text-3xl italic font-semibold leading-tight text-[#14110f] sm:text-4xl">
            {executionHeading}
          </h2>
          <p className="mt-4 rounded-2xl border border-[#e3d3c5] bg-white p-5 text-[15px] leading-7 text-[#2b241f] shadow-xs">
            {executionDirectAnswer}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-medium text-[#5f4e42]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4b4] bg-white px-3 py-1 text-[#14110f]">
              <Clock className="h-3.5 w-3.5 text-[#e06a12]" />
              {durationSummary}
            </span>
            <span>{siteLogisticsNote}</span>
          </div>
        </div>

        {/* Interactive Step Ribbon + Static Crawler-Readable Step Index */}
        <div className="mt-8 rounded-3xl border border-[#2c221b]/15 bg-[#0a0908] p-5 text-[#f7efe7] shadow-xl sm:p-7">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Execution steps">
            {steps.map((s, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={s.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`relative rounded-xl px-3 py-2 text-left text-xs transition ${
                    isActive ? "text-white" : "border border-white/10 bg-white/[0.03] text-white/70 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="be-climate-step-pill"
                      className="absolute inset-0 rounded-xl bg-[#e06a12]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 font-semibold">
                    <span className="font-mono opacity-80">{s.step}</span>
                    <span>{s.title[lang]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentStep.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="mt-6 grid gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff8b3d]">
                Step {currentStep.step} · {currentStep.technicalSpec}
              </div>
              <h3 className="mt-1 font-display text-2xl italic font-semibold text-white">
                {currentStep.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-7 text-white/80">{currentStep.localDetail[lang]}</p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/85">
              <CheckCircle2 className="h-4 w-4 text-[#ff8b3d]" />
              <span>{currentStep.technicalSpec}</span>
            </div>
          </motion.div>

          {/* All 7 steps remain visibly rendered below for scanning and AI/Googlebot extraction */}
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, idx) => (
              <li
                key={s.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`cursor-pointer rounded-xl border p-3.5 text-xs transition ${
                  idx === activeStepIndex
                    ? "border-[#e06a12]/70 bg-[#e06a12]/10 text-white"
                    : "border-white/10 bg-white/[0.02] text-white/75 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#ffb077]">
                  <span>STEP {s.step}</span>
                  <span className="text-white/50">{s.technicalSpec}</span>
                </div>
                <div className="mt-1.5 font-semibold text-white">{s.title[lang]}</div>
                <p className="mt-1 leading-5 text-white/70">{s.localDetail[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
