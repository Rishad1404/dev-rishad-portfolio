"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const spring = { stiffness: 220, damping: 18, mass: 0.4 };

/** Leans its child toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  return (
    <motion.span
      className="inline-block"
      style={{ x: useSpring(x, spring), y: useSpring(y, spring) }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType === "touch") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * strength);
        y.set((e.clientY - box.top - box.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}
