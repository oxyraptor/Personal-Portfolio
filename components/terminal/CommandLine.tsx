import { TerminalPrompt } from "@/components/terminal/TerminalPrompt";

export function CommandLine({
  path,
  command,
}: {
  path: string;
  command: string;
}) {
  return (
    <p className="flex flex-wrap items-start gap-2 text-sm leading-7 text-text sm:text-base">
      <TerminalPrompt path={path} />
      <span>{command}</span>
    </p>
  );
}
