"use client";

import { useState, useEffect, useRef } from "react";
import { NAV_LINKS } from "@/data/portfolioData";
import { ArrowUpRight } from "./Icons";

export default function Navbar() {
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((sec) => sec && observer.observe(sec));

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 80) {
        setActiveNav("home");
      } else if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveNav("contact");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-bone/92 text-ink backdrop-blur-md">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="h-[68px] md:h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-10 lg:gap-14">
            <a
              href="#home"
              onClick={() => {
                setActiveNav("home");
                setMenuOpen(false);
              }}
              className="font-syne font-bold text-[24px] tracking-[-0.04em] leading-none"
            >
              am.
            </a>
            <span className="hidden md:inline-block font-mono text-[10px] tracking-[0.14em] uppercase text-ink-muted">
              INDEPENDENT MIND. SHARED AMBITION.
            </span>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-8 md:gap-11"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveNav(link.id)}
                  className={`group relative py-1.5 text-[13.5px] font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[2px] h-[2px] bg-cobalt transition-transform duration-200 origin-left ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="sm:hidden inline-flex items-center justify-center min-h-[38px] px-3.5 text-xs font-medium border border-ink/25 text-ink transition-colors cursor-pointer"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          inert={!menuOpen}
          className={`sm:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="py-4 border-t border-current/15 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => {
                    setActiveNav(link.id);
                    setMenuOpen(false);
                  }}
                  className="flex items-center justify-between py-3 text-base font-medium"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Single subtle hairline */}
        <div className="h-px w-full bg-ink/20" />
      </div>
    </header>
  );
}