import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

export function AboutView({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <article className="space-y-6 sm:space-y-8 text-text max-w-full">
      {/* Identity */}
      <header>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-text">
          {profile.name}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-cyan">
          {profile.role.join(" · ")}
        </p>
        <p className="mt-0.5 text-xs sm:text-sm text-muted">{profile.location}</p>
      </header>

      {/* Bio */}
      <section className="space-y-3 text-xs sm:text-sm md:text-base leading-6 sm:leading-7 text-text/85">
        <p>{profile.summary}</p>
        <p>
          I work mostly in Python, FastAPI, and Django REST Framework, building scalable backend services,
          REST APIs, and database-backed architectures (PostgreSQL, SQLite).
        </p>
        <p>
          I also develop applied AI/ML systems — from full-stack text summarization pipelines
          (DistilBART, Hugging Face, NLTK) to multi-LLM autonomous agentic workflows (LangChain, LangGraph, Gemini API)
          and engineering simulation optimization.
        </p>
        <p>
          My focus is on writing clean, maintainable, production-ready code with strong object-oriented principles,
          structured SDLC practices, and thorough debugging.
        </p>
      </section>

      {/* Links */}
      <section className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[38px] items-center gap-2 rounded border border-line px-3.5 py-2 text-muted transition-transform duration-150 ease-out-ui active:scale-[0.97] hover:border-cyan hover:text-cyan"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[38px] items-center gap-2 rounded border border-line px-3.5 py-2 text-muted transition-transform duration-150 ease-out-ui active:scale-[0.97] hover:border-cyan hover:text-cyan"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="flex min-h-[38px] items-center gap-2 rounded border border-line px-3.5 py-2 text-muted transition-transform duration-150 ease-out-ui active:scale-[0.97] hover:border-cyan hover:text-cyan"
        >
          {profile.email}
        </a>
        <a
          href={`tel:${profile.phone.replace(/\s+/g, "")}`}
          className="flex min-h-[38px] items-center gap-2 rounded border border-line px-3.5 py-2 text-muted transition-transform duration-150 ease-out-ui active:scale-[0.97] hover:border-cyan hover:text-cyan"
        >
          {profile.phone}
        </a>
      </section>

      {/* Experience */}
      <section>
        <div className="mb-3 sm:mb-4 flex items-center justify-between">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Experience
          </h2>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("/experience")}
              className="text-xs text-muted hover:text-cyan transition-colors"
            >
              view timeline →
            </button>
          )}
        </div>
        <ol className="space-y-4 sm:space-y-5">
          {experience.map((e, i) => (
            <li key={i} className="flex flex-col sm:grid sm:grid-cols-[auto_1fr] gap-x-5 gap-y-0.5">
              <span className="text-xs text-muted tabular-nums sm:pt-1">{e.year}</span>
              <div>
                <p className="font-medium text-xs sm:text-sm md:text-base text-text">{e.title}</p>
                <p className="text-xs sm:text-sm text-cyan">{e.company} {e.location && <span className="text-muted text-[11px] sm:text-xs">({e.location})</span>}</p>
                <ul className="mt-1 space-y-0.5 text-xs sm:text-sm text-text/70">
                  {e.notes.map((note, j) => (
                    <li key={j}>• {note}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Education */}
      <section>
        <div className="mb-3 sm:mb-4 flex items-center justify-between">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Education
          </h2>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("/education")}
              className="text-xs text-muted hover:text-cyan transition-colors"
            >
              view details →
            </button>
          )}
        </div>
        <div>
          <p className="font-medium text-xs sm:text-sm md:text-base text-text">{education.degree}</p>
          <p className="text-xs sm:text-sm text-cyan">{education.university}</p>
          <p className="mt-1 text-[11px] sm:text-xs text-muted font-mono">{education.grades}</p>
        </div>
      </section>
    </article>
  );
}
