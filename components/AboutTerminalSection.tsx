"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Terminal as TerminalIcon,
  CornerDownLeft,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";
import { EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolioData";

interface TerminalEntry {
  id: number;
  command: string;
  lines: { text: string; tone?: "default" | "accent" | "light" | "emerald" | "muted" }[];
}

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "stack",
  "projects",
  "education",
  "contact",
  "ls",
  "clear",
] as const;

const QUICK_PILLS = ["whoami", "stack", "projects", "education", "contact", "help"] as const;

const CURRENTLY_LEARNING = [
  "Artificial Intelligence & Machine Learning",
  "Machine Learning Algorithms",
  "Python for AI & Data Science",
  "Data Preprocessing & Feature Engineering",
  "Backend Development with Spring Boot",
];

function buildCommandResponse(rawCmd: string): TerminalEntry["lines"] {
  const cmd = rawCmd.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return [
        { text: "Available commands:", tone: "light" },
        { text: "  whoami      Profile summary & current focus" },
        { text: "  stack       Languages, frameworks & tools" },
        { text: "  projects    All 5 selected projects" },
        { text: "  education   SLIIT & SITC academic track" },
        { text: "  contact     Email, GitHub & LinkedIn" },
        { text: "  clear       Clear terminal screen", tone: "muted" },
        { text: "Tips: ↑/↓ command history · Tab to autocomplete", tone: "muted" },
      ];

    case "whoami":
      return [
        { text: `name      : ${PROFILE.fullName}`, tone: "light" },
        {
          text: `degree    : BSc (Hons) in Information Technology Specializing in Artificial Intelligence`,
          tone: "accent",
        },
        { text: `campus    : SLIIT · Year 2, Semester 2` },
        { text: `status    : ${PROFILE.internshipStatus}`, tone: "emerald" },
      ];

    case "stack":
    case "skills":
      return SKILL_GROUPS.map((group) => ({
        text: `${group.category.padEnd(22)} -> ${[...group.coreSkills, ...group.toolsUsed].join(", ")}`,
        tone: "default" as const,
      }));

    case "projects":
      return [
        ...PROJECTS.map((p) => ({
          text: `${p.number}. ${p.title} [${p.status}] — ${p.tech.slice(0, 3).join(", ")}`,
          tone: p.status === "In Progress" ? ("accent" as const) : ("default" as const),
        })),
        { text: "Scroll to #projects to try the live Sentiment Classifier.", tone: "light" },
      ];

    case "education":
      return EDUCATION.map((ed) => ({
        text: `[${ed.period}] ${ed.degree} — ${ed.institution}`,
      }));

    case "contact":
      return [
        { text: `email    : ${PROFILE.email}`, tone: "light" },
        { text: `phone    : ${PROFILE.phone}` },
        { text: `github   : ${PROFILE.github}`, tone: "accent" },
        { text: `linkedin : ${PROFILE.linkedin}`, tone: "accent" },
      ];

    case "ls":
      return [
        {
          text: "about.md   projects/   imdb-knn-demo.ts   Janupa-Gunarathna-CV.pdf",
          tone: "accent",
        },
      ];

    default:
      return [
        {
          text: `zsh: command not found: ${rawCmd} (type 'help' to see available commands)`,
          tone: "accent",
        },
      ];
  }
}

const TONE_CLASS: Record<NonNullable<TerminalEntry["lines"][number]["tone"]>, string> = {
  default: "text-[#A8A29E]",
  accent: "text-[#E7E5E4]",
  light: "text-[#FAFAF9]",
  emerald: "text-[#6EE7B7]",
  muted: "text-[#78716C]",
};

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    command: "whoami",
    lines: buildCommandResponse("whoami"),
  },
];

export default function AboutTerminalSection() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);

  const nextIdRef = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      setHistoryCursor(-1);
      return;
    }

    const newEntry: TerminalEntry = {
      id: nextIdRef.current++,
      command: trimmed,
      lines: buildCommandResponse(trimmed),
    };

    setEntries((prev) => [...prev, newEntry]);
    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryCursor(-1);
    setInput("");

    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextCursor = Math.min(historyCursor + 1, history.length - 1);
      setHistoryCursor(nextCursor);
      setInput(history[nextCursor]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
      } else {
        const nextCursor = historyCursor - 1;
        setHistoryCursor(nextCursor);
        setInput(history[nextCursor]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  return (
    <section
      id="about"
      data-theme="dark"
      className="relative w-full bg-[#141416] editorial-glow-dark text-[#F5F4F2]"
    >
      <div className="w-full px-5 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-28">
        {/* Top Asymmetric Split: Editorial Bio + Interactive Shell */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 items-start">
          {/* LEFT 5 COLUMNS — "HI, I'M JANUPA" */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#A8A29E]">
              01 / About The Engineer
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[#FAFAF9]">
              Hi, I&apos;m Janupa
            </h2>

            <div className="mt-5 sm:mt-6 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#A1A1AA]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Hairline Editorial Ledger */}
            <dl className="mt-7 sm:mt-8 border-t border-white/[0.11] divide-y divide-white/[0.11] text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3.5">
                <dt className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                  Degree
                </dt>
                <dd className="sm:col-span-2 text-[#FAFAFA]">
                  BSc (Hons) in Information Technology Specializing in Artificial Intelligence
                </dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3.5">
                <dt className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                  University
                </dt>
                <dd className="sm:col-span-2 text-[#FAFAFA]">SLIIT · Year 2, Semester 2</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3.5">
                <dt className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                  Approach
                </dt>
                <dd className="sm:col-span-2 text-[#A1A1AA]">
                  Strong fundamentals, practical problem-solving, and continuous learning through
                  real projects.
                </dd>
              </div>
            </dl>

            {/* Currently Exploring Tags */}
            <div className="mt-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A] mb-3">
                Currently Exploring
              </p>
              <div className="flex flex-wrap gap-2">
                {CURRENTLY_LEARNING.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-white/[0.11] bg-[#1C1C1F] px-3 py-1 font-mono text-[11px] text-[#D6D3D1]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <a
                href={PROFILE.cvPath}
                download="Janupa-Gunarathna-CV.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-white/18 bg-white/[0.04] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F4F2] hover:border-[#F5F4F2] hover:bg-[#F5F4F2] hover:text-[#141416] transition-colors"
              >
                <span>Download Full Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT 7 COLUMNS — Interactive Unix Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            onClick={() => inputRef.current?.focus()}
            className="lg:col-span-7 rounded-2xl border border-white/[0.11] bg-[#1A1A1D] overflow-hidden flex flex-col shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.09] bg-[#202024] px-3.5 sm:px-5 py-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/35" />
                <span className="ml-1.5 flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#A8A29E] truncate">
                  <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-[#E7E5E4]" />
                  <span className="truncate">{PROFILE.handle}:~</span>
                  <span className="hidden sm:inline">(Interactive CLI)</span>
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setEntries(INITIAL_ENTRIES);
                  setInput("");
                }}
                className="flex shrink-0 items-center gap-1.5 rounded-md border border-white/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA] hover:border-white/40 hover:text-[#FAFAFA] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Quick Command Pills */}
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-white/[0.08] bg-[#18181B] px-3.5 sm:px-5 py-2.5">
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#78716C] mr-1">
                Try:
              </span>
              {QUICK_PILLS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeCommand(cmd);
                    inputRef.current?.focus();
                  }}
                  className="shrink-0 rounded-full border border-white/[0.11] bg-[#222226] px-2.5 sm:px-3 py-1 font-mono text-[10.5px] sm:text-[11px] text-[#D6D3D1] hover:border-white/40 hover:text-white transition-colors cursor-pointer"
                >
                  $ {cmd}
                </button>
              ))}
            </div>

            {/* Scrollable Output */}
            <div
              ref={scrollRef}
              className="h-[290px] sm:h-[380px] overflow-y-auto px-3.5 sm:px-6 py-4 sm:py-5 font-mono text-[11.5px] sm:text-[13px] leading-relaxed space-y-5 bg-[#121214]"
            >
              {entries.length === 0 && (
                <p className="text-[#78716C]">
                  Screen cleared. Type <span className="text-[#FAFAF9]">help</span> to list
                  commands.
                </p>
              )}

              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[#E7E5E4] font-semibold">{PROFILE.handle}</span>
                    <span className="text-[#78716C]">$</span>
                    <span className="text-[#FAFAF9] font-medium">{entry.command}</span>
                  </div>
                  <div className="pl-3.5 border-l border-white/[0.12] space-y-1">
                    {entry.lines.map((line, i) => (
                      <p
                        key={i}
                        className={`whitespace-pre-wrap break-words ${
                          TONE_CLASS[line.tone ?? "default"]
                        }`}
                      >
                        {line.text}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Prompt */}
            <div className="flex items-center gap-2 border-t border-white/[0.09] bg-[#1C1C1F] px-3.5 sm:px-5 py-3 font-mono text-xs sm:text-[13px]">
              <span className="hidden sm:inline text-[#E7E5E4] font-semibold shrink-0">
                {PROFILE.handle}
              </span>
              <span className="sm:hidden text-[#E7E5E4] font-semibold shrink-0">~</span>
              <span className="text-[#78716C] shrink-0">$</span>
              <input
                ref={inputRef}
                type="text"
                suppressHydrationWarning
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type 'stack', 'projects', 'help'..."
                aria-label="Interactive terminal command input"
                spellCheck={false}
                autoComplete="off"
                className="w-full min-w-0 bg-transparent text-[16px] sm:text-[13px] text-[#FAFAF9] placeholder-[#78716C] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => executeCommand(input)}
                aria-label="Run terminal command"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#F5F4F2] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141416] hover:bg-white transition-colors cursor-pointer shrink-0"
              >
                <span>Run</span>
                <CornerDownLeft className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Hairline-Ruled Education Ledger */}
        <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-white/[0.1] grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#A8A29E]">
              Academic Track
            </p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.02em] leading-[0.95] text-[#FAFAF9]">
              Education &amp; Foundations
            </h3>
            <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-[#A8A29E]">
              Combining Artificial Intelligence specialization at SLIIT with practical IT
              fundamentals and people-management coursework.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {EDUCATION.map((item, idx) => {
              const isCurrent = item.period.includes("Present");
              return (
                <motion.div
                  key={`${item.degree}-${idx}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-4 py-5 sm:py-6 items-start"
                >
                  <div className="sm:col-span-3 flex items-center justify-between sm:justify-start gap-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#D6D3D1]">0{idx + 1}</span>
                      <span className="font-mono text-xs uppercase tracking-wider text-[#A8A29E]">
                        {item.period}
                      </span>
                    </div>
                    <span
                      className={`sm:hidden inline-block rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider ${
                        isCurrent
                          ? "border-white/25 bg-white/10 text-[#FAFAF9]"
                          : "border-white/[0.12] text-[#A8A29E]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="sm:col-span-7">
                    <h4 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.01em] text-[#FAFAF9] leading-snug">
                      {item.degree}
                    </h4>
                    <p className="mt-1 font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#D6D3D1]">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
                      {item.details}
                    </p>
                  </div>

                  <div className="hidden sm:block sm:col-span-2 sm:text-right">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                        isCurrent
                          ? "border-white/25 bg-white/10 text-[#FAFAF9]"
                          : "border-white/[0.12] text-[#A8A29E]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
