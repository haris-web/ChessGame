"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";

let lenis: Lenis | null = null;

/** Scrolls to an element or y offset, smoothly unless the visitor prefers reduced motion. */
export function scrollToTarget(target: string | number | HTMLElement) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : -72 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView({ block: "start" });
}

/**
 * Smooth scrolling (Lenis) and site-wide Motion settings. Lenis is not started
 * when the visitor prefers reduced motion, and stops if that changes.
 */
export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      if (query.matches || lenis) return;
      lenis = new Lenis({
        autoRaf: true,
        anchors: { offset: -72 },
        lerp: 0.11,
        wheelMultiplier: 0.95,
      });
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };
    const onChange = () => (query.matches ? stop() : start());
    start();
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
