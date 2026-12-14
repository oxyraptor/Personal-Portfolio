import Link from "next/link";
import type { Project } from "@/data/projects";

function MaybeLink({ href, label }: { href: string; label: string }) {
  if (href.startsWith("TODO:")) {
    return <span className="text-muted">{href}</span>;
  }

  if (!href.startsWith("/")) {
    return (
      <a
        href={href}
        className="underline decoration-line underline-offset-4 hover:text-text focus-visible:text-text"
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      href={href as never}
      className="underline decoration-line underline-offset-4 hover:text-text focus-visible:text-text"
    >
      {label}
    </Link>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <article className="space-y-6 rounded-md border border-line bg-panelSoft px-4 py-4 text-sm text-text/90">
      <header className="space-y-2 border-b border-line/70 pb-4">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">
          project
        </p>
        <h2 className="text-2xl leading-tight text-text">{project.name}</h2>
        {project.status && (
          <p className="text-xs uppercase tracking-[0.18em] text-amber">
            status: {project.status}
          </p>
        )}
        <p className="text-muted">{project.problem}</p>
      </header>

      <section className="space-y-2">
        <h3 className="text-xs uppercase tracking-[0.24em] text-muted">
          solution
        </h3>
        <p>{project.solution}</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs uppercase tracking-[0.24em] text-muted">
          architecture
        </h3>
        <p>{project.architecture}</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs uppercase tracking-[0.24em] text-muted">
          technologies
        </h3>
        <p className="text-cyan">{project.technologies.join("  ·  ")}</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs uppercase tracking-[0.24em] text-muted">
          implementation
        </h3>
        <p>{project.contribution}</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs uppercase tracking-[0.24em] text-muted">
          challenges
        </h3>
        <p>{project.challenges}</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs uppercase tracking-[0.24em] text-muted">
          outcome
        </h3>
        <p>{project.outcome}</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs uppercase tracking-[0.24em] text-muted">
          files
        </h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {project.screenshots.map((file) => (
            <li
              key={file}
              className="border border-line bg-bg/70 px-3 py-2 text-cyan"
            >
              {file}
            </li>
          ))}
        </ul>
      </section>

      <footer className="flex flex-wrap gap-4 border-t border-line/70 pt-4 text-cyan">
        <MaybeLink href={project.githubUrl} label="github" />
        <MaybeLink href={project.liveDemoUrl} label="live demo" />
      </footer>
    </article>
  );
}
