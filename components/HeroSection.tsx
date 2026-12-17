"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Play, Download } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

interface HeroSectionProps {
  onOpenKnnDemo: () => void;
}

export default function HeroSection({ onOpenKnnDemo }: HeroSectionProps) {
  const inProgressProjects = PROJECTS.filter(
    (project) => project.status === "In Progress"
  );
  const activeProjects =
    inProgressProjects.length > 0 ? inProgressProjects : [PROJECTS[0]];
  const hasMultipleActive = activeProjects.length > 1;
  const projectCountLabel = `${String(PROJECTS.length).padStart(2, "0")} Selected Projects`;

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!hasMultipleActive || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % activeProjects.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [hasMultipleActive, isPaused, activeProjects.length]);

  const safeIndex = activeIdx % activeProjects.length;
  const currentProject = activeProjects[safeIndex];
  const isInProgress = currentProject.status === "In Progress";

  return (
    <section
      id="hero"
      data-theme="light"
      className="relative w-full min-h-[100svh] bg-[#F5F4F2] text-[#1C1917] editorial-grid-light flex flex-col justify-between overflow-hidden"
    >
      {/* Soft architectural studio daylight warmth (calm stone & mist — zero loud color) */}
      <div
        className="pointer-events-none absolute inset-0 editorial-glow-light"
        aria-hidden="true"
      />
      {/* Tactile fine cotton-paper grain */}
      <div className="pointer-events-none absolute inset-0 paper-grain" aria-hidden="true" />

      <div className="relative z-10 flex w-full flex-1 flex-col justify-between px-5 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-10 sm:pb-6">
        {/* Top Full-Width Masthead Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-5 sm:pb-4"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#44403C]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#15803D]" />
            <span>{PROFILE.internshipStatus}</span>
          </div>

          <div className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
            SLIIT · Year 2, Semester 2
          </div>
        </motion.div>

        {/* Main Full-Screen Edge-to-Edge Editorial Spread */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-8 sm:py-8">
          {/* LEFT 7 COLUMNS — Sculptural Full-Scale Display Name & Intro */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#57534E] leading-relaxed mb-3.5 sm:mb-3"
            >
              <span className="sm:hidden">
                BSc (Hons) IT · Artificial Intelligence · SLIIT
              </span>
              <span className="hidden sm:inline">
                BSc (Hons) in Information Technology Specializing in Artificial Intelligence
              </span>
            </motion.p>

            {/* Sculptural High-Contrast Full-Width Name Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="w-full font-display uppercase tracking-[-0.03em] leading-[0.88] text-[clamp(2.55rem,10.5vw,8.4rem)]"
            >
              <span className="block whitespace-nowrap font-extrabold text-[#1C1917]">
                {PROFILE.firstName}
              </span>
              <span className="block whitespace-nowrap font-medium tracking-[-0.015em] text-[#6B6660]">
                {PROFILE.lastName}
              </span>
            </motion.h1>

            {/* MOBILE-ONLY EDITORIAL PORTRAIT WITH GENEROUS BREATHING SPACE */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="lg:hidden mt-8 w-full"
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl border border-[#DFDCD5] bg-[#E7E5E0] shadow-[0_22px_45px_-28px_rgba(28,25,23,0.28)]">
                <Image
                  src={PROFILE.photoPath}
                  alt={PROFILE.fullName}
                  fill
                  preload
                  sizes="94vw"
                  className="object-cover object-[50%_22%]"
                />
                <div className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-[#141416]/70 backdrop-blur-md px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#F5F4F2]">
                  {PROFILE.location}
                </div>
              </div>
            </motion.div>

            {/* Crisp architectural rule (desktop) */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="hidden lg:block mt-6 h-px w-full origin-left bg-gradient-to-r from-[#1C1917]/40 via-[#D6D3CD] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 sm:mt-5 max-w-2xl text-[15px] sm:text-lg leading-[1.75] sm:leading-[1.65] text-[#44403C]"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Sleek Charcoal & Warm Stone CTA Cluster */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 sm:mt-7 w-full sm:w-auto grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3.5 sm:gap-3"
            >
              <a
                href="#projects"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl sm:rounded-lg bg-[#1C1917] px-6 py-4 sm:py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FAFAF9] shadow-[0_14px_30px_-14px_rgba(28,25,23,0.45)] hover:bg-[#292524] transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 text-[#A8A29E]" />
              </a>

              <div className="grid grid-cols-2 sm:flex items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenKnnDemo}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl sm:rounded-lg border border-[#1C1917]/25 bg-white/95 px-4 sm:px-6 py-4 sm:py-3.5 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#1C1917] hover:border-[#1C1917] hover:bg-[#ECEAE5] transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current shrink-0" />
                  <span>Live Sentiment Demo</span>
                </button>

                <a
                  href={PROFILE.cvPath}
                  download="Janupa-Gunarathna-CV.pdf"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl sm:rounded-lg border border-[#DCD8D0] bg-[#ECEAE5]/60 px-4 sm:px-5 py-4 sm:py-3.5 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#44403C] hover:border-[#1C1917] hover:bg-white hover:text-[#1C1917] transition-colors"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>Resume</span>
                </a>
              </div>
            </motion.div>

            {/* Full-Width Specs Ledger */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-10 sm:mt-9 grid w-full grid-cols-3 gap-3 sm:gap-4 border-t border-[#E5E2DC] pt-6 sm:pt-5"
            >
              <div>
                <span className="block font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#78716C]">
                  Portfolio
                </span>
                <span className="mt-1 block font-display text-sm sm:text-xl lg:text-2xl font-bold uppercase leading-tight text-[#1C1917]">
                  {projectCountLabel}
                </span>
              </div>
              <div className="border-l border-[#E5E2DC] pl-3 sm:pl-4">
                <span className="block font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#78716C]">
                  Core Stack
                </span>
                <span className="mt-1 block font-display text-sm sm:text-xl lg:text-2xl font-bold uppercase leading-tight text-[#1C1917]">
                  Python · Java · SQL
                </span>
              </div>
              <div className="border-l border-[#E5E2DC] pl-3 sm:pl-4">
                <span className="block font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#78716C]">
                  Interactive
                </span>
                <span className="mt-1 block font-display text-sm sm:text-xl lg:text-2xl font-bold uppercase leading-tight text-[#57534E]">
                  Live ML + CLI
                </span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT 5 COLUMNS (DESKTOP ONLY) — Expansive Portrait + Overlapping Velvet Charcoal Inset */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="hidden lg:flex lg:col-span-5 justify-end"
          >
            <div className="relative w-full max-w-[520px] pb-10 pr-4">
              {/* Main Tall Portrait Frame */}
              <div className="relative aspect-[4/4.85] w-full overflow-hidden rounded-2xl border border-[#DFDCD5] bg-[#E7E5E0] shadow-[0_28px_60px_-34px_rgba(28,25,23,0.34)]">
                <Image
                  src={PROFILE.photoPath}
                  alt={PROFILE.fullName}
                  fill
                  preload
                  sizes="520px"
                  className="object-cover object-center"
                />

                <div className="absolute top-4 left-4 rounded-full border border-white/25 bg-[#141416]/68 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F4F2]">
                  SLIIT · {PROFILE.location}
                </div>
              </div>

              {/* Overlapping Knockout-Border Active Build Inset Plaque (auto-cycles horizontally when 2+ projects are In Progress) */}
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="absolute bottom-0 right-0 w-[280px] rounded-xl border-[5px] border-[#F5F4F2] bg-[#161618] p-4 text-left text-[#F5F4F2] shadow-[0_20px_40px_-18px_rgba(20,20,22,0.52)] hover:bg-[#1E1E21] transition-colors"
              >
                <a
                  href={`#project-${currentProject.id}`}
                  className="group block overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#A8A29E]">
                      {isInProgress && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                      )}
                      <span>{isInProgress ? "Currently Building" : "Latest Project"}</span>
                    </span>
                    <ArrowDownRight className="h-3.5 w-3.5 shrink-0 text-[#E7E5E4] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </div>

                  <div className="mt-1.5 min-h-[62px] overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentProject.id}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="font-display text-lg font-bold uppercase tracking-[0.02em] leading-tight text-[#FAFAF9]">
                          {currentProject.title}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-[#A8A29E] truncate">
                          {currentProject.tech.slice(0, 3).join(" · ")} →
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </a>

                {hasMultipleActive && (
                  <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2">
                    <div className="flex items-center gap-1.5" role="tablist" aria-label="Active projects">
                      {activeProjects.map((project, idx) => {
                        const isSelected = idx === safeIndex;
                        return (
                          <button
                            key={project.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            aria-label={`Show ${project.title}`}
                            onClick={() => setActiveIdx(idx)}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              isSelected
                                ? "w-5 bg-[#F5F4F2]"
                                : "w-1.5 bg-white/25 hover:bg-white/55"
                            }`}
                          />
                        );
                      })}
                    </div>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-[#78716C]">
                      {String(safeIndex + 1).padStart(2, "0")} /{" "}
                      {String(activeProjects.length).padStart(2, "0")}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Edge-to-Edge Corner Anchors */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.42 }}
          className="mt-4 sm:mt-0 flex flex-wrap items-end justify-between gap-4 border-t border-[#E5E2DC] pt-5 sm:pt-4"
        >
          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em]">
            <span className="block text-[#78716C]">Based In</span>
            <span className="mt-0.5 block font-semibold text-[#1C1917]">
              {PROFILE.location}
            </span>
          </div>

          <a
            href="#about"
            className="hidden md:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#78716C] hover:text-[#1C1917] transition-colors"
          >
            <span>Scroll to Explore</span>
            <span className="h-px w-8 bg-[#1C1917]/60" />
          </a>

          <div className="flex items-center gap-3.5 sm:gap-4 font-mono text-[11px] uppercase tracking-[0.12em]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#1C1917] transition-colors"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <span className="text-[#D6D3CD]">/</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#1C1917] transition-colors"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
