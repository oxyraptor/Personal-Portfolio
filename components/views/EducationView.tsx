import { education } from "@/data/education";

export function EducationView({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <section className="space-y-5 sm:space-y-6 text-text max-w-full">
      <header>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Education
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted">
          Academic qualifications and foundational coursework.
        </p>
      </header>

      {/* Main Degree Card */}
      <div className="rounded-lg border border-line bg-bg/60 p-4 sm:p-6 motion-safe:animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-2">
          <h2 className="font-medium text-base sm:text-lg text-text">{education.degree}</h2>
          <span className="text-[11px] sm:text-xs text-muted tabular-nums">
            Graduation: {education.graduationDate}
          </span>
        </div>
        <p className="mt-1 text-xs sm:text-sm text-cyan">{education.university}</p>
        <p className="mt-0.5 text-[11px] sm:text-xs text-muted">{education.location}</p>

        {/* Academic Performance */}
        <div className="mt-3 sm:mt-4 rounded border border-line/60 bg-panel/60 p-2.5 sm:p-3 text-xs sm:text-sm">
          <span className="font-medium text-text">Academic Performance: </span>
          <span className="text-cyan font-mono">{education.grades}</span>
        </div>

        <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-5 sm:leading-6 text-text/70">
          Rigorous foundation in Artificial Intelligence and Machine Learning, covering statistical
          modeling, algorithms, database architectures, and distributed systems.
        </p>
      </div>

      {/* Relevant Coursework */}
      <div
        className="rounded-lg border border-line bg-bg/60 p-4 sm:p-6 motion-safe:animate-fadeIn"
        style={{ animationDelay: "50ms" }}
      >
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted mb-3 sm:mb-4">
          Relevant Coursework
        </h2>
        <ul className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-text/80 sm:grid-cols-2">
          {education.coursework.map((course) => (
            <li key={course} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan/70" />
              <span>{course}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
