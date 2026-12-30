"use client";

import { useEffect, useRef } from "react";

const LINES = ["Rishad", "Islam"];
const REST = 0.25;

/** Letters widen along the font's own width axis as the pointer nears them. */
export function StretchName() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = ref.current;
    if (!heading || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches)
      return;

    const letters = Array.from(heading.querySelectorAll<HTMLElement>("[data-letter]"));
    const current = letters.map(() => REST);
    const target = letters.map(() => REST);
    let frame = 0;

    const tick = () => {
      frame = 0;
      let moving = false;
      letters.forEach((letter, i) => {
        const delta = target[i] - current[i];
        if (Math.abs(delta) < 0.004) return;
        current[i] += delta * 0.14;
        letter.style.setProperty("--w", current[i].toFixed(3));
        moving = true;
      });
      if (moving) frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const boxes = letters.map((letter) => letter.getBoundingClientRect());
      boxes.forEach((box, i) => {
        const distance = Math.hypot(
          e.clientX - (box.left + box.width / 2),
          e.clientY - (box.top + box.height / 2),
        );
        const near = Math.max(0, 1 - distance / (box.height * 1.3));
        target[i] = near > 0 ? near : 0;
      });
      start();
    };
    const onLeave = () => {
      target.fill(REST);
      start();
    };
    heading.addEventListener("pointermove", onMove);
    heading.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      heading.removeEventListener("pointermove", onMove);
      heading.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <h1 ref={ref} className="hero-name w-fit" aria-label="Rishad Islam">
      {LINES.map((line, l) => (
        <span key={line} className="hero-line" aria-hidden>
          <span style={{ animationDelay: `${0.1 + l * 0.12}s` }}>
            {Array.from(line).map((char, i) => (
              <span key={i} data-letter className="hero-letter">
                {char}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}
