"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId } from "react";

import { winPercent, type Classification, type Evaluation } from "@/lib/analysis";
import { EASE } from "@/lib/motion";

import { CLASS_INFO } from "./ClassificationBadge";

const W = 320;
const H = 96;

/**
 * Win % across the game as an area chart. It reveals up to the current ply by
 * scaling a clip rectangle (transform only); notable moves get markers.
 */
export function EvalGraph({
  evals,
  classifications,
  ply,
  className = "",
}: {
  evals: Evaluation[];
  classifications: Classification[];
  ply: number;
  className?: string;
}) {
  const clip = useId().replace(/:/g, "");
  const n = evals.length - 1;
  const pts = evals.map((e, i) => ({ x: (i / n) * W, y: H - (winPercent(e) / 100) * H }));
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  const notable = classifications
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => c === "inaccuracy" || c === "mistake" || c === "blunder");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`w-full overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clip}>
          <motion.rect
            x={0}
            y={-10}
            width={W}
            height={H + 20}
            style={{ originX: 0 }}
            initial={false}
            animate={{ scaleX: Math.max(0.001, ply / n) }}
            transition={{ duration: 0.9, ease: EASE }}
          />
        </clipPath>
      </defs>
      <rect x={0} y={0} width={W} height={H} rx={4} fill="#2E3431" />
      <line
        x1={0}
        x2={W}
        y1={H / 2}
        y2={H / 2}
        stroke="rgba(236,234,228,0.18)"
        strokeDasharray="3 4"
      />
      <g clipPath={`url(#${clip})`}>
        <path d={area} fill="#ECEAE4" />
        <path d={line} fill="none" stroke="#5DB592" strokeWidth={1.5} />
      </g>
      <AnimatePresence>
        {notable
          .filter(({ i }) => i < ply)
          .map(({ c, i }) => (
            <motion.circle
              key={i}
              cx={pts[i + 1].x}
              cy={pts[i + 1].y}
              r={4.5}
              fill={CLASS_INFO[c].color}
              stroke="#111413"
              strokeWidth={1.5}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              style={{ originX: "50%", originY: "50%", transformBox: "fill-box" }}
            />
          ))}
      </AnimatePresence>
    </svg>
  );
}
