import { profile } from "@/data/profile";

export function ContactTerminal() {
  return (
    <div className="rounded-md border border-line bg-panelSoft px-4 py-4 text-sm text-text/90">
      <p className="mb-3 text-xs uppercase tracking-[0.24em] text-muted">
        ./contact
      </p>
      <div className="space-y-2">
        <p>
          <span className="text-muted">email:</span>{" "}
          <span className="text-text">{profile.email}</span>
        </p>
        <p>
          <span className="text-muted">github:</span>{" "}
          <span className="text-text">{profile.github}</span>
        </p>
        <p>
          <span className="text-muted">linkedin:</span>{" "}
          <span className="text-text">{profile.linkedin}</span>
        </p>
      </div>
    </div>
  );
}
