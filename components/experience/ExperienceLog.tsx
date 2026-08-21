import type { ExperienceEntry } from "@/data/experience";

export function ExperienceLog({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <div className="rounded-md border border-line bg-panelSoft px-4 py-4 text-sm text-text/90">
      <p className="mb-3 text-xs uppercase tracking-[0.24em] text-muted">
        cat experience.log
      </p>
      <div className="space-y-4">
        {entries.map((entry) => (
          <section
            key={`${entry.year}-${entry.company}`}
            className="border-b border-line/60 pb-4 last:border-0 last:pb-0"
          >
            <p className="text-muted">[{entry.year}]</p>
            <h3 className="text-lg text-text">{entry.title}</h3>
            <p className="text-cyan">{entry.company}</p>
            <ul className="mt-2 space-y-1 text-text/80">
              {entry.notes.map((note) => (
                <li key={note}>- {note}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
