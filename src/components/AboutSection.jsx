"use client";

import { ABOUT_METRICS, JOURNEY_ITEMS } from "@/data/portfolioData";
import { ArrowDown } from "./Icons";

export default function AboutSection({ onSelectVenture }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Band 1: Founder Profile & Facts Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start">
          {/* Left Rail — matches Contact left rail geometry */}
          <div className="lg:col-span-4 min-w-0">
            <p className="text-sm font-medium text-cobalt">About</p>
            <h2
              id="about-heading"
              className="mt-2 font-sans font-semibold text-3xl sm:text-4xl leading-[1.12] tracking-[-0.025em] text-ink text-balance"
            >
              Experience &amp; focus.
            </h2>

            <dl className="mt-8 border-t border-ink/12 divide-y divide-ink/12">
              <div className="py-4">
                <dt className="text-sm text-ink-muted">Location</dt>
                <dd className="mt-0.5 text-base font-medium text-ink">
                  Mumbai, Maharashtra
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-ink-muted">Education</dt>
                <dd className="mt-0.5 text-base font-medium text-ink">
                  B.E. Computer Engineering
                  <span className="block text-sm font-normal text-ink-muted mt-0.5">
                    Mumbai University, 2023
                  </span>
                </dd>
              </div>
              <div className="pt-4">
                <dt className="text-sm text-ink-muted">Operating Since</dt>
                <dd className="mt-0.5 text-base font-medium text-ink tabular-nums">
                  2018 · Commercial, Maritime & Software
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Rail: Grounded Narrative & Operating Figures */}
          <div className="lg:col-span-7 lg:col-start-6 min-w-0">
            <div className="space-y-5 text-base sm:text-lg leading-[1.68] text-ink-muted max-w-[56ch] text-pretty">
              <p>
                Starting in commercial client operations in 2018, I built direct
                partnerships with merchant navy institutes and shipping
                agencies across Mumbai before founding{" "}
                <strong className="font-medium text-ink">
                  Hari Om Thalassic
                </strong>{" "}
                in 2022 on a family foundation at DMT Bombay.
              </p>
              <p>
                After earning a Computer Engineering degree from Mumbai
                University in 2023, I served as Director of rural fintech{" "}
                <strong className="font-medium text-ink">HPAY</strong>{" "}
                (2023–2026) and founded{" "}
                <strong className="font-medium text-ink">
                  CRESCENT TECHWORKS INNOVATIONS LLP
                </strong>{" "}
                alongside{" "}
                <strong className="font-medium text-ink">
                  Crescent Technovate Private Limited
                </strong>{" "}
                to ship resilient software platforms.
              </p>
            </div>

            <ul className="mt-10 pt-8 border-t border-ink/12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {ABOUT_METRICS.map((item) => (
                <li key={item.label}>
                  <p className="font-sans font-semibold text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] text-ink tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-sm leading-[1.45] text-ink-muted">
                    {item.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Band 2: Chronological Career Ledger */}
        <div
          id="journey"
          aria-labelledby="journey-heading"
          className="mt-20 sm:mt-24 pt-16 sm:pt-20 border-t border-ink/12 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-start"
        >
          <div className="lg:col-span-4 lg:sticky lg:top-24 min-w-0">
            <p className="text-sm font-medium text-cobalt">Journey</p>
            <h3
              id="journey-heading"
              className="mt-2 font-sans font-semibold text-2xl sm:text-3xl leading-[1.15] tracking-[-0.02em] text-ink tabular-nums"
            >
              2018–Present
            </h3>
            <p className="mt-3 text-base leading-[1.6] text-ink-muted max-w-[34ch] text-pretty">
              Founded companies, financial inclusion leadership, and early
              marine operations.
            </p>
          </div>

          <ol className="lg:col-span-7 lg:col-start-6 min-w-0 divide-y divide-ink/12 border-y border-ink/12">
            {JOURNEY_ITEMS.map((item) => (
              <li
                key={item.title}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-6"
              >
                <div className="min-w-0">
                  <h4 className="font-sans font-semibold text-lg leading-snug tracking-[-0.015em] text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-ink-muted">
                    {item.role}
                  </p>
                  <p className="mt-2 text-base leading-[1.6] text-ink-muted text-pretty max-w-[52ch]">
                    {item.summary}
                  </p>
                </div>

                <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2">
                  <p className="text-sm font-medium text-ink-muted tabular-nums whitespace-nowrap">
                    {item.period}
                  </p>

                  {item.ventureKey && (
                    <button
                      type="button"
                      aria-label={`View ${item.title} details in Ventures`}
                      onClick={() => onSelectVenture(item.ventureKey)}
                      className="group/btn shrink-0 inline-flex items-center gap-1.5 min-h-[44px] py-2 -my-1 px-2 -mx-2 text-sm font-medium text-cobalt hover:text-cobalt-hover transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                    >
                      <span>View details</span>
                      <ArrowDown className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-y-0.5 motion-reduce:transform-none" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}