"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

import { scrollToTarget } from "./Providers";

/** Appears after one and a half screens of scrolling. */
export function BackToTop() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    setShow(v > window.innerHeight * 1.5);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => {
            scrollToTarget(0);
            document.getElementById("main")?.focus({ preventScroll: true });
          }}
          className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-raised text-ivory shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] ring-1 ring-hairline-strong transition-colors hover:text-jade"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.35 }}
          aria-label="Back to top"
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" fill="none">
            <path
              d="M10 16V4m0 0-5 5m5-5 5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
