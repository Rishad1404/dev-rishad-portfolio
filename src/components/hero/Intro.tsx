"use client";

import { useEffect, useRef } from "react";
import { Signature } from "@/components/motion/Signature";
import { finishIntro, isIntroPlaying } from "@/components/hero/intro-state";

const WRITE_SECONDS = 1.5;
const FLIGHT_MS = 1150;
const EASE = "cubic-bezier(0.7, 0, 0.15, 1)";

/**
 * The opening: the name is signed, then the signature flies to the header while
 * the dot of its i swells into the sun behind the portrait.
 */
export function Intro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const sun = sunRef.current;
    if (!root || !sun || !isIntroPlaying()) return;

    let over = false;
    const finish = () => {
      if (over) return;
      over = true;
      document.body.style.overflow = "";
      finishIntro();
    };

    const fly = () => {
      const signature = root.querySelector<SVGElement>(".signature");
      const dot = signature?.querySelector("[data-dot]");
      const logo = document.querySelector("header .signature");
      const disc = document.querySelector(".hero-disc");
      if (!signature || !dot || !logo || !disc) return finish();

      const from = signature.getBoundingClientRect();
      const to = logo.getBoundingClientRect();
      const small = dot.getBoundingClientRect();
      const big = disc.getBoundingClientRect();
      const timing: KeyframeAnimationOptions = { duration: FLIGHT_MS, easing: EASE, fill: "forwards" };

      Object.assign(sun.style, {
        left: `${big.left}px`,
        top: `${big.top}px`,
        width: `${big.width}px`,
        height: `${big.height}px`,
        visibility: "visible",
      });
      dot.setAttribute("visibility", "hidden");

      const dx = small.left + small.width / 2 - (big.left + big.width / 2);
      const dy = small.top + small.height / 2 - (big.top + big.height / 2);
      const flight = sun.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${small.width / big.width})` },
          { transform: "none" },
        ],
        timing,
      );
      signature.animate(
        [
          { transform: "none" },
          {
            transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`,
          },
        ],
        timing,
      );
      root.querySelector("[data-veil]")?.animate([{ opacity: 1 }, { opacity: 0 }], timing);
      flight.finished.then(finish, finish);
    };

    document.body.style.overflow = "hidden";
    const timer = setTimeout(fly, WRITE_SECONDS * 1000 + 450);
    window.addEventListener("keydown", finish);
    root.addEventListener("pointerdown", finish);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", finish);
      root.removeEventListener("pointerdown", finish);
    };
  }, []);

  return (
    <div ref={rootRef} className="intro fixed inset-0 z-100 place-items-center" aria-hidden>
      <div data-veil className="absolute inset-0 bg-background" />
      <div ref={sunRef} className="invisible absolute rounded-full bg-disc" />
      <Signature
        duration={WRITE_SECONDS}
        delay={0.15}
        className="relative w-[min(78vw,46rem)] origin-top-left"
      />
    </div>
  );
}
