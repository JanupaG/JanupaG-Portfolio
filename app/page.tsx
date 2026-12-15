export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#F8F8F7] text-[#111113] editorial-grid-light flex flex-col items-center justify-center px-6 text-center">
      <div className="pointer-events-none absolute inset-0 paper-grain" aria-hidden="true" />
      <div className="relative z-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#52525B]">
          SLIIT · BSc (Hons) IT · Artificial Intelligence
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-[-0.03em] leading-[0.90]">
          <span className="block text-[#0E0E10]">Janupa Nesara</span>
          <span className="block font-medium text-[#52525B]">Gunarathna</span>
        </h1>
        <p className="mt-4 max-w-md mx-auto text-sm text-[#52525B]">
          Editorial typography and monochrome gallery-white design system configured.
        </p>
      </div>
    </main>
  );
}
