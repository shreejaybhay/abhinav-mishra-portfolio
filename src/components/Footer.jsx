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
    <footer className="w-full pb-10">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="pt-6 border-t border-ink/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-ink-subtle">
          <span>© 2026 Abhinav Mishra</span>
          <div className="flex items-center gap-6">
            <span>Mumbai, India{istTime ? ` · ${istTime}` : ""}</span>
            <a
              href="#home"
              className="text-ink hover:text-cobalt transition-colors"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}