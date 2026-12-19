"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolioData";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      data-theme="light"
      className="relative w-full bg-[#F5F4F2] text-[#1C1917]"
    >
      <div className="w-full px-5 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-28">
        {/* Asymmetric Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-end pb-9 sm:pb-12"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#78716C]">
              02 / Technical Skills
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[#1C1917]">
              Technical Skills,
              <br />
              Built Through Practice
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end">
            <p className="max-w-xl text-[15px] sm:text-base leading-relaxed text-[#57534E]">
              My technical skills have developed through university coursework, academic group
              projects, and personal development. The following technologies reflect tools and
              concepts I have worked with in practice.
            </p>
          </div>
        </motion.div>

        {/* Full-Width Borderless Swiss Hairline-Ruled Editorial Index */}
        <div className="border-t border-[#1C1917]/20 divide-y divide-[#E5E2DC]">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.article
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: groupIdx * 0.04 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-8 sm:py-10 items-start"
            >
              {/* LEFT 4 COLS: Index + Category Title + Description */}
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#78716C]">
                    {group.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.01em] text-[#1C1917]">
                    {group.category}
                  </h3>
                </div>
                <p className="mt-2.5 sm:pl-7 text-sm leading-relaxed text-[#57534E]">
                  {group.description}
                </p>
              </div>

              {/* MIDDLE 5 COLS: Core Skills & Tools Used */}
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78716C] mb-2">
                    Core Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.coreSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-[#1C1917] px-3 py-1.5 font-mono text-[11.5px] text-[#FAFAF9]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#78716C] mb-2">
                    Tools Used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[#DFDCD5] bg-[#ECEAE5]/75 px-3 py-1.5 font-mono text-[11.5px] text-[#292524]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT 3 COLS: Practical Proof */}
              <div className="lg:col-span-3 lg:text-right pt-2 lg:pt-0 border-t border-[#E5E2DC] lg:border-t-0">
                <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#78716C]">
                  Applied In
                </span>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#44403C]">
                  {group.appliedIn}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
