"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useAudioPlayer } from "@/lib/audio/AudioContext";

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function NowPlayingCard() {
  const {
    currentTrack,
    playlist,
    currentTrackIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    playbackError,
    togglePlay,
    seek,
    setVolume,
    toggleMute,
    nextTrack,
    prevTrack,
    isCollapsed,
    toggleCollapse,
  } = useAudioPlayer();

  const [isSeeking, setIsSeeking] = useState(false);
  const [seekTime, setSeekTime] = useState(0);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [imgError, setImgError] = useState(false);

  const activeProgressBarRef = useRef<HTMLDivElement | null>(null);
  const minimizedProgressBarRef = useRef<HTMLDivElement | null>(null);
  const expandedProgressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setImgError(false);
  }, [currentTrack.id]);

  const activeProgress = isSeeking ? seekTime : currentTime;
  const progressPercent = duration > 0 ? (activeProgress / duration) * 100 : 0;

  // Handle seeking via progress bar
  const handleSeekFromEvent = useCallback(
    (clientX: number) => {
      const targetRef = activeProgressBarRef.current;
      if (!targetRef || duration <= 0) return;
      const rect = targetRef.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const targetTime = ratio * duration;
      setSeekTime(targetTime);
      return targetTime;
    },
    [duration],
  );

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    barRef: React.RefObject<HTMLDivElement>,
  ) => {
    activeProgressBarRef.current = barRef.current;
    setIsSeeking(true);
    const target = handleSeekFromEvent(e.clientX);
    if (target !== undefined) {
      setSeekTime(target);
    }
  };

  useEffect(() => {
    if (!isSeeking) return;

    const onPointerMove = (e: PointerEvent) => {
      handleSeekFromEvent(e.clientX);
    };

    const onPointerUp = (e: PointerEvent) => {
      const finalTime = handleSeekFromEvent(e.clientX);
      if (finalTime !== undefined) {
        seek(finalTime);
      }
      setIsSeeking(false);
      activeProgressBarRef.current = null;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isSeeking, handleSeekFromEvent, seek]);

  // Keyboard seek handler
  const handleSeekKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (duration <= 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      seek(Math.min(duration, currentTime + 5));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      seek(Math.max(0, currentTime - 5));
    }
  };

  return (
    <div
      className="fixed top-12 right-2.5 sm:top-5 sm:right-5 z-50 select-none max-w-[calc(100vw-1.25rem)]"
      onClick={(e) => e.stopPropagation()}
    >
      <motion.aside
        layout
        initial={{ opacity: 0, y: -10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        aria-label="Now playing music player"
        className="overflow-hidden rounded-2xl border border-line/80 bg-[#11171c]/90 text-text shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-colors duration-200 hover:border-line"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isCollapsed ? (
            /* ── Minimized Horizontal Card Mode (Default) ───────────── */
            <motion.div
              key="minimized"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="w-[270px] xs:w-[290px] sm:w-[325px] p-2 sm:p-3 flex items-center gap-2.5 sm:gap-3"
            >
              {/* 1. Square Album Artwork (Visual Anchor) */}
              <button
                type="button"
                onClick={toggleCollapse}
                aria-label="Expand music player"
                className="relative h-11 w-11 sm:h-[52px] sm:w-[52px] shrink-0 overflow-hidden rounded-xl border border-line/60 bg-panelSoft shadow-md transition-transform duration-150 ease-out-ui active:scale-95 hover:border-cyan/50 cursor-pointer focus-visible:ring-1 focus-visible:ring-cyan"
              >
                {!imgError && currentTrack.artwork ? (
                  <Image
                    src={currentTrack.artwork}
                    alt={`${currentTrack.title} artwork`}
                    width={52}
                    height={52}
                    className="h-full w-full object-cover"
                    onError={() => setImgError(true)}
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-panelSoft to-panel text-cyan">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                )}
              </button>

              {/* 2. Track Information & Thin Progress Line */}
              <div
                role="button"
                tabIndex={0}
                onClick={toggleCollapse}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCollapse();
                  }
                }}
                className="min-w-0 flex-1 flex flex-col justify-center cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-cyan rounded p-0.5"
              >
                {/* Status Indicator */}
                <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-muted mb-0.5">
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      isPlaying ? "bg-green animate-pulse" : "bg-muted/60"
                    }`}
                  />
                  <span className={isPlaying ? "text-green font-medium" : "text-muted"}>
                    NOW PLAYING
                  </span>
                </div>

                {/* Song Title */}
                <p className="truncate font-semibold text-xs sm:text-[13px] text-text leading-snug" title={currentTrack.title}>
                  {currentTrack.title}
                </p>

                {/* Artist */}
                <p className="truncate text-[10px] sm:text-[11px] text-muted leading-tight mb-1 sm:mb-1.5" title={currentTrack.artist}>
                  {currentTrack.artist}
                </p>

                {/* Thin Progress Line */}
                <div
                  ref={minimizedProgressBarRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek track position"
                  aria-valuemin={0}
                  aria-valuemax={duration || 100}
                  aria-valuenow={activeProgress}
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    handlePointerDown(e, minimizedProgressBarRef);
                  }}
                  onKeyDown={handleSeekKeyDown}
                  className="group/prog relative flex h-2 w-full cursor-pointer items-center outline-none"
                >
                  <div className="h-[3px] w-full rounded-full bg-line/80 overflow-hidden transition-all group-hover/prog:h-1">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-green to-cyan transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 3. Dedicated Play / Pause Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan transition-transform duration-150 ease-out-ui active:scale-90 hover:bg-cyan/25 hover:text-white cursor-pointer focus-visible:ring-1 focus-visible:ring-cyan"
              >
                {isPlaying ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="5" y="3" width="4" height="18" rx="1.5" />
                    <rect x="15" y="3" width="4" height="18" rx="1.5" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                    <path d="M5 3.868v16.264a1 1 0 001.555.832l13.01-8.132a1 1 0 000-1.664L6.555 3.036A1 1 0 005 3.868z" />
                  </svg>
                )}
              </button>
            </motion.div>
          ) : (
            /* ── Expanded Card Mode ──────────────────────────────────── */
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="w-[270px] xs:w-[290px] sm:w-[310px] max-h-[80dvh] overflow-y-auto p-3 sm:p-4"
            >
              {/* Header: NOW PLAYING + Playlist Count + Collapse Button */}
              <div className="flex items-center justify-between pb-2.5 sm:pb-3 text-[10px] font-medium uppercase tracking-wider text-muted">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      isPlaying ? "bg-green animate-pulse" : "bg-muted/60"
                    }`}
                  />
                  <span className={isPlaying ? "text-green font-semibold" : "text-muted"}>
                    NOW PLAYING
                  </span>
                  {playlist.length > 1 && (
                    <span className="text-[9px] text-muted/60 ml-1">
                      · {currentTrackIndex + 1}/{playlist.length}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={toggleCollapse}
                  aria-label="Minimize music player"
                  className="rounded p-1 text-muted transition-colors hover:text-text cursor-pointer focus-visible:ring-1 focus-visible:ring-cyan"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                </button>
              </div>

              {/* Large Centered Album Artwork */}
              <div
                className="relative aspect-square w-full overflow-hidden rounded-xl border border-line/60 bg-panelSoft shadow-lg cursor-pointer"
                onClick={toggleCollapse}
                title="Click to minimize"
              >
                {!imgError && currentTrack.artwork ? (
                  <Image
                    src={currentTrack.artwork}
                    alt={`${currentTrack.title} artwork`}
                    fill
                    className="object-cover"
                    onError={() => setImgError(true)}
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-panelSoft to-panel text-cyan">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Track Metadata */}
              <div className="mt-3 sm:mt-3.5">
                <p className="truncate font-bold text-sm sm:text-base text-text" title={currentTrack.title}>
                  {currentTrack.title}
                </p>
                <p className="truncate text-xs text-muted mt-0.5" title={currentTrack.artist}>
                  {currentTrack.artist}
                </p>
                {currentTrack.album && (
                  <p className="truncate text-[10px] text-muted/60 mt-0.5" title={currentTrack.album}>
                    {currentTrack.album}
                  </p>
                )}
              </div>

              {/* Playback Error Alert if any */}
              {playbackError && (
                <p className="mt-1 text-[10px] text-amber/90 leading-tight">
                  {playbackError}
                </p>
              )}

              {/* Progress Bar & Timers */}
              <div className="mt-2.5 sm:mt-3">
                <div
                  ref={expandedProgressBarRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek track position"
                  aria-valuemin={0}
                  aria-valuemax={duration || 100}
                  aria-valuenow={activeProgress}
                  aria-valuetext={`${formatTime(activeProgress)} of ${formatTime(duration)}`}
                  onPointerDown={(e) => handlePointerDown(e, expandedProgressBarRef)}
                  onKeyDown={handleSeekKeyDown}
                  className="group/prog relative flex h-3.5 w-full cursor-pointer items-center outline-none"
                >
                  {/* Track Background */}
                  <div className="h-1 w-full rounded-full bg-line/80 overflow-hidden transition-all group-hover/prog:h-1.5">
                    {/* Progress Fill */}
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-green to-cyan transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  {/* Scrub Thumb */}
                  <div
                    className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white shadow opacity-0 transition-opacity group-hover/prog:opacity-100 group-focus-visible/prog:opacity-100"
                    style={{ left: `${progressPercent}%` }}
                  />
                </div>

                {/* Timers */}
                <div className="flex justify-between text-[10px] font-mono text-muted/80 mt-0.5">
                  <span>{formatTime(activeProgress)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls Row */}
              <div className="mt-2 sm:mt-2.5 flex items-center justify-between pt-1">
                {/* Volume / Mute with popover */}
                <div className="relative flex items-center">
                  <button
                    type="button"
                    onClick={toggleMute}
                    onMouseEnter={() => setShowVolumeSlider(true)}
                    aria-label={isMuted || volume === 0 ? "Unmute audio" : "Mute audio"}
                    className="rounded p-1.5 text-muted transition-colors hover:text-text cursor-pointer focus-visible:ring-1 focus-visible:ring-cyan"
                  >
                    {isMuted || volume === 0 ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <line x1="23" y1="9" x2="17" y2="15" />
                        <line x1="17" y1="9" x2="23" y2="15" />
                      </svg>
                    ) : volume < 0.5 ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                      </svg>
                    )}
                  </button>

                  {/* Volume Slider Popover */}
                  {showVolumeSlider && (
                    <div
                      onMouseLeave={() => setShowVolumeSlider(false)}
                      className="absolute bottom-full left-0 mb-1 flex h-6 w-20 items-center rounded-lg border border-line bg-panel px-2 shadow-lg"
                    >
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.02"
                        value={isMuted ? 0 : volume}
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                        aria-label="Volume slider"
                        className="h-1 w-full cursor-pointer accent-cyan bg-line rounded-lg"
                      />
                    </div>
                  )}
                </div>

                {/* Prev / Play-Pause / Next */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={prevTrack}
                    aria-label="Previous track"
                    className="flex h-8 w-8 items-center justify-center rounded-full p-1.5 text-muted transition-transform duration-150 ease-out-ui active:scale-90 hover:text-text cursor-pointer focus-visible:ring-1 focus-visible:ring-cyan"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause track" : "Play track"}
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-cyan text-bg font-bold shadow-md transition-transform duration-150 ease-out-ui active:scale-90 hover:bg-cyan/90 hover:scale-105 cursor-pointer focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-1 focus-visible:ring-offset-bg"
                  >
                    {isPlaying ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="5" y="3" width="4" height="18" rx="1.5" />
                        <rect x="15" y="3" width="4" height="18" rx="1.5" />
                      </svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                        <path d="M5 3.868v16.264a1 1 0 001.555.832l13.01-8.132a1 1 0 000-1.664L6.555 3.036A1 1 0 005 3.868z" />
                      </svg>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={nextTrack}
                    aria-label="Next track"
                    className="flex h-8 w-8 items-center justify-center rounded-full p-1.5 text-muted transition-transform duration-150 ease-out-ui active:scale-90 hover:text-text cursor-pointer focus-visible:ring-1 focus-visible:ring-cyan"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                    </svg>
                  </button>
                </div>

                {/* Quality tag */}
                <div className="text-[9px] font-mono text-muted/60 px-1 py-0.5 rounded border border-line/40">
                  HQ
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>
    </div>
  );
}
