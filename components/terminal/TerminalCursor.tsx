export function TerminalCursor() {
  return (
    <span
      className="ml-0.5 inline-block h-[1em] w-[0.65ch] translate-y-[2px] bg-text align-middle motion-safe:animate-blink"
      aria-hidden="true"
    />
  );
}
