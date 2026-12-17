"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolioData";

export default function Navbar() {
  const [surface, setSurface] = useState<"light" | "dark">("light");
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      const probeY = 44;
      const themedBands = document.querySelectorAll<HTMLElement>("[data-theme]");
      for (const band of themedBands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const nextTheme = band.dataset.theme === "dark" ? "dark" : "light";
          setSurface(nextTheme);
          break;
        }
      }

      const sectionProbeY = window.innerHeight * 0.34;
      for (const link of NAV_LINKS) {
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= sectionProbeY && rect.bottom > sectionProbeY) {
          setActiveId(id);
          break;
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateNavState);
    };

    updateNavState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isDark = surface === "dark";

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
      {/* Subtle tonal reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className={`h-[2px] w-full origin-left transition-colors duration-300 ${
          isDark ? "bg-[#E7E5E4]" : "bg-[#1C1917]"
        }`}
      />

      {/* MOBILE: Unified Surface-Adaptive Frosted Glass Pill Bar */}
      <div className="md:hidden px-4 pt-3">
        <div
          className={`pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 backdrop-blur-xl transition-all duration-300 ${
            isDark
              ? "border-white/12 bg-[#1A1A1D]/88 text-[#F5F4F2] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.75)]"
              : "border-[#E5E2DC] bg-white/90 text-[#1C1917] shadow-[0_12px_30px_-18px_rgba(28,25,23,0.14)]"
          }`}
        >
          <a href="#hero" className="flex items-center gap-2.5 min-w-0">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-display text-xs font-bold tracking-wider ${
                isDark
                  ? "border-white/15 bg-[#242428] text-[#F5F4F2]"
                  : "border-[#E5E2DC] bg-[#ECEAE5] text-[#1C1917]"
              }`}
            >
              {PROFILE.monogram}
            </span>
            <div className="leading-none truncate">
              <span className="block font-display text-sm font-bold uppercase tracking-[0.05em] truncate">
                {PROFILE.brand}
              </span>
              <span
                className={`mt-0.5 block font-mono text-[8.5px] uppercase tracking-[0.14em] ${
                  isDark ? "text-[#A1A1AA]" : "text-[#71717A]"
                }`}
              >
                {PROFILE.subtitle}
              </span>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`shrink-0 rounded-lg border p-2 transition-colors ${
              isDark
                ? "border-white/14 bg-white/[0.04] text-[#FAFAFA]"
                : "border-[#111113]/14 bg-[#F8F8F7] text-[#111113]"
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* DESKTOP: Full-Width Edge-to-Edge 3-Zone Floating Header */}
      <nav
        aria-label="Primary"
        className="hidden md:flex w-full items-center justify-between gap-4 px-6 lg:px-10 pt-4 pb-3"
      >
        {/* Left: Clean Human Name Wordmark */}
        <a
          href="#hero"
          className={`pointer-events-auto group flex items-center gap-3 transition-colors duration-300 ${
            isDark ? "text-[#FAFAFA]" : "text-[#111113]"
          }`}
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg border font-display text-sm font-bold tracking-wider transition-colors duration-300 ${
              isDark
                ? "border-white/15 bg-[#1F1F23]/90 text-[#F5F4F2] group-hover:border-white/40"
                : "border-[#DFDCD5] bg-[#ECEAE5] text-[#1C1917] group-hover:border-[#1C1917]"
            }`}
          >
            {PROFILE.monogram}
          </span>
          <div className="leading-none">
            <span className="block font-display text-base font-bold uppercase tracking-[0.05em]">
              {PROFILE.brand}
            </span>
            <span
              className={`mt-0.5 block font-mono text-[9px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                isDark ? "text-[#A1A1AA]" : "text-[#71717A]"
              }`}
            >
              {PROFILE.subtitle}
            </span>
          </div>
        </a>

        {/* Center: Floating Surface-Adaptive Frosted Glass Pill */}
        <ul
          className={`pointer-events-auto flex items-center gap-1 rounded-full border px-1.5 py-1.5 backdrop-blur-xl transition-all duration-300 ${
            isDark
              ? "border-white/12 bg-[#1B1B1F]/85 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.75)]"
              : "border-[#E5E2DC] bg-white/88 shadow-[0_10px_30px_-18px_rgba(28,25,23,0.14)]"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("#", "");
            const active = activeId === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`block rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-200 ${
                    active
                      ? isDark
                        ? "bg-[#F5F4F2] text-[#141416] font-semibold"
                        : "bg-[#1C1917] text-[#FAFAF9] font-semibold"
                      : isDark
                      ? "text-[#D6D3D1] hover:text-white"
                      : "text-[#57534E] hover:text-[#1C1917]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Sleek Adaptive Charcoal / Pearl Resume CTA */}
        <div className="pointer-events-auto flex items-center">
          <a
            href={PROFILE.cvPath}
            download="Janupa-Gunarathna-CV.pdf"
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
              isDark
                ? "bg-[#F5F4F2] text-[#141416] hover:bg-white"
                : "bg-[#1C1917] text-[#FAFAF9] hover:bg-[#292524]"
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className={`pointer-events-auto md:hidden mx-4 mt-2 rounded-2xl border p-3.5 backdrop-blur-xl shadow-2xl ${
              isDark
                ? "border-white/12 bg-[#1A1A1D]/96 text-[#F5F4F2]"
                : "border-[#E5E2DC] bg-white/98 text-[#1C1917]"
            }`}
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace("#", "");
                const active = activeId === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? isDark
                            ? "bg-[#F5F4F2] text-[#141416] font-semibold"
                            : "bg-[#1C1917] text-[#FAFAF9] font-semibold"
                          : isDark
                          ? "text-[#D6D3D1] hover:bg-white/10"
                          : "text-[#57534E] hover:bg-[#ECEAE5] hover:text-[#1C1917]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={PROFILE.cvPath}
              download="Janupa-Gunarathna-CV.pdf"
              onClick={() => setMobileOpen(false)}
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] ${
                isDark
                  ? "bg-[#F5F4F2] text-[#141416]"
                  : "bg-[#1C1917] text-[#FAFAF9]"
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV (PDF)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
