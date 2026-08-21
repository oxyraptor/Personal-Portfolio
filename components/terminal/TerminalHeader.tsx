"use client";

import { motion } from "framer-motion";

type TerminalHeaderProps = {
  path: string;
  onClose: () => void;
  onMinimize: () => void;
  onHome: () => void;
};

export function TerminalHeader({
  path,
  onClose,
  onMinimize,
  onHome,
}: TerminalHeaderProps) {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3 border-b border-line bg-panel px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-muted select-none">
      {/* Window Controls with Generous Touch Targets */}
      <div className="flex items-center gap-0.5 sm:gap-1">
        <motion.button
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", duration: 0.2, bounce: 0.1 }}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          aria-label="Close terminal"
          className="group flex h-8 w-8 sm:h-7 sm:w-7 items-center justify-center rounded-full outline-none focus-visible:ring-1 focus-visible:ring-red cursor-pointer"
        >
          <span className="block h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red/70 transition-colors group-hover:bg-red group-focus-visible:bg-red" />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", duration: 0.2, bounce: 0.1 }}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onMinimize();
          }}
          aria-label="Minimize terminal"
          className="group flex h-8 w-8 sm:h-7 sm:w-7 items-center justify-center rounded-full outline-none focus-visible:ring-1 focus-visible:ring-amber cursor-pointer"
        >
          <span className="block h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber/70 transition-colors group-hover:bg-amber group-focus-visible:bg-amber" />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", duration: 0.2, bounce: 0.1 }}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onHome();
          }}
          aria-label="Return to home"
          className="group flex h-8 w-8 sm:h-7 sm:w-7 items-center justify-center rounded-full outline-none focus-visible:ring-1 focus-visible:ring-green cursor-pointer"
        >
          <span className="block h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-green/70 transition-colors group-hover:bg-green group-focus-visible:bg-green" />
        </motion.button>
      </div>

      {/* Terminal Title / Path with Graceful Truncation */}
      <span className="min-w-0 truncate font-mono text-text/90 pr-2" title={`mandar@portfolio: ${path}`}>
        mandar@portfolio: {path}
      </span>
    </div>
  );
}
