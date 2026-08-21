"use client";

import React from "react";

type TerminalBackgroundProps = {
  className?: string;
};

export function TerminalBackground({
  className = "",
}: TerminalBackgroundProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* 1. Full Visibility Background Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/terminal-bg.jpg')",
        }}
      />

      {/* 2. Subtle Tint for Text Readability */}
      <div className="absolute inset-0 bg-bg/50 backdrop-blur-[2px]" />
    </div>
  );
}
