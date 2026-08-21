export function TerminalPrompt({ path = "~" }: { path?: string }) {
  return (
    <span className="text-green shrink-0 select-none font-mono">
      <span className="hidden sm:inline">mandar@portfolio:</span>
      <span className="sm:hidden">mandar:</span>
      {path}$
    </span>
  );
}
