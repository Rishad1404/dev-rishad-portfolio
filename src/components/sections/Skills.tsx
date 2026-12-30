"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Heading } from "@/components/motion/Heading";
import { useThemeWipe } from "@/hooks/use-theme-wipe";
import { projects } from "@/data/projects";
import { keyboardRows, skillKeys } from "@/data/skills";

const NAME = "RISHAD";

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState("N");

  const reduced = useReducedMotion();
  const { toggle } = useThemeWipe();
  const touched = useRef(false);
  const typed = useRef("");

  const press = (key: string) => {
    touched.current = true;
    setActive(key);
  };

  // Every letter of the name is a tool, so the keyboard opens by typing it.
  useEffect(() => {
    if (!inView || reduced || touched.current) return;
    const timers = Array.from(NAME).map((key, i) =>
      setTimeout(
        () => {
          if (!touched.current) setActive(key);
        },
        1500 + i * 480,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [inView, reduced]);

  // While the keyboard is on screen, the visitor's own keys press it.
  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      const key = e.key.toUpperCase();
      if (!Object.hasOwn(skillKeys, key)) return;
      press(key);
      typed.current = (typed.current + key).slice(-NAME.length);
      if (typed.current === NAME) {
        typed.current = "";
        toggle(ref.current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, toggle]);

  const skill = skillKeys[active];
  const usedIn = projects.filter((p) => p.techStack.includes(skill.name)).map((p) => p.title);
  if (skill.name === "YOLO") usedIn.push("my B.Sc. thesis");

  return (
    <section id="skills" className="shell overflow-x-clip py-24 lg:py-32">
      <div className="grid items-end gap-6 lg:grid-cols-2">
        <Heading className="text-[clamp(2.75rem,7.5vw,7rem)]">My stack, key by key</Heading>
        <p className="max-w-[44ch] text-lg text-muted-foreground lg:justify-self-end lg:text-xl">
          <span className="hidden lg:inline">Type on your keyboard, or hover the keys, </span>
          <span className="lg:hidden">Tap a key </span>
          to see what each tool is and where I have used it.
          <span className="hidden lg:inline"> Then try typing my name.</span>
        </p>
      </div>

      <div ref={ref} className="mt-12 lg:mt-16">
        <div
          className="mb-8 flex min-h-32 flex-wrap items-end justify-between gap-x-12 gap-y-3 lg:mb-4"
          aria-live="polite"
        >
          <p className="flex items-center gap-4 text-[clamp(2rem,5vw,4.25rem)] leading-none font-bold tracking-tight">
            <skill.icon className="size-[0.85em] shrink-0 text-primary" aria-hidden />
            <motion.span
              key={active}
              initial={{ y: "35%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {skill.name}
            </motion.span>
          </p>
          <p className="min-h-12 max-w-sm text-muted-foreground">
            <span className="block font-semibold text-foreground">{skill.category}</span>
            {usedIn.length ? `Used in ${usedIn.join(", ")}` : "Part of my everyday toolkit"}
          </p>
        </div>

        <div className="keyboard flex flex-col gap-(--gap)">
          {keyboardRows.map((row, r) => (
            <div key={row} className="flex gap-(--gap)" style={{ paddingInline: `${[0, 5, 15][r]}%` }}>
              {Array.from(row).map((key, k) => {
                const item = skillKeys[key];
                return (
                  <motion.div
                    key={key}
                    data-reveal
                    className="key-slot"
                    initial={{ opacity: 0, y: -70 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 17, delay: k * 0.045 + r * 0.09 }}
                  >
                    {item ? (
                      <button
                        type="button"
                        className="keycap cursor-pointer"
                        data-active={active === key}
                        aria-label={item.name}
                        aria-pressed={active === key}
                        onPointerEnter={() => press(key)}
                        onFocus={() => press(key)}
                        onClick={() => press(key)}
                      >
                        <span
                          aria-hidden
                          className="absolute top-[10%] left-[12%] hidden text-[clamp(0.7rem,1vw,0.95rem)] leading-none font-semibold opacity-70 sm:block"
                        >
                          {key}
                        </span>
                        <item.icon aria-hidden className="mx-auto size-[46%] sm:size-[40%]" />
                      </button>
                    ) : (
                      <div className="keycap" data-blank aria-hidden />
                    )}
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
