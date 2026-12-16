import Navbar from "@/components/Navbar";
import { PROFILE, PROJECTS } from "@/data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <Navbar />

      <main>
        <section
          id="hero"
          data-theme="light"
          className="relative min-h-screen w-full bg-[#F8F8F7] text-[#111113] editorial-grid-light flex flex-col items-center justify-center px-6 pt-24 text-center"
        >
          <div className="pointer-events-none absolute inset-0 paper-grain" aria-hidden="true" />
          <div className="relative z-10 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#52525B]">
              {PROFILE.university} · {PROFILE.location}
            </p>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-[-0.03em] leading-[0.90]">
              <span className="block text-[#0E0E10]">{PROFILE.firstName}</span>
              <span className="block font-medium text-[#52525B]">{PROFILE.lastName}</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#52525B]">{PROFILE.bio}</p>
            <div className="mt-6 flex items-center justify-center gap-4 font-mono text-xs uppercase tracking-wider text-[#3F3F46]">
              <span>0{PROJECTS.length} Selected Projects</span>
              <span>·</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#111113]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <span>·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#111113]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* Dark surface section preview so the adaptive navbar light/dark flip can be verified */}
        <section
          id="about"
          data-theme="dark"
          className="min-h-[60vh] w-full bg-[#0B0B0C] text-[#FAFAFA] editorial-grid-dark flex items-center justify-center px-6 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
            About &amp; Terminal Section — Coming Next
          </p>
        </section>
      </main>
    </div>
  );
}
