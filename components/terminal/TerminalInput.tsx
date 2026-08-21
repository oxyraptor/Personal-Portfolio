"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useImperativeHandle,
  forwardRef,
  ChangeEvent,
  KeyboardEvent,
} from "react";

export type TerminalInputHandle = {
  focus: () => void;
  blur: () => void;
  element: HTMLInputElement | null;
};

type TerminalInputProps = {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  autoFocus?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  id?: string;
  className?: string;
};

export const TerminalInput = forwardRef<TerminalInputHandle, TerminalInputProps>(
  function TerminalInput(
    {
      value,
      onChange,
      onKeyDown,
      autoFocus = true,
      disabled = false,
      ariaLabel = "terminal command input",
      id = "shell-command",
      className = "",
    },
    ref,
  ) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const measureRef = useRef<HTMLSpanElement | null>(null);

    const [cursorPos, setCursorPos] = useState<number>(value.length);
    const [cursorOffset, setCursorOffset] = useState<number>(0);
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [isSolid, setIsSolid] = useState<boolean>(true);
    const [hasSelection, setHasSelection] = useState<boolean>(false);

    const solidTimerRef = useRef<NodeJS.Timeout | null>(null);

    // Expose focus/blur methods to parent
    useImperativeHandle(
      ref,
      () => ({
        focus: () => inputRef.current?.focus(),
        blur: () => inputRef.current?.blur(),
        element: inputRef.current,
      }),
      [],
    );

    // Trigger solid hold for ~300ms on interaction
    const triggerSolidHold = useCallback(() => {
      setIsSolid(true);
      if (solidTimerRef.current) {
        clearTimeout(solidTimerRef.current);
      }
      solidTimerRef.current = setTimeout(() => {
        setIsSolid(false);
      }, 300);
    }, []);

    // Update caret position & selection status from native input
    const updateCaret = useCallback(() => {
      if (!inputRef.current) return;
      const start = inputRef.current.selectionStart ?? value.length;
      const end = inputRef.current.selectionEnd ?? value.length;
      setCursorPos(start);
      setHasSelection(start !== end);
    }, [value.length]);

    // Recalculate horizontal pixel offset using the hidden measurement span, accounting for scrollLeft
    const updateOffset = useCallback(() => {
      if (!measureRef.current || !inputRef.current) return;
      const textBefore = value.slice(0, cursorPos);
      measureRef.current.textContent = textBefore;
      const width = measureRef.current.getBoundingClientRect().width;
      const scrollLeft = inputRef.current.scrollLeft || 0;
      setCursorOffset(Math.max(0, width - scrollLeft));
    }, [value, cursorPos]);

    useEffect(() => {
      updateOffset();
    }, [updateOffset]);

    // Window resize & input scroll listeners to keep caret measurement accurate across devices
    useEffect(() => {
      const handleResize = () => {
        updateOffset();
      };
      const inputEl = inputRef.current;
      const handleScroll = () => {
        updateOffset();
      };

      window.addEventListener("resize", handleResize);
      if (inputEl) {
        inputEl.addEventListener("scroll", handleScroll);
      }

      return () => {
        window.removeEventListener("resize", handleResize);
        if (inputEl) {
          inputEl.removeEventListener("scroll", handleScroll);
        }
      };
    }, [updateOffset]);

    // When value changes programmatically (e.g. history navigation)
    useEffect(() => {
      updateCaret();
      triggerSolidHold();
    }, [value, updateCaret, triggerSolidHold]);

    // Clean up timer on unmount
    useEffect(() => {
      return () => {
        if (solidTimerRef.current) {
          clearTimeout(solidTimerRef.current);
        }
      };
    }, []);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
      triggerSolidHold();
      requestAnimationFrame(updateCaret);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      // Keys that move the caret or change state
      const activityKeys = [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End",
        "Backspace",
        "Delete",
        "Tab",
        "Enter",
      ];
      if (activityKeys.includes(e.key) || e.key.length === 1 || e.ctrlKey || e.metaKey) {
        triggerSolidHold();
      }

      onKeyDown?.(e);
      requestAnimationFrame(updateCaret);
    };

    const handleKeyUp = () => {
      updateCaret();
    };

    const handleClick = () => {
      triggerSolidHold();
      updateCaret();
    };

    const handleSelect = () => {
      updateCaret();
    };

    const handleFocus = () => {
      setIsFocused(true);
      triggerSolidHold();
      updateCaret();
    };

    const handleBlur = () => {
      setIsFocused(false);
      setIsSolid(false);
      if (solidTimerRef.current) {
        clearTimeout(solidTimerRef.current);
      }
      updateCaret();
    };

    // Character currently under the block cursor
    const charUnderCursor = cursorPos < value.length ? value[cursorPos] : "";

    return (
      <div className={`relative flex min-w-0 flex-1 items-center font-mono text-xs leading-5 sm:text-sm sm:leading-6 md:text-base md:leading-7 ${className}`}>
        {/* Hidden measurement span with exact same font metrics */}
        <span
          ref={measureRef}
          aria-hidden="true"
          className="invisible absolute left-0 top-0 pointer-events-none whitespace-pre font-mono text-xs leading-5 sm:text-sm sm:leading-6 md:text-base md:leading-7 select-none"
        />

        {/* Native accessible input (Source of Truth) */}
        <input
          ref={inputRef}
          id={id}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onClick={handleClick}
          onSelect={handleSelect}
          onFocus={handleFocus}
          onBlur={handleBlur}
          autoFocus={autoFocus}
          disabled={disabled}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label={ariaLabel}
          className="w-full bg-transparent text-text caret-transparent outline-none border-none p-0 m-0 font-mono text-xs leading-5 sm:text-sm sm:leading-6 md:text-base md:leading-7"
          style={{
            outline: "none",
            border: "none",
            boxShadow: "none",
            caretColor: "transparent",
          }}
        />

        {/* Custom Linux-Style Block Cursor */}
        {!hasSelection && (
          <span
            aria-hidden="true"
            className={[
              "pointer-events-none absolute top-1/2 -translate-y-1/2 select-none font-mono",
              // Exact 1ch width, height matching font box, rectangular, no rounded corners
              "inline-flex items-center justify-center h-[1.25em] w-[1ch] rounded-none",
              // Focused vs Unfocused
              isFocused
                ? isSolid
                  ? "bg-green text-bg font-semibold"
                  : "bg-green text-bg font-semibold terminal-cursor-blink"
                : "border border-green bg-transparent text-text font-normal",
            ].join(" ")}
            style={{
              left: `${cursorOffset}px`,
            }}
          >
            {charUnderCursor || "\u00A0"}
          </span>
        )}
      </div>
    );
  },
);
