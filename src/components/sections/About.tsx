"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { contactInfo } from "@/data/socials";

const STATEMENT =
  "I like the whole job: working out what people need, designing an interface they understand at a glance, and building the secure, scalable back end that keeps it honest.";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Dhaka",
});

function LocalTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const update = () => setTime(timeFormat.format(new Date()));
    const first = setTimeout(update, 0);
    const interval = setInterval(update, 10_000);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = STATEMENT.split(" ");

  const facts = [
    { label: "Based in", value: contactInfo.location },
    {
      label: "My time now",
      value: (
        <>
          <LocalTime /> (GMT+6)
        </>
      ),
    },
    { label: "Studying", value: "B.Sc. in CSE at BAUST" },
    { label: "Building for", value: "2+ years" },
    { label: "Speaks", value: "Bangla, English" },
  ];

  return (
    <section id="about" className="shell py-24 lg:py-40">
      <h2 className="sr-only">About me</h2>
      <p
        ref={ref}
        className="max-w-[24ch] text-[clamp(1.9rem,5.2vw,5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-pretty sm:max-w-none"
      >
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>
        ))}
      </p>
      <Reveal className="mt-16 lg:mt-24">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 text-xl font-semibold tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
