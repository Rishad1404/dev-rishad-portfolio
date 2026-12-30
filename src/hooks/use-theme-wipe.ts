"use client";

import { useCallback } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";

/**
 * Switches theme with the new one growing in a circle from `origin`.
 * Falls back to an instant switch where view transitions are unsupported.
 */
export function useThemeWipe() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  const toggle = useCallback(
    (origin?: Element | null) => {
      const next = resolvedTheme === "dark" ? "light" : "dark";
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!document.startViewTransition || reduced) {
        setTheme(next);
        return;
      }

      const box = origin?.getBoundingClientRect();
      const x = box ? box.left + box.width / 2 : window.innerWidth / 2;
      const y = box ? box.top + box.height / 2 : 0;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
        // next-themes applies the class in an effect; the snapshot needs it now.
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(next);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 800,
              easing: "cubic-bezier(0.65, 0, 0.35, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {}); // The browser skipped the animation; the theme still changed.
    },
    [resolvedTheme, setTheme]
  );

  return { isDark, mounted, toggle };
}
