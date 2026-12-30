"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** A section title whose letters rise out of the line, one after another. */
export function Heading({ children, className }: { children: string; className?: string }) {
  const words = children.split(" ");
  const offsets = words.map((_, i) => words.slice(0, i).join("").length);

  return (
    <motion.h2
      aria-label={children}
      className={cn("display", className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      {words.map((word, w) => (
        <span key={w} aria-hidden>
          <span className="inline-block overflow-clip pb-[0.18em] -mb-[0.18em] pr-[0.04em] -mr-[0.04em] whitespace-nowrap">
            {Array.from(word).map((char, c) => (
              <motion.span
                key={c}
                data-reveal
                className="inline-block origin-bottom-left"
                variants={{ hidden: { y: "118%", rotate: 9 }, shown: { y: 0, rotate: 0 } }}
                transition={{ duration: 0.9, delay: (offsets[w] + c) * 0.026, ease: [0.16, 1, 0.3, 1] }}
              >
                {char}
              </motion.span>
            ))}
          </span>
          {w < words.length - 1 && " "}
        </span>
      ))}
    </motion.h2>
  );
}
