"use client";

import { AnimatePresence, motion } from "motion/react";

import { fileOf, rankOf, type Color, type Square } from "@/lib/chess";
import { EASE } from "@/lib/motion";

export interface BoardArrow {
  from: Square;
  to: Square;
  /** jade: highlights a key move; best: engine suggestion. */
  tone?: "jade" | "best";
}

const TONES = {
  jade: "rgba(232, 197, 71, 0.92)",
  best: "rgba(127, 176, 105, 0.9)",
} as const;

function centre(square: Square, orientation: Color) {
  const col = orientation === "w" ? fileOf(square) : 7 - fileOf(square);
  const row = orientation === "w" ? 7 - rankOf(square) : rankOf(square);
  return { x: col + 0.5, y: row + 0.5 };
}

/** Builds the shaft and an arrow head that stops short of the target centre. */
function arrowGeometry(from: Square, to: Square, orientation: Color) {
  const a = centre(from, orientation);
  const b = centre(to, orientation);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const head = 0.42;
  const start = { x: a.x + ux * 0.18, y: a.y + uy * 0.18 };
  const tip = { x: b.x - ux * 0.08, y: b.y - uy * 0.08 };
  const neck = { x: tip.x - ux * head, y: tip.y - uy * head };
  const half = 0.24;
  const left = { x: neck.x - uy * half, y: neck.y + ux * half };
  const right = { x: neck.x + uy * half, y: neck.y - ux * half };
  return {
    shaft: `M${start.x} ${start.y} L${neck.x} ${neck.y}`,
    head: `M${tip.x} ${tip.y} L${left.x} ${left.y} L${right.x} ${right.y} Z`,
  };
}

/** Arrows over the board; each draws in along its path. */
export function ArrowLayer({ arrows, orientation }: { arrows: BoardArrow[]; orientation: Color }) {
  return (
    <svg
      viewBox="0 0 8 8"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <AnimatePresence>
        {arrows.map((arrow) => {
          const { shaft, head } = arrowGeometry(arrow.from, arrow.to, orientation);
          const color = TONES[arrow.tone ?? "jade"];
          return (
            <motion.g
              key={`${arrow.from}${arrow.to}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
            >
              <motion.path
                d={shaft}
                stroke={color}
                strokeWidth={0.17}
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, ease: EASE }}
              />
              <motion.path
                d={head}
                fill={color}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.2 }}
              />
            </motion.g>
          );
        })}
      </AnimatePresence>
    </svg>
  );
}
