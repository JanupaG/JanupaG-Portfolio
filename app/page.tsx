"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutTerminalSection from "@/components/AboutTerminalSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  const handleDemoPlaceholder = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenKnnDemo={handleDemoPlaceholder} />
        <AboutTerminalSection />
        <SkillsSection />
      </main>
    </div>
  );
}
