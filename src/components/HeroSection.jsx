import Image from "next/image";
import { ArrowUpRight } from "./Icons";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="w-full min-h-[calc(100svh-69px)] md:min-h-[calc(100svh-73px)] flex flex-col justify-between pt-6 md:pt-8 pb-6"
    >
      <div className="w-full max-w-[1600px] mx-auto flex-1 flex flex-col justify-between px-6 sm:px-10 lg:px-14 xl:px-20">
     

        {/* Main 12-Column Split */}
        <div className="flex-1 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typography */}
          <div
            className="lg:col-span-7 flex flex-col justify-center animate-enter"
            style={{ animationDelay: "60ms" }}
          >
            <h1 className="font-syne font-bold text-[clamp(3.35rem,6.8vw,7.4rem)] leading-[0.92] tracking-[-0.04em] text-ink">
              Abhinav
              <br />
              Mishra.
            </h1>

            <p className="font-serif italic text-[clamp(2.25rem,3.9vw,4.35rem)] leading-[1.05] tracking-[-0.01em] text-cobalt mt-5 sm:mt-7">
              Ideas into
              <br />
              real-world impact.
            </p>

            <p className="font-sans font-semibold text-[14.5px] sm:text-[15.5px] text-ink mt-8 sm:mt-10">
              Director &amp; Founder, Sapphire Infotech Solutions
            </p>

            <p className="font-sans text-[15.5px] sm:text-[17.5px] leading-[1.6] text-ink-muted max-w-[460px] mt-2.5 text-pretty">
              Connecting people, industries, and opportunities through
              technology-driven solutions.
            </p>

            <div className="mt-8 sm:mt-10">
              <a
                href="#contact"
                className="group inline-flex items-center justify-between w-full sm:w-[232px] bg-cobalt hover:bg-cobalt-hover text-white px-6 py-[17px] text-[13.5px] font-medium active:scale-[0.98] transition-[background-color,transform] duration-150"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Portrait */}
          <div
            className="lg:col-span-5 flex flex-col lg:items-end animate-enter"
            style={{ animationDelay: "120ms" }}
          >
            <div className="w-full max-w-[460px] lg:max-w-[560px]">
              <div className="group relative w-full aspect-[4/4.6] max-h-[500px] lg:max-h-[66svh] bg-stone-card overflow-hidden border-b-[5px] border-cobalt">
                <span className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                  AM — 01
                </span>

                <Image
                  src="/images/abhinav.png"
                  alt="Abhinav Mishra — Director and Founder"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-[center_12%] transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
                />
              </div>

              <p className="mt-3.5 font-mono text-[10px] tracking-[0.16em] uppercase text-ink-subtle">
                PEOPLE. INDUSTRY. POSSIBILITY.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="pt-4 border-t border-ink/20 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
          <span>01 / INTRODUCTION</span>
          <a
            href="#about"
            className="hover:text-cobalt transition-colors"
          >
            SCROLL TO EXPLORE ↓
          </a>
        </div>
      </div>
    </section>
  );
}