import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortfolioExperience from "@/components/PortfolioExperience";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-bone text-ink">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <PortfolioExperience />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}