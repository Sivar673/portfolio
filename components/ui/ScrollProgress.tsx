"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin arc-cyan line along the bottom of the navbar showing read progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent shadow-[0_0_8px_rgb(var(--accent))]"
    />
  );
}
