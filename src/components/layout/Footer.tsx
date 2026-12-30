"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Signature } from "@/components/motion/Signature";

/** The day ends here: the disc sets behind the signature as the page runs out. */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const signed = useInView(ref, { once: true, amount: 0.65 });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "38%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t">
      <motion.div
        aria-hidden
        style={{ y, x: "-50%" }}
        className="absolute top-[12%] left-1/2 aspect-square w-[min(78vw,46rem)] rounded-full bg-[#e5233b]"
      />
      <div className="relative flex min-h-[105vw] flex-col justify-end lg:min-h-[44rem]">
        <Signature
          play={signed}
          duration={2.4}
          className="mx-auto w-[min(86vw,70rem)]"
          dotClassName="fill-foreground"
        />
        <div className="mt-[7vw] bg-foreground text-background">
          <div className="shell flex min-h-20 flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4">
            <p>© {new Date().getFullYear()} Md. Rishad Islam. Designed and built in Dinajpur.</p>
            <a href="#home" className="inline-flex h-11 items-center gap-2 font-semibold">
              Back to top <ArrowUp className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
