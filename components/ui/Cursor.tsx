"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

const INTERACTIVE = 'a, button, [role="button"], input, label, summary, [data-cursor="grow"]';

/**
 * A small jade dot that follows a fine pointer and grows over interactive
 * elements. Not rendered on touch devices or with reduced motion. The system
 * cursor stays visible: this only adds emphasis.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [grow, setGrow] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
      setGrow(Boolean(target));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] -ml-[5px] -mt-[5px] h-[10px] w-[10px] rounded-full bg-jade mix-blend-difference"
      style={{ x: sx, y: sy }}
      animate={{ scale: grow ? 3.4 : 1, opacity: visible ? (grow ? 0.55 : 0.9) : 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
    />
  );
}
