import type { Transition, Variants } from "motion/react";

/** The site's one easing curve: a long, calm ease-out. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.4,
  base: 0.6,
  slow: 0.9,
} as const;

export const reveal: Transition = { duration: DURATION.slow, ease: EASE };

export const spring = { type: "spring", stiffness: 260, damping: 26, mass: 0.6 } as const;
export const softSpring = { type: "spring", stiffness: 120, damping: 20, mass: 0.8 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: reveal },
};

export const stagger = (step = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Viewport settings for one-time scroll reveals. */
export const ONCE = { once: true, margin: "0px 0px -12% 0px" } as const;
