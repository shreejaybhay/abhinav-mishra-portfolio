"use client";

import { useRef } from "react";
import { VENTURES } from "@/data/portfolioData";

export default function VenturesSection({ activeVenture, setActiveVenture }) {
  const ventureEntries = Object.entries(VENTURES);
  const currentVenture = VENTURES[activeVenture] || VENTURES.thalassic;
  const tabRefs = useRef([]);

  const handleTabKeyDown = (e, index) => {
    const lastIndex = ventureEntries.length - 1;
    let nextIndex = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const [nextKey] = ventureEntries[nextIndex];
      setActiveVenture(nextKey);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="ventures"
      aria-labelledby="ventures-heading"
      className="w-full bg-[#1E222B] text-[#F8F9FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Section Header */}
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#9BB2FF] mb-2.5">
            Ventures
          </p>
          <h2
            id="ventures-heading"
            className="font-sans font-semibold text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.15] tracking-[-0.025em] text-[#F8F9FA]"
          >
            Building across sectors.
          </h2>
        </div>

        {/* 3-Up Overview Selector */}
        <div
          role="tablist"
          aria-label="Ventures"
          className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {ventureEntries.map(([key, venture], index) => {
            const isSelected = activeVenture === key;
            const leadStat = venture.stats[0];
            return (
              <button
                key={key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`venture-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`venture-panel-${key}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveVenture(key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative text-left p-5 sm:p-6 flex flex-col justify-between gap-5 border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#9BB2FF] focus-visible:outline-offset-2 cursor-pointer ${
                  isSelected
                    ? "bg-[#2B313E] border-white/20"
                    : "bg-[#242934] border-white/10 hover:bg-[#2B313E]/80 hover:border-white/20"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] bg-[#9BB2FF] transition-opacity duration-150 ${
                    isSelected ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div>
                  <p
                    className={`text-[12.5px] font-medium transition-colors duration-150 ${
                      isSelected ? "text-[#9BB2FF]" : "text-[#AEB5C4]"
                    }`}
                  >
                    {venture.meta}
                  </p>
                  <h3 className="mt-1.5 font-sans font-semibold text-[17px] sm:text-[18px] leading-[1.3] tracking-[-0.015em] text-[#F8F9FA]">
                    {venture.name}
                  </h3>
                </div>

                {leadStat && (
                  <p className="pt-4 border-t border-white/10 flex items-baseline gap-2.5">
                    <span className="font-sans font-semibold text-[18px] leading-none tracking-[-0.02em] text-[#F8F9FA] tabular-nums">
                      {leadStat.value}
                    </span>
                    <span className="text-[13px] text-[#AEB5C4]">
                      {leadStat.label}
                    </span>
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Venture Detail Sheet */}
        <div
          key={activeVenture}
          id={`venture-panel-${activeVenture}`}
          role="tabpanel"
          aria-labelledby={`venture-tab-${activeVenture}`}
          tabIndex={0}
          className="mt-5 bg-[#2B313E] border border-white/15 p-6 sm:p-9 lg:p-11 outline-none focus-visible:outline-2 focus-visible:outline-[#9BB2FF] focus-visible:outline-offset-2 animate-[fadeOnly_150ms_ease-out]"
        >
          {/* Tier 1: Overview + Key Figures */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-start">
            <div className="lg:col-span-5 min-w-0">
              <p className="text-[12.5px] font-medium text-[#9BB2FF]">
                {currentVenture.meta}
              </p>
              <h3 className="mt-1.5 font-sans font-semibold text-[clamp(1.45rem,2.1vw,1.95rem)] leading-[1.2] tracking-[-0.02em] text-[#F8F9FA]">
                {currentVenture.name}
              </h3>
              <p className="mt-3.5 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#D0D5DF] max-w-[46ch] text-pretty">
                {currentVenture.overview}
              </p>
            </div>

            <ul
              className={`lg:col-span-6 lg:col-start-7 min-w-0 pt-7 border-t border-white/12 lg:border-t-0 lg:pt-1 grid gap-x-6 sm:gap-x-8 gap-y-6 ${
                currentVenture.stats.length === 4
                  ? "grid-cols-2 sm:grid-cols-4"
                  : "grid-cols-2 sm:grid-cols-3"
              }`}
            >
              {currentVenture.stats.map((stat) => (
                <li key={stat.label}>
                  <p className="font-sans font-semibold text-[22px] sm:text-[26px] leading-[1.15] tracking-[-0.02em] text-[#F8F9FA] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.4] text-[#AEB5C4]">
                    {stat.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Tier 2: Capabilities */}
          <div
            className={`mt-8 pt-7 border-t border-white/12 grid gap-x-12 gap-y-8 ${
              currentVenture.columns.length > 1
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1"
            }`}
          >
            {currentVenture.columns.map((col) => (
              <div key={col.heading} className="min-w-0">
                <h4 className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#AEB5C4] mb-3.5">
                  {col.heading}
                </h4>

                <ul
                  className={`grid gap-x-10 gap-y-2.5 ${
                    currentVenture.columns.length === 1
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {col.items.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#D0D5DF]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-px w-2.5 shrink-0 bg-[#9BB2FF]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}