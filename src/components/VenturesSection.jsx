"use client";

import { useRef } from "react";
import Image from "next/image";
import { VENTURES } from "@/data/portfolioData";
import { ArrowDown, ArrowRight } from "./Icons";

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

  const handleInquireVenture = () => {
    window.dispatchEvent(
      new CustomEvent("portfolio:select-topic", {
        detail: currentVenture.topicValue || currentVenture.name,
      })
    );
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    requestAnimationFrame(() => {
      document.getElementById("name")?.focus({ preventScroll: true });
    });
  };

  return (
    <section
      id="ventures"
      aria-labelledby="ventures-heading"
      className="w-full bg-bone-soft border-y border-ink/12 text-ink py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
          {/* Left Rail: Section Title & Vertical Venture Selector */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 min-w-0">
            <p className="text-sm font-medium text-cobalt">Ventures</p>
            <h2
              id="ventures-heading"
              className="mt-2 font-sans font-semibold text-3xl sm:text-4xl leading-[1.12] tracking-[-0.025em] text-ink"
            >
              Building across sectors.
            </h2>
            <p className="mt-3.5 text-base leading-[1.6] text-ink-muted max-w-[34ch] text-pretty">
              Founded enterprises across maritime services, software engineering,
              and rural fintech.
            </p>

            <div
              role="tablist"
              aria-label="Ventures"
              aria-orientation="vertical"
              className="mt-8 border-y border-ink/12 divide-y divide-ink/12"
            >
              {ventureEntries.map(([key, venture], index) => {
                const isSelected = activeVenture === key;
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
                    aria-label={`${venture.name} — ${venture.meta}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveVenture(key)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`relative w-full text-left py-4 pl-4 pr-3 flex items-center justify-between gap-4 min-h-[76px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer ${
                      isSelected ? "bg-bone" : "hover:bg-bone/60"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 inset-y-2.5 w-[2px] bg-cobalt transition-opacity duration-150 ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <span className="flex items-center gap-3.5 min-w-0">
                      {venture.logo && (
                        <span
                          className={`w-10 h-10 flex items-center justify-center shrink-0 overflow-hidden ${
                            key === "thalassic"
                              ? "rounded-full bg-white ring-1 ring-ink/12"
                              : ""
                          }`}
                        >
                          <Image
                            src={venture.logo}
                            alt=""
                            aria-hidden="true"
                            width={40}
                            height={40}
                            className={
                              key === "thalassic"
                                ? "w-full h-full object-cover scale-[1.03]"
                                : key === "hpay"
                                  ? "h-10 w-auto object-contain"
                                  : "w-9 h-9 object-contain"
                            }
                          />
                        </span>
                      )}

                      <span className="min-w-0">
                        <span
                          className={`block font-sans font-semibold text-base sm:text-lg leading-snug tracking-[-0.015em] truncate transition-colors duration-150 ${
                            isSelected ? "text-ink" : "text-ink/85"
                          }`}
                        >
                          {venture.shortName}
                        </span>
                        <span
                          className={`mt-0.5 block text-sm leading-tight truncate transition-colors duration-150 ${
                            isSelected ? "text-cobalt" : "text-ink-muted"
                          }`}
                        >
                          {venture.meta}
                        </span>
                      </span>
                    </span>

                    <ArrowRight
                      className={`hidden lg:block w-4 h-4 shrink-0 transition-all duration-150 ${
                        isSelected
                          ? "text-cobalt opacity-100 translate-x-0"
                          : "text-ink-muted opacity-50 -translate-x-0.5"
                      }`}
                    />
                    <ArrowDown
                      className={`block lg:hidden w-4 h-4 shrink-0 transition-all duration-150 ${
                        isSelected
                          ? "text-cobalt opacity-100 translate-y-0"
                          : "text-ink-muted opacity-50 -translate-y-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Rail: Locked-Height Venture Dossier Stack (prevents height jump on tab change) */}
          <div className="lg:col-span-7 lg:col-start-6 min-w-0 grid grid-cols-1">
            {ventureEntries.map(([key, venture]) => {
              const isSelected = activeVenture === key;
              return (
                <div
                  key={key}
                  id={`venture-panel-${key}`}
                  role="tabpanel"
                  aria-labelledby={`venture-tab-${key}`}
                  aria-hidden={!isSelected}
                  inert={isSelected ? undefined : true}
                  className={`col-start-1 row-start-1 bg-bone border border-ink/12 p-6 sm:p-9 lg:p-11 flex-col transition-opacity duration-150 ${
                    isSelected
                      ? "flex opacity-100 pointer-events-auto relative z-10"
                      : "hidden lg:flex lg:opacity-0 lg:pointer-events-none lg:select-none"
                  }`}
                >
                  {/* Tier 1: Venture Identity */}
                  <div className="pb-6 border-b border-ink/12 flex items-center gap-4 sm:gap-5">
                    {venture.logo && (
                      <div
                        className={`w-14 h-14 flex items-center justify-center shrink-0 overflow-hidden ${
                          key === "thalassic"
                            ? "rounded-full bg-white ring-1 ring-ink/12"
                            : ""
                        }`}
                      >
                        <Image
                          src={venture.logo}
                          alt={venture.logoAlt || `${venture.name} logo`}
                          width={56}
                          height={56}
                          className={
                            key === "thalassic"
                              ? "w-full h-full object-cover scale-[1.03]"
                              : key === "hpay"
                                ? "h-14 w-auto object-contain"
                                : "w-12 h-12 object-contain"
                          }
                        />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-cobalt">
                        {venture.meta}
                      </p>
                      <h3
                        id={`venture-panel-heading-${key}`}
                        tabIndex={-1}
                        className="mt-1 font-sans font-semibold text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] text-ink outline-none"
                      >
                        {venture.name}
                      </h3>
                    </div>
                  </div>

                  {/* Tier 2: Editorial Overview */}
                  <p className="mt-6 text-base sm:text-lg leading-[1.68] text-ink-muted max-w-[58ch] text-pretty">
                    {venture.overview}
                  </p>

                  {/* Tier 3: Key Figures */}
                  <ul
                    className={`mt-7 pt-6 border-t border-ink/12 grid gap-x-6 sm:gap-x-8 gap-y-5 ${
                      venture.stats.length === 4
                        ? "grid-cols-2 sm:grid-cols-4"
                        : "grid-cols-2 sm:grid-cols-3"
                    }`}
                  >
                    {venture.stats.map((stat) => (
                      <li key={stat.label}>
                        <p className="font-sans font-semibold text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] text-ink tabular-nums">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-sm leading-[1.4] text-ink-muted">
                          {stat.label}
                        </p>
                      </li>
                    ))}
                  </ul>

                  {/* Tier 4: Capabilities */}
                  <div
                    className={`mt-7 pt-6 border-t border-ink/12 grid gap-x-10 gap-y-7 ${
                      venture.columns.length > 1
                        ? "grid-cols-1 md:grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {venture.columns.map((col) => (
                      <div key={col.heading} className="min-w-0">
                        <h4 className="text-sm font-medium text-ink-muted mb-3">
                          {col.heading}
                        </h4>

                        <ul
                          className={`grid gap-x-8 gap-y-2 ${
                            venture.columns.length === 1
                              ? "grid-cols-1 sm:grid-cols-2"
                              : "grid-cols-1"
                          }`}
                        >
                          {col.items.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-base leading-[1.6] text-ink-muted"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[12px] h-px w-2.5 shrink-0 bg-cobalt"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Tier 5: Contextual Contact Bridge pinned consistently to panel bottom */}
                  <div className="mt-auto pt-8">
                    <div className="pt-6 border-t border-ink/12 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-sm text-ink-muted">
                        {venture.statusLabel}
                      </p>

                      <button
                        type="button"
                        onClick={handleInquireVenture}
                        className="group inline-flex items-center gap-2 min-h-[44px] py-2 -my-1 px-2 -mx-2 text-sm font-medium text-cobalt hover:text-cobalt-hover transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                      >
                        <span>Inquire about {venture.shortName}</span>
                        <ArrowDown className="w-4 h-4 transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transform-none" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}