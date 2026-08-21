import { experience } from "@/data/experience";

export function ExperienceView({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <section className="space-y-5 sm:space-y-6 text-text max-w-full">
      <header>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Experience
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted">
          Professional roles and internships.
        </p>
      </header>

      <ol className="relative border-l border-line/50 pl-4 sm:pl-6 space-y-6 sm:space-y-8">
        {experience.map((entry, i) => (
          <li key={i} className="relative motion-safe:animate-fadeIn" style={{ animationDelay: `${i * 50}ms` }}>
            {/* Timeline dot */}
            <span className="absolute -left-[1.15rem] sm:-left-[1.4rem] top-1.5 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border border-line bg-cyan/40" />

            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-y-0.5 gap-x-3">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h2 className="font-medium text-xs sm:text-sm md:text-base text-text">{entry.title}</h2>
                  <span className="text-xs sm:text-sm text-cyan">{entry.company}</span>
                </div>
                <span className="shrink-0 text-[11px] sm:text-xs tabular-nums text-muted">
                  {entry.year}
                </span>
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-text/70">
                {entry.notes.map((note, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-muted/40" />
                    <span className="leading-5 sm:leading-6">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
