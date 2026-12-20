"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

import { useCalmMotion } from "@/lib/hooks";
import { EASE, ONCE } from "@/lib/motion";

/**
 * Scroll reveals, played once as an element enters the viewport (Motion uses
 * a single IntersectionObserver for these; there are no scroll listeners).
 *
 * Kinds, chosen per content type rather than applied everywhere:
 * - up:    text blocks and cards rise a little and fade in
 * - left:  items in a list that reads left to right
 * - scale: small objects (a QR code, a phone) settle into place
 * - clip:  boards and screens are unmasked from the bottom edge up
 *
 * With reduced motion, Motion drops the transforms (MotionConfig
 * reducedMotion="user") and the clip mask is skipped, leaving a short fade.
 */
export type RevealKind = "up" | "left" | "scale" | "clip";

// The clip mask is wider than the element so shadows are never cut off.
const CLIP_HIDDEN = "inset(100% -40% -40% -40%)";
const CLIP_SHOWN = "inset(-40% -40% -40% -40%)";

function variantsFor(kind: RevealKind, calm: boolean, duration: number, delay = 0): Variants {
  const transition = { duration, ease: EASE, delay };
  switch (kind) {
    case "left":
      return { hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition } };
    case "scale":
      return { hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1, transition } };
    case "clip":
      return calm
        ? {
            // If the preference arrives after hydration, drop any mask already applied.
            hidden: { opacity: 0, clipPath: CLIP_SHOWN },
            show: {
              opacity: 1,
              clipPath: CLIP_SHOWN,
              transition: { ...transition, clipPath: { duration: 0 } },
              transitionEnd: { clipPath: "none" },
            },
          }
        : {
            hidden: { clipPath: CLIP_HIDDEN, y: 28 },
            show: {
              clipPath: CLIP_SHOWN,
              y: 0,
              transition: { duration: duration + 0.25, ease: EASE, delay },
              // The mask is removed once the reveal ends, so nothing inside
              // (drag previews, glows) can ever be cut off by it.
              transitionEnd: { clipPath: "none" },
            },
          };
    default:
      return { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition } };
  }
}

type RevealProps = {
  children: ReactNode;
  kind?: RevealKind;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "li";
};

/** One element that reveals itself on scroll. */
export function Reveal({
  children,
  kind = "up",
  delay = 0,
  duration = 0.7,
  className,
  as = "div",
}: RevealProps) {
  const calm = useCalmMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  const variants = variantsFor(kind, calm, duration, delay);
  if (kind === "clip") {
    // The viewport is watched on an unmasked wrapper: a fully masked element
    // has no visible area, so the IntersectionObserver would never fire.
    return (
      <Tag className={className} initial="hidden" whileInView="show" viewport={ONCE}>
        <motion.div variants={variants}>{children}</motion.div>
      </Tag>
    );
  }
  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={ONCE}
    >
      {children}
    </Tag>
  );
}

/**
 * A list whose items (RevealItem) appear one after another. The container
 * watches the viewport once; the items inherit its state.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol" | "dl";
}) {
  const Tag = { div: motion.div, ul: motion.ul, ol: motion.ol, dl: motion.dl }[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={ONCE}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </Tag>
  );
}

/** An item inside RevealGroup. */
export function RevealItem({
  children,
  kind = "up",
  duration = 0.6,
  className,
  as = "div",
}: Omit<RevealProps, "delay">) {
  const calm = useCalmMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag className={className} variants={variantsFor(kind, calm, duration)}>
      {children}
    </Tag>
  );
}
