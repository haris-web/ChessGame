"use client";

import { motion } from "motion/react";

import { evalLabel, winPercent, type Evaluation } from "@/lib/analysis";
import { EASE } from "@/lib/motion";

/**
 * Vertical evaluation bar, White at the bottom. The white share is drawn with
 * scaleY (transform only) and eases to each new evaluation.
 */
export function EvalBar({
  evaluation,
  className = "",
}: {
  evaluation: Evaluation;
  className?: string;
}) {
  const white = winPercent(evaluation) / 100;
  const label = evalLabel(evaluation);
  const whiteAhead = white >= 0.5;
  return (
    <div
      className={`relative w-7 overflow-hidden rounded-[5px] bg-[#2E3431] ring-1 ring-black/30 ${className}`}
      role="meter"
      aria-label="Evaluation"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(white * 100)}
      aria-valuetext={`${label} (${whiteAhead ? "White" : "Black"} is better)`}
    >
      <motion.div
        className="absolute inset-0 origin-bottom bg-[#ECEAE4]"
        initial={false}
        animate={{ scaleY: white }}
        transition={{ duration: 0.9, ease: EASE }}
      />
      <span
        className={`tabular absolute inset-x-0 text-center text-[0.62rem] font-semibold ${
          whiteAhead ? "bottom-1.5 text-[#2E3431]" : "top-1.5 text-[#ECEAE4]"
        }`}
        aria-hidden="true"
      >
        {label}
      </span>
    </div>
  );
}
