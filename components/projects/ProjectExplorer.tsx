import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectExplorer({
  projects,
  activeSlug,
}: {
  projects: Project[];
  activeSlug?: string;
}) {
  return (
    <div className="rounded-md border border-line bg-panelSoft px-4 py-4 text-sm text-text/90">
      <p className="mb-3 text-xs uppercase tracking-[0.24em] text-muted">
        ls -la
      </p>
      <div className="space-y-2">
        {projects.map((project) => {
          const active = activeSlug === project.slug;

          return (
            <div
              key={project.slug}
              className={`flex flex-wrap items-center gap-3 border-b border-line/60 pb-2 last:border-0 last:pb-0 ${active ? "text-green" : ""}`}
            >
              <span>{active ? ">" : " "}</span>
              <Link
                href={`/projects/${project.slug}`}
                className="text-cyan underline decoration-line underline-offset-4 transition-colors hover:text-text focus-visible:text-text"
              >
                {project.slug}/
              </Link>
              <span className="text-text/80">{project.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
