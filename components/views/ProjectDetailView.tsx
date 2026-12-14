import Link from "next/link";
import { projects } from "@/data/projects";

export function ProjectDetailView({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate?: (path: string) => void;
}) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return (
      <div className="py-4 sm:py-6 text-xs sm:text-sm text-muted">
        <p className="text-red">Project '{slug}' not found.</p>
        {onNavigate ? (
          <button
            type="button"
            onClick={() => onNavigate("/projects")}
            className="mt-3 text-cyan hover:underline"
          >
            ← View all projects
          </button>
        ) : (
          <Link href="/projects" className="mt-3 inline-block text-cyan hover:underline">
            ← View all projects
          </Link>
        )}
      </div>
    );
  }

  return (
    <article className="space-y-6 sm:space-y-8 text-text max-w-full">
      {/* Header */}
      <header>
        {onNavigate ? (
          <button
            type="button"
            onClick={() => onNavigate("/projects")}
            className="mb-3 sm:mb-4 inline-flex items-center gap-1 text-xs text-muted hover:text-cyan transition-colors"
          >
            ← all projects
          </button>
        ) : (
          <Link
            href="/projects"
            className="mb-3 sm:mb-4 inline-flex items-center gap-1 text-xs text-muted hover:text-cyan transition-colors"
          >
            ← all projects
          </Link>
        )}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-text">
          {project.name}
        </h1>
        {project.featured && (
          <span className="mt-2 inline-block rounded bg-cyan/10 px-2 py-0.5 text-xs text-cyan">
            featured project
          </span>
        )}
        {project.status && (
          <span className="ml-2 mt-2 inline-block rounded border border-amber/40 px-2 py-0.5 text-xs text-amber">
            {project.status}
          </span>
        )}
      </header>

      {/* Tech stack */}
      <section>
        <h2 className="mb-2.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
          Stack
        </h2>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-line bg-panel px-2.5 py-1 text-xs text-text/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="space-y-4 sm:space-y-5 text-xs sm:text-sm md:text-base leading-6 sm:leading-7 text-text/80">
        <div>
          <h2 className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Problem
          </h2>
          <p>{project.problem}</p>
        </div>
        <div>
          <h2 className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Solution
          </h2>
          <p>{project.solution}</p>
        </div>
        <div>
          <h2 className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Implementation
          </h2>
          <p>{project.contribution}</p>
        </div>
      </section>

      {/* Architecture */}
      <section>
        <h2 className="mb-2.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
          Architecture
        </h2>
        <pre className="whitespace-pre-wrap break-words rounded-lg border border-line bg-bg px-3.5 py-2.5 sm:px-4 sm:py-3 font-mono text-xs text-text/70 sm:text-sm overflow-x-auto max-w-full leading-5 sm:leading-6">
          {project.architecture}
        </pre>
      </section>

      {/* Challenges / Outcome */}
      <section className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2">
        <div className="text-xs sm:text-sm md:text-base leading-6 sm:leading-7 text-text/80">
          <h2 className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Challenges
          </h2>
          <p>{project.challenges}</p>
        </div>
        <div className="text-xs sm:text-sm md:text-base leading-6 sm:leading-7 text-text/80">
          <h2 className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Outcome
          </h2>
          <p>{project.outcome}</p>
        </div>
      </section>

      {/* Links */}
      <section className="flex flex-wrap gap-2.5 sm:gap-3">
        {project.githubUrl && !project.githubUrl.startsWith("TODO") && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[38px] items-center gap-2 rounded border border-line px-3.5 py-2 text-xs sm:text-sm text-muted transition-transform duration-150 ease-out-ui active:scale-[0.97] hover:border-cyan hover:text-cyan"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        )}
        {project.liveDemoUrl && !project.liveDemoUrl.startsWith("TODO") && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[38px] items-center gap-2 rounded border border-line px-3.5 py-2 text-xs sm:text-sm text-muted transition-transform duration-150 ease-out-ui active:scale-[0.97] hover:border-green hover:text-green"
          >
            ↗ Live Demo
          </a>
        )}
      </section>

      {/* Back link */}
      <div className="border-t border-line pt-4 sm:pt-5">
        {onNavigate ? (
          <button
            type="button"
            onClick={() => onNavigate("/projects")}
            className="inline-block text-xs sm:text-sm text-muted hover:text-cyan transition-transform duration-150 ease-out-ui active:scale-[0.97]"
          >
            ← back to all projects
          </button>
        ) : (
          <Link
            href="/projects"
            className="inline-block text-xs sm:text-sm text-muted hover:text-cyan transition-transform duration-150 ease-out-ui active:scale-[0.97]"
          >
            ← back to all projects
          </Link>
        )}
      </div>
    </article>
  );
}
