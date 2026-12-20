"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { useCalmMotion } from "@/lib/hooks";

/**
 * The soft jade light behind the download section. It grows and brightens as
 * the section scrolls into view, so the page "arrives" at the download.
 * Scroll-linked through Motion's shared scroll tracker (transform and
 * opacity only); static with reduced motion.
 */
export function ScrollGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalmMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.6, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={calm ? undefined : { scale, opacity, x: "-50%" }}
      className={`pointer-events-none absolute left-1/2 top-0 h-[38rem] w-[60rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] ${
        calm ? "-translate-x-1/2" : ""
      }`}
    />
  );
}
