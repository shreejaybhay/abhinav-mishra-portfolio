"use client";

import { ABOUT_METRICS, JOURNEY_ITEMS } from "@/data/portfolioData";
import { ArrowUpRight } from "./Icons";

export default function AboutSection({ onSelectVenture }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full pt-14 sm:pt-16 lg:pt-20 pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        {/* Bio Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-cobalt mb-3">
              About
            </p>
            <h2
              id="about-heading"
              className="font-syne font-bold text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance"
            >
              Maritime, fintech, and software—<wbr />built to last.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 space-y-10">
            <p className="text-[17px] sm:text-[19px] leading-[1.65] text-ink-muted text-pretty max-w-[56ch]">
              I&apos;m Abhinav Mishra—Founder of{" "}
              <span className="text-ink font-medium">
                Sapphire Infotech Solutions
              </span>{" "}
              and{" "}
              <span className="text-ink font-medium">Hari Om Thalassic</span>,
              and Director of{" "}
              <span className="text-ink font-medium">HPAY</span>. I focus on AI,
              machine learning, and digital transformation to build practical,
              high-trust platforms across maritime and financial services.
            </p>

            {/* Key Highlights Strip */}
            <ul className="border-t border-ink/12 pt-7 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6">
              {ABOUT_METRICS.map((item) => (
                <li key={item.label}>
                  <p className="font-sans font-semibold text-[22px] sm:text-[25px] leading-[1.15] tracking-[-0.02em] text-ink tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.4] text-ink-muted">
                    {item.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <div className="pb-6 border-b border-ink/12 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-cobalt mb-2.5">
                Journey
              </p>
              <h3
                id="journey-heading"
                className="font-sans font-semibold text-[clamp(1.4rem,2vw,1.85rem)] leading-[1.15] tracking-[-0.025em] text-ink tabular-nums"
              >
                2018 to Present
              </h3>
            </div>
          </div>

          <ol className="divide-y divide-ink/12">
            {JOURNEY_ITEMS.map((item) => (
              <li
                key={item.title}
                className="py-5 sm:py-6 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-y-2.5 md:gap-x-8 lg:gap-x-10 items-baseline"
              >
                <div className="md:col-span-4 min-w-0">
                  <h4 className="font-sans font-semibold text-[16.5px] leading-[1.35] tracking-[-0.015em] text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-[13.5px] leading-[1.45] text-ink-muted">
                    {item.role}
                  </p>
                </div>

                <p className="md:col-span-5 min-w-0 text-[14.5px] leading-[1.6] text-ink-muted text-pretty max-w-[48ch]">
                  {item.summary}
                </p>

                <div className="md:col-span-3 min-w-0 flex items-baseline justify-between md:flex-col md:items-end md:justify-start gap-1.5">
                  <p className="font-sans text-[13.5px] leading-[1.4] text-ink-muted tabular-nums whitespace-nowrap">
                    {item.period}
                  </p>

                  {item.ventureKey && (
                    <button
                      type="button"
                      aria-label={`View ${item.title}`}
                      onClick={() => onSelectVenture(item.ventureKey)}
                      className="group/btn shrink-0 inline-flex items-center gap-1 py-2 -my-2 px-1.5 -mx-1.5 min-h-[40px] text-[13px] font-medium text-cobalt hover:text-cobalt-hover transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
                    >
                      <span>View</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:transform-none" />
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