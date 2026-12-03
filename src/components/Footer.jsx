"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="w-full">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="py-6 sm:py-7 border-t border-ink/15 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm text-ink-muted">
          <span className="sm:justify-self-start">© 2026 Abhinav Mishra</span>
          <span className="tabular-nums sm:justify-self-center">
            Mumbai, India{istTime ? ` · ${istTime}` : ""}
          </span>
          <a
            href="#home"
            className="inline-flex items-center gap-1 min-h-[44px] -my-3 sm:justify-self-end text-ink hover:text-cobalt transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}