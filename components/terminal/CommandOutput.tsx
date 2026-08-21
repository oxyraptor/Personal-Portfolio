import type { ReactNode } from "react";

export function CommandOutput({ children }: { children: ReactNode }) {
  return (
    <div className="whitespace-pre-wrap text-sm leading-7 text-text/90 sm:text-base">
      {children}
    </div>
  );
}
