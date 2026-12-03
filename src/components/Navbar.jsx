"use client";

import { useState, useEffect, useRef } from "react";
import { NAV_LINKS } from "@/data/portfolioData";
import { ArrowUpRight } from "./Icons";

const HEADER_LINKS = NAV_LINKS.filter((item) => item.id !== "home");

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
    <header className="sticky top-0 z-50 w-full bg-bone/95 text-ink backdrop-blur-md border-b border-ink/12">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:bg-cobalt focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:outline-2 focus:outline-ink focus:outline-offset-2"
      >
        Skip to main content
      </a>

      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="h-[68px] md:h-[72px] flex items-center justify-between gap-6">
          <a
            href="#home"
            onClick={() => {
              setActiveNav("home");
              setMenuOpen(false);
            }}
            className="inline-flex items-center min-h-[44px] font-sans font-semibold text-base tracking-[-0.02em] text-ink hover:text-cobalt transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-4"
          >
            Abhinavkumar Mishra
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-8 md:gap-10"
          >
            {HEADER_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveNav(link.id)}
                  className={`relative inline-flex items-center min-h-[44px] py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                    isActive
                      ? "text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-1 h-[2px] bg-cobalt transition-opacity duration-150 ${
                      isActive ? "opacity-100" : "opacity-0"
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
            aria-controls="mobile-nav-drawer"
            className="sm:hidden inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium border border-ink/25 text-ink hover:border-ink/50 transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 cursor-pointer"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          id="mobile-nav-drawer"
          inert={menuOpen ? undefined : true}
          className={`sm:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Mobile navigation"
              className="py-4 border-t border-ink/12 flex flex-col gap-1"
            >
              {HEADER_LINKS.map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveNav(link.id);
                      setMenuOpen(false);
                    }}
                    className={`flex items-center justify-between min-h-[44px] py-2.5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                      isActive ? "text-cobalt" : "text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}