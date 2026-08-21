import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectDirectory({ projects }: { projects: Project[] }) {
  return (
    <div className="rounded-md border border-line bg-panelSoft px-4 py-4 text-sm text-text/90">
      <p className="mb-3 text-xs uppercase tracking-[0.24em] text-muted">
        projects
      </p>
      <ul className="space-y-2">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="flex flex-wrap items-center gap-3 border-b border-line/60 pb-2 last:border-0 last:pb-0"
          >
            <span className="text-cyan">{project.slug}/</span>
            <Link
              href={`/projects/${project.slug}`}
              className="text-text underline decoration-line underline-offset-4 transition-colors hover:text-cyan focus-visible:text-cyan"
            >
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
