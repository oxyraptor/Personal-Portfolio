import Link from "next/link";
import { projects } from "@/data/projects";

export function ProjectsView({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <section className="space-y-5 sm:space-y-6 text-text max-w-full">
      <header>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Projects
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted">
          {projects.length} projects — Rust, backend systems, AI/ML pipelines, and applied tools.
        </p>
      </header>

      <ol className="space-y-3 sm:space-y-4">
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className="motion-safe:animate-fadeIn"
            style={{ animationDelay: `${index * 35}ms` }}
          >
            {onNavigate ? (
              <button
                type="button"
                onClick={() => onNavigate(`/projects/${project.slug}`)}
                className="group block w-full text-left rounded-lg border border-line bg-bg/60 p-3.5 sm:p-5 transition-transform duration-150 ease-out-ui active:scale-[0.985] hover:border-cyan/50 hover:bg-bg/90 focus-visible:border-cyan"
              >
                <div className="flex items-start justify-between gap-2.5 sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-medium text-sm sm:text-base text-text group-hover:text-cyan transition-colors">
                      {project.name}
                      {project.featured && (
                        <span className="ml-2 rounded bg-cyan/10 px-1.5 py-0.5 text-[10px] sm:text-xs font-normal text-cyan">
                          featured
                        </span>
                      )}
                      {project.status && (
                        <span className="ml-2 rounded border border-amber/40 px-1.5 py-0.5 text-[10px] sm:text-xs font-normal text-amber">
                          {project.status}
                        </span>
                      )}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm leading-5 sm:leading-6 text-text/70 line-clamp-2">
                      {project.problem}
                    </p>
                  </div>
                  <span className="shrink-0 text-muted group-hover:text-cyan transition-colors text-sm sm:text-base" aria-hidden>
                    →
                  </span>
                </div>
                {/* Tech badges */}
                <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-panel px-2 py-0.5 text-[11px] sm:text-xs text-muted border border-line"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="rounded bg-panel px-2 py-0.5 text-[11px] sm:text-xs text-muted border border-line">
                      +{project.technologies.length - 6}
                    </span>
                  )}
                </div>
              </button>
            ) : (
              <Link
                href={`/projects/${project.slug}`}
                className="group block rounded-lg border border-line bg-bg/60 p-3.5 sm:p-5 transition-transform duration-150 ease-out-ui active:scale-[0.985] hover:border-cyan/50 hover:bg-bg/90 focus-visible:border-cyan"
              >
                <div className="flex items-start justify-between gap-2.5 sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-medium text-sm sm:text-base text-text group-hover:text-cyan transition-colors">
                      {project.name}
                      {project.featured && (
                        <span className="ml-2 rounded bg-cyan/10 px-1.5 py-0.5 text-[10px] sm:text-xs font-normal text-cyan">
                          featured
                        </span>
                      )}
                      {project.status && (
                        <span className="ml-2 rounded border border-amber/40 px-1.5 py-0.5 text-[10px] sm:text-xs font-normal text-amber">
                          {project.status}
                        </span>
                      )}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm leading-5 sm:leading-6 text-text/70 line-clamp-2">
                      {project.problem}
                    </p>
                  </div>
                  <span className="shrink-0 text-muted group-hover:text-cyan transition-colors text-sm sm:text-base" aria-hidden>
                    →
                  </span>
                </div>
                {/* Tech badges */}
                <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-panel px-2 py-0.5 text-[11px] sm:text-xs text-muted border border-line"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="rounded bg-panel px-2 py-0.5 text-[11px] sm:text-xs text-muted border border-line">
                      +{project.technologies.length - 6}
                    </span>
                  )}
                </div>
              </Link>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
