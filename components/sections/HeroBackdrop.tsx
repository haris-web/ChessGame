"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** A faint, oversized chessboard pattern that drifts slower than the page. */
export function HeroBackdrop() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 180]);
  return (
    <motion.div
      aria-hidden="true"
      className="board-pattern pointer-events-none absolute inset-x-0 -top-24 h-[130%] [mask-image:radial-gradient(ellipse_70%_60%_at_65%_40%,black,transparent)]"
      style={{ y }}
    />
  );
}
