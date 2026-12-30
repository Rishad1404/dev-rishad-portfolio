"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { HalftonePortrait } from "@/components/hero/HalftonePortrait";
import { Sky } from "@/components/hero/Sky";
import { StretchName } from "@/components/hero/StretchName";
import { Magnetic } from "@/components/motion/Magnetic";
import { useThemeWipe } from "@/hooks/use-theme-wipe";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { isDark, toggle } = useThemeWipe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const discY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-svh flex-col overflow-hidden pt-24 lg:justify-end lg:pt-18"
    >
      <Sky />
      <div className="shell relative z-20 pointer-events-none lg:pb-14">
        <div className="pointer-events-auto w-fit">
          <StretchName />
        </div>
        <div className="hero-in mt-7 max-w-md [animation-delay:0.45s] lg:mt-9 xl:max-w-lg">
          <p className="text-xl leading-snug font-medium text-pretty xl:text-2xl">
            Full stack developer. I build complete web products, from the database schema to the last hover
            state.
          </p>
          <div className="pointer-events-auto mt-7 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-foreground px-7 font-semibold text-background transition-transform active:scale-[0.97]"
              >
                See my work
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/resume.pdf"
                download="Md_Rishad_Islam_Resume.pdf"
                className="inline-flex h-13 items-center gap-2 rounded-full border border-foreground/30 bg-background px-7 font-semibold transition-colors hover:border-foreground active:scale-[0.97]"
              >
                <Download className="size-4" aria-hidden />
                Resume
              </a>
            </Magnetic>
            <a
              href="/cv.pdf"
              download="Md_Rishad_Islam_CV.pdf"
              className="inline-flex h-13 items-center font-semibold sm:px-3 underline decoration-primary decoration-2 underline-offset-8"
            >
              Full CV
            </a>
          </div>
        </div>
      </div>

      <div
        data-portrait-stage
        className="relative z-10 mt-auto w-full self-end lg:absolute lg:right-[max(1.5rem,calc(50vw-43rem))] lg:bottom-0 lg:mt-0 lg:w-[min(50vw,48rem,92svh)]"
      >
        <motion.div style={{ y: discY }} className="absolute inset-x-0 bottom-[4%] flex justify-center">
          <button
            type="button"
            onClick={(e) => toggle(e.currentTarget)}
            aria-label={
              isDark ? "Raise the sun: switch to light mode" : "Bring out the moon: switch to dark mode"
            }
            className="hero-disc aspect-square w-[82%] max-w-[29rem] cursor-pointer lg:max-w-none rounded-full bg-disc"
          />
        </motion.div>
        {/* Lets clicks through to the disc; pointer movement is tracked on the stage. */}
        <div className="pointer-events-none relative mx-auto mt-10 w-[94%] max-w-[34rem] lg:mt-0 lg:w-full lg:max-w-none">
          <HalftonePortrait />
        </div>
      </div>
    </section>
  );
}
