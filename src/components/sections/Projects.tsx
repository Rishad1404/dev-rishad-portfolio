"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Heading } from "@/components/motion/Heading";
import { projects, type Project } from "@/data/projects";

const soft = { stiffness: 140, damping: 20, mass: 0.5 };

function ProjectCard({
  project,
  index,
  deck,
}: {
  project: Project;
  index: number;
  deck: MotionValue<number>;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  const secondY = useTransform(scrollYProgress, [0, 1], ["35%", "-25%"]);

  // Cards further down the deck recede as new ones land on top.
  const last = projects.length - 1;
  const scale = useTransform(deck, [index / projects.length, 1], [1, 1 - (last - index) * 0.035]);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), soft);
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), soft);
  const discX = useSpring(
    useTransform(px, (v) => `${v * 100}%`),
    soft,
  );
  const discY = useSpring(
    useTransform(py, (v) => `${v * 100}%`),
    soft,
  );

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width);
    py.set((e.clientY - box.top) / box.height);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.li
      ref={ref}
      className="stack-card"
      style={{ "--i": index, "--s": scale } as React.ComponentProps<typeof motion.li>["style"]}
    >
      <article
        className="grid overflow-hidden rounded-[2rem] text-white lg:min-h-[38rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:rounded-[2.5rem]"
        style={{ backgroundColor: project.tone }}
      >
        <div className="flex flex-col gap-6 p-7 sm:p-10 lg:justify-between lg:p-10 xl:px-12">
          <div>
            <p className="font-medium text-white/80">{project.kind}</p>
            <h3 className="display mt-2 text-[clamp(2.4rem,3.2vw,3.25rem)]">{project.title}</h3>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-pretty">{project.summary}</p>
            <ul className="mt-5 space-y-1.5 text-white/85">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-white" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-white/80">{project.techStack.join(", ")}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-black outline-white active:scale-[0.97]"
              >
                Visit {project.title}
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 font-medium underline-offset-4 outline-white hover:underline"
              >
                <FaGithub aria-hidden /> Client code
              </a>
              <a
                href={project.serverUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center font-medium underline-offset-4 outline-white hover:underline"
              >
                Server code
              </a>
            </div>
          </div>
        </div>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="relative block min-h-64 overflow-hidden [perspective:1200px] sm:min-h-96 lg:min-h-0"
        >
          <motion.div
            style={{ y: imageY, rotateX, rotateY }}
            className="absolute top-[8%] left-7 aspect-[16/10] w-[115%] overflow-hidden rounded-xl sm:left-10 lg:top-[12%] lg:left-0 lg:w-[118%] lg:rounded-2xl"
          >
            <Image
              src={project.image}
              alt={`${project.title} home page`}
              fill
              sizes="(min-width: 1024px) 65vw, 115vw"
              className="object-cover object-top"
            />
          </motion.div>
          {project.secondImage && (
            <motion.div
              style={{ y: secondY }}
              className="absolute right-6 bottom-[6%] aspect-[16/10] w-[48%] overflow-hidden rounded-xl ring-4 lg:right-10 lg:bottom-[9%] lg:rounded-2xl"
            >
              <Image
                src={project.secondImage}
                alt={`${project.title} recipe collection`}
                fill
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="object-cover object-top"
              />
            </motion.div>
          )}
          <motion.span
            style={{ left: discX, top: discY }}
            className="disc-cursor pointer-events-none absolute -mt-14 -ml-14 grid size-28 place-items-center rounded-full bg-[#e5233b] font-semibold text-white"
          >
            Visit site
          </motion.span>
        </a>
      </article>
    </motion.li>
  );
}

export function Projects() {
  const deckRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: deckRef, offset: ["start start", "end end"] });

  return (
    <section id="projects" className="shell pt-28 pb-24 lg:pt-40 lg:pb-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
        <Heading className="text-[clamp(2.75rem,7.5vw,7rem)]">Things I’ve shipped</Heading>
        <a
          href="https://github.com/Rishad1404?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 font-semibold underline decoration-primary decoration-2 underline-offset-8"
        >
          Everything on GitHub <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
      <ol ref={deckRef} className="space-y-6 lg:space-y-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} deck={scrollYProgress} />
        ))}
      </ol>
    </section>
  );
}
