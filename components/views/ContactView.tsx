import { profile } from "@/data/profile";

export function ContactView({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <section className="space-y-5 sm:space-y-6 text-text max-w-full">
      <header>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-text">
          Contact
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted">
          Get in touch for Python/Backend development, AI/ML engineering, and collaboration.
        </p>
      </header>

      <div className="space-y-2.5 sm:space-y-3">
        {/* Email */}
        <a
          href={`mailto:${profile.email}`}
          style={{ animationDelay: "0ms" }}
          className="flex min-h-[44px] items-center justify-between rounded-lg border border-line bg-bg/60 px-4 py-3 sm:px-5 sm:py-4 transition-transform duration-150 ease-out-ui active:scale-[0.985] hover:border-cyan/50 hover:bg-bg/90 group motion-safe:animate-fadeIn"
        >
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted mb-0.5 sm:mb-1">
              Email
            </p>
            <p className="truncate text-xs sm:text-sm md:text-base text-text group-hover:text-cyan transition-colors">
              {profile.email}
            </p>
          </div>
          <span className="shrink-0 text-muted group-hover:text-cyan transition-colors text-sm sm:text-base">→</span>
        </a>

        {/* Phone */}
        <a
          href={`tel:${profile.phone.replace(/\s+/g, "")}`}
          style={{ animationDelay: "30ms" }}
          className="flex min-h-[44px] items-center justify-between rounded-lg border border-line bg-bg/60 px-4 py-3 sm:px-5 sm:py-4 transition-transform duration-150 ease-out-ui active:scale-[0.985] hover:border-cyan/50 hover:bg-bg/90 group motion-safe:animate-fadeIn"
        >
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted mb-0.5 sm:mb-1">
              Phone
            </p>
            <p className="truncate text-xs sm:text-sm md:text-base text-text group-hover:text-cyan transition-colors">
              {profile.phone}
            </p>
          </div>
          <span className="shrink-0 text-muted group-hover:text-cyan transition-colors text-sm sm:text-base">→</span>
        </a>

        {/* GitHub */}
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          style={{ animationDelay: "60ms" }}
          className="flex min-h-[44px] items-center justify-between rounded-lg border border-line bg-bg/60 px-4 py-3 sm:px-5 sm:py-4 transition-transform duration-150 ease-out-ui active:scale-[0.985] hover:border-cyan/50 hover:bg-bg/90 group motion-safe:animate-fadeIn"
        >
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted mb-0.5 sm:mb-1">
              GitHub
            </p>
            <p className="truncate text-xs sm:text-sm md:text-base text-text group-hover:text-cyan transition-colors">
              {profile.github}
            </p>
          </div>
          <span className="shrink-0 text-muted group-hover:text-cyan transition-colors text-sm sm:text-base">↗</span>
        </a>

        {/* LinkedIn */}
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          style={{ animationDelay: "90ms" }}
          className="flex min-h-[44px] items-center justify-between rounded-lg border border-line bg-bg/60 px-4 py-3 sm:px-5 sm:py-4 transition-transform duration-150 ease-out-ui active:scale-[0.985] hover:border-cyan/50 hover:bg-bg/90 group motion-safe:animate-fadeIn"
        >
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted mb-0.5 sm:mb-1">
              LinkedIn
            </p>
            <p className="truncate text-xs sm:text-sm md:text-base text-text group-hover:text-cyan transition-colors">
              {profile.linkedin}
            </p>
          </div>
          <span className="shrink-0 text-muted group-hover:text-cyan transition-colors text-sm sm:text-base">↗</span>
        </a>

        {/* Location */}
        <div
          style={{ animationDelay: "120ms" }}
          className="flex min-h-[44px] items-center justify-between rounded-lg border border-line bg-bg/40 px-4 py-3 sm:px-5 sm:py-4 motion-safe:animate-fadeIn"
        >
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-muted mb-0.5 sm:mb-1">
              Location
            </p>
            <p className="truncate text-xs sm:text-sm md:text-base text-text/90">
              {profile.location}
            </p>
          </div>
          <span className="shrink-0 text-[11px] sm:text-xs text-muted">UTC+5:30</span>
        </div>
      </div>

      <p className="text-xs text-muted/60 leading-5 sm:leading-6">
        Open for full-time opportunities and technical collaborations.
      </p>
    </section>
  );
}
