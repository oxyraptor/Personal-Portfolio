import type { ReactNode } from "react";
import { TerminalHeader } from "@/components/terminal/TerminalHeader";
import { TerminalBackground } from "@/components/terminal/TerminalBackground";

export function TerminalShell({
  path,
  title,
  children,
  className = "",
}: {
  path: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden border border-line bg-panel shadow-frame ${className}`}
    >
      <TerminalBackground />
      <div className="relative z-10">
        <TerminalHeader
          path={path}
          onClose={() => undefined}
          onMinimize={() => undefined}
          onHome={() => undefined}
        />
        <div className="px-4 py-4 sm:px-5 sm:py-5">
          {title ? (
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-muted">
              {title}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
