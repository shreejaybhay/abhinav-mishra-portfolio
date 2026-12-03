import Image from "next/image";
import { ArrowUpRight } from "./Icons";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="w-full border-b border-ink/12"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="min-h-[calc(100svh-69px)] md:min-h-[calc(100svh-73px)] pt-8 sm:pt-10 lg:pt-12 pb-0 flex flex-col justify-between gap-8 sm:gap-10">
          {/* Main Split: Left Typography & Right Portrait share exact vertical center */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 min-w-0">
              <h1 className="font-sans font-semibold text-[clamp(2.25rem,3.9vw,4.1rem)] leading-[1.02] tracking-[-0.035em] text-ink lg:whitespace-nowrap text-balance">
                Abhinavkumar Mishra
              </h1>

              <p className="mt-4 sm:mt-5 font-serif text-[clamp(1.65rem,2.6vw,2.65rem)] leading-[1.15] tracking-[-0.015em] text-ink-muted max-w-[28ch] text-balance">
                Building durable businesses across maritime, fintech, and
                software.
              </p>

              <p className="mt-5 sm:mt-6 font-sans text-base sm:text-lg leading-[1.6] text-ink-muted max-w-[48ch] text-pretty">
                Founder of Hari Om Thalassic and CRESCENT TECHWORKS INNOVATIONS
                LLP in Mumbai—supporting over 70,000 Indian seafarers and
                delivering software engineered to last.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-between w-full sm:w-[224px] h-[48px] bg-cobalt hover:bg-cobalt-hover text-white px-6 text-sm font-medium active:scale-[0.96] transition-[background-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
                >
                  <span className="block [text-box:trim-both_cap_alphabetic]">
                    Get in touch
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                </a>

                <a
                  href="#ventures"
                  className="inline-flex items-center justify-center w-full sm:w-[224px] h-[48px] px-6 border border-ink/20 hover:border-ink/45 text-sm font-medium text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
                >
                  <span className="block [text-box:trim-both_cap_alphabetic]">
                    Explore ventures
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-[440px] lg:max-w-[500px] aspect-[4/4.3] max-h-[calc(72svh-73px)] bg-stone-card flex items-end justify-center pt-5 px-4 sm:px-6 overflow-hidden">
                <Image
                  src="/images/abhinav.png"
                  alt="Abhinav Mishra, Founder and Director"
                  width={512}
                  height={650}
                  preload
                  sizes="(max-width: 1024px) 92vw, 500px"
                  className="w-full h-full object-contain object-bottom block select-none"
                />
              </div>
            </div>
          </div>

          {/* Bottom Domain Strip */}
          <div className="py-6 sm:py-7 border-t border-ink/12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[1fr_auto_1fr] gap-5 sm:gap-6 lg:gap-8 items-center">
            <div className="flex items-center gap-3.5 lg:justify-self-start">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white ring-1 ring-ink/12 shrink-0">
                <Image
                  src="/images/hari-om-thalassic.png"
                  alt="Hari Om Thalassic logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-ink-muted leading-tight">
                  Maritime
                </p>
                <p className="mt-1 text-base font-medium text-ink leading-snug">
                  Hari Om Thalassic
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:justify-self-center">
              <div className="w-11 h-11 flex items-center justify-center shrink-0">
                <Image
                  src="/images/crescent-techworks.webp"
                  alt="Crescent Techworks Innovations LLP logo"
                  width={44}
                  height={44}
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-ink-muted leading-tight">
                  Software
                </p>
                <p className="mt-1 text-base font-medium text-ink leading-snug">
                  Crescent Techworks Innovations LLP
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:justify-self-end">
              <div className="w-11 h-11 flex items-center justify-center shrink-0">
                <Image
                  src="/images/hpay-logo.png"
                  alt="HPAY logo"
                  width={44}
                  height={44}
                  className="h-11 w-auto object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-ink-muted leading-tight">
                  Fintech
                </p>
                <p className="mt-1 text-base font-medium text-ink leading-snug tabular-nums">
                  HPAY (2023–2026)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}