"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/data/projects";
import { keyboardRows, skillKeys } from "@/data/skills";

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

  // While the keyboard is on screen, the visitor's own keys press it.
  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      const key = e.key.toUpperCase();
      if (Object.hasOwn(skillKeys, key)) setActive(key);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView]);

  const skill = skillKeys[active];
  const usedIn = projects.filter((p) => p.techStack.includes(skill.name)).map((p) => p.title);

  return (
    <section id="skills" className="shell overflow-x-clip py-24 lg:py-32">
      <Reveal className="grid items-end gap-6 lg:grid-cols-2">
        <h2 className="display text-[clamp(2.75rem,7.5vw,7rem)]">My stack, key by key</h2>
        <p className="max-w-[44ch] text-lg text-muted-foreground lg:justify-self-end lg:text-xl">
          <span className="hidden lg:inline">Type on your keyboard, or hover the keys, </span>
          <span className="lg:hidden">Tap a key </span>
          to see what each tool is and where I have used it.
        </p>
      </Reveal>

      <div ref={ref} className="mt-12 lg:mt-16">
        <div className="mb-8 flex min-h-32 flex-wrap items-end justify-between gap-x-12 gap-y-3 lg:mb-4" aria-live="polite">
          <p className="flex items-center gap-4 text-[clamp(2rem,5vw,4.25rem)] leading-none font-bold tracking-tight">
            <skill.icon className="size-[0.85em] shrink-0 text-primary" aria-hidden />
            {skill.name}
          </p>
          <p className="min-h-12 max-w-sm text-muted-foreground">
            <span className="block font-semibold text-foreground">{skill.category}</span>
            {usedIn.length ? `Used in ${usedIn.join(", ")}` : "Part of my everyday toolkit"}
          </p>
        </div>

        <div className="keyboard flex flex-col gap-(--gap)">
          {keyboardRows.map((row, r) => (
            <div key={row} className="flex gap-(--gap)" style={{ paddingInline: `${[0, 5, 15][r]}%` }}>
              {Array.from(row).map((key) => {
                const item = skillKeys[key];
                if (!item) return <div key={key} className="keycap" data-blank aria-hidden />;
                return (
                  <button
                    key={key}
                    type="button"
                    className="keycap cursor-pointer"
                    data-active={active === key}
                    aria-label={item.name}
                    aria-pressed={active === key}
                    onPointerEnter={() => setActive(key)}
                    onFocus={() => setActive(key)}
                    onClick={() => setActive(key)}
                  >
                    <span
                      aria-hidden
                      className="absolute top-[10%] left-[12%] hidden text-[clamp(0.7rem,1vw,0.95rem)] leading-none font-semibold opacity-70 sm:block"
                    >
                      {key}
                    </span>
                    <item.icon aria-hidden className="mx-auto size-[46%] sm:size-[40%]" />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
