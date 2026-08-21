import { skillTree } from "@/data/skills";

export function SkillsView({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <section className="space-y-5 sm:space-y-6 text-text max-w-full">
      <header>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Skills
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted">
          Languages, frameworks, and tools I work with.
        </p>
      </header>

      <div className="space-y-5 sm:space-y-6">
        {skillTree.map((group, index) => (
          <div
            key={group.name}
            className="motion-safe:animate-fadeIn"
            style={{ animationDelay: `${index * 40}ms` }}
          >
            <div className="mb-2 sm:mb-3 flex items-center justify-between">
              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                {group.name.replace(/_/g, " ")}
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-line bg-bg/80 px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm text-text/80 transition-transform duration-150 ease-out-ui active:scale-[0.96] hover:border-cyan/50 hover:text-text cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
