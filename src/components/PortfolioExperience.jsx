"use client";

import { useState } from "react";
import AboutSection from "./AboutSection";
import VenturesSection from "./VenturesSection";

export default function PortfolioExperience() {
  const [activeVenture, setActiveVenture] = useState("thalassic");

  const handleSelectVenture = (key) => {
    setActiveVenture(key);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document
      .getElementById("ventures")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    requestAnimationFrame(() => {
      document
        .getElementById(`venture-panel-heading-${key}`)
        ?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <AboutSection onSelectVenture={handleSelectVenture} />
      <VenturesSection
        activeVenture={activeVenture}
        setActiveVenture={setActiveVenture}
      />
    </>
  );
}
