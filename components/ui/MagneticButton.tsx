"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { AnchorHTMLAttributes, PointerEvent, ReactNode } from "react";

import { buttonClass } from "./Button";

/**
 * A primary CTA that leans slightly toward a fine pointer (max 8 px), springing
 * back on leave. Touch and reduced-motion visitors get a normal link.
 */
export function MagneticButton({
  children,
  className = "",
  variant = "primary",
  href,
  ...rest
}: Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
> & {
  children: ReactNode;
  variant?: "primary" | "quiet";
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    x.set(dx * 8);
    y.set(dy * 6);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      className={buttonClass(variant, className)}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileTap={{ scale: 0.97 }}
      data-cursor="grow"
      {...rest}
    >
      {children}
    </motion.a>
  );
}
