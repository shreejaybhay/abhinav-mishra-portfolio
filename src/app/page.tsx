"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import VenturesSection from "@/components/VenturesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [activeVenture, setActiveVenture] = useState("thalassic");

  const handleSelectVenture = (key: string) => {
    setActiveVenture(key);
    document.getElementById("ventures")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-bone text-ink">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection onSelectVenture={handleSelectVenture} />
        <VenturesSection
          activeVenture={activeVenture}
          setActiveVenture={setActiveVenture}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}