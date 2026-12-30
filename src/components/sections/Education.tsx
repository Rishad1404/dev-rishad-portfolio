"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Heading } from "@/components/motion/Heading";
import { Reveal } from "@/components/motion/Reveal";
import { education } from "@/data/education";

/** Height of the rising path at x (0 to 1), in viewBox units. */
const heightAt = (x: number) => 230 - 200 * Math.sin((x * Math.PI) / 2);
const PATH = Array.from({ length: 61 }, (_, i) => {
  const x = i / 60;
  return `${i ? "L" : "M"}${(x * 1200).toFixed(1)} ${heightAt(x).toFixed(1)}`;
}).join(" ");

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.75"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const x = useTransform(progress, [0, 1], [0.03, 0.8]);
  const cx = useTransform(x, (v) => v * 1200);
  const cy = useTransform(x, heightAt);
  const steps = [...education].reverse();

  return (
    <section id="education" className="shell py-24 lg:py-32">
      <Heading className="text-[clamp(2.75rem,7.5vw,7rem)]">Still climbing</Heading>

      <div ref={ref} className="mt-10 lg:mt-14">
        <svg viewBox="0 -10 1200 260" className="w-full overflow-visible" aria-hidden>
          <path d={PATH} fill="none" stroke="var(--border)" strokeWidth="2" />
          <motion.path
            d={PATH}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            style={{ pathLength: x }}
          />
          <motion.circle cx={cx} cy={cy} r="30" fill="var(--disc)" />
        </svg>

        <ol className="mt-8 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {steps.map((item, i) => (
            <li key={item.id}>
              <Reveal delay={i * 0.12}>
                <p className="flex items-baseline justify-between gap-4 border-t-2 border-foreground pt-4 font-semibold">
                  <span className="tabular-nums">{item.period}</span>
                  <span className={item.status === "ongoing" ? "text-primary" : undefined}>
                    {item.result}
                  </span>
                </p>
                <h3 className="mt-5 text-2xl leading-tight font-bold tracking-tight text-balance">
                  {item.degree}
                </h3>
                <p className="mt-2 text-muted-foreground">{item.institution}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mt-20 grid gap-6 rounded-[2rem] bg-card p-7 sm:p-10 lg:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-12 lg:p-14">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">B.Sc. thesis</h3>
          <p className="mt-2 text-muted-foreground">Submitted to ECCE 2027</p>
        </div>
        <div>
          <p className="text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-pretty">
            Teaching machines to find narrowed heart arteries in X&#8209;ray angiograms.
          </p>
          <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-muted-foreground">
            Automated Coronary Artery Stenosis Localization in Coronary Angiographic Images: A Comparative
            Evaluation of YOLOv11, Faster R-CNN and RF-DETR with CLAHE Preprocessing
          </p>
        </div>
      </Reveal>
    </section>
  );
}
