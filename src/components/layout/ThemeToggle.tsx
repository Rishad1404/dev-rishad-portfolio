"use client";

import { useThemeWipe } from "@/hooks/use-theme-wipe";

/** A sun by day; a second disc slides over it to make a crescent by night. */
export function ThemeToggle() {
  const { isDark, toggle } = useThemeWipe();

  return (
    <button
      type="button"
      onClick={(e) => toggle(e.currentTarget)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid size-11 cursor-pointer place-items-center rounded-full border transition-colors hover:bg-muted"
    >
      <span className="relative size-5 overflow-hidden rounded-full bg-disc" aria-hidden>
        <span className="absolute inset-0 translate-x-full -translate-y-full rounded-full bg-background transition-transform duration-500 dark:translate-x-[35%] dark:-translate-y-[25%]" />
      </span>
    </button>
  );
}
