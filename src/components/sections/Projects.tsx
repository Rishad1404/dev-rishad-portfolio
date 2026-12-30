"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "@/components/motion/Reveal";
import { projects, type Project } from "@/data/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  const secondY = useTransform(scrollYProgress, [0, 1], ["35%", "-25%"]);

  return (
    <li ref={ref} className="stack-card" style={{ "--i": index } as React.CSSProperties}>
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

        <div className="relative min-h-64 overflow-hidden sm:min-h-96 lg:min-h-0">
          <motion.div
            style={{ y: imageY }}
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
        </div>
      </article>
    </li>
  );
}

export function Projects() {
  return (
    <section id="projects" className="shell pt-28 pb-24 lg:pt-40 lg:pb-32">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
        <h2 className="display text-[clamp(2.75rem,7.5vw,7rem)]">Things I&apos;ve shipped</h2>
        <a
          href="https://github.com/Rishad1404?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 font-semibold underline decoration-primary decoration-2 underline-offset-8"
        >
          Everything on GitHub <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </Reveal>
      <ol className="space-y-6 lg:space-y-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </ol>
    </section>
  );
}
