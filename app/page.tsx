"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  const handleDemoPlaceholder = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenKnnDemo={handleDemoPlaceholder} />

        {/* Placeholder anchor for upcoming dark editorial sections */}
        <section
          id="about"
          data-theme="dark"
          className="min-h-[60vh] w-full bg-[#141416] editorial-glow-dark text-[#F5F4F2] editorial-grid-dark flex items-center justify-center px-6 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
            About &amp; Interactive Terminal Section — Coming Next
          </p>
        </section>
      </main>
    </div>
  );
}
