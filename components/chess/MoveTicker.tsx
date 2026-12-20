"use client";

import { motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

import { EASE } from "@/lib/motion";

/**
 * A slim horizontal strip of the game's moves in SAN. The move just played is
 * lit; the strip slides (transform only) to keep it in view.
 */
export function MoveTicker({
  moves,
  ply,
  className = "",
}: {
  moves: readonly string[];
  /** Number of moves played (0 = none). */
  ply: number;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);
  const [offset, setOffset] = useState(0);

  useLayoutEffect(() => {
    const el = items.current[Math.max(0, ply - 1)];
    const box = track.current;
    if (!el || !box) return;
    const width = box.parentElement?.clientWidth ?? 0;
    const max = Math.max(0, box.scrollWidth - width);
    const target = Math.min(max, Math.max(0, el.offsetLeft - width * 0.45));
    setOffset(ply === 0 ? 0 : target);
  }, [ply]);

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_88%,transparent)] ${className}`}
    >
      <motion.div
        ref={track}
        className="flex w-max items-baseline gap-x-3 whitespace-nowrap py-1 pl-4 pr-10"
        animate={{ x: -offset }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {moves.map((san, i) => {
          const played = i < ply;
          const current = i === ply - 1;
          return (
            <span
              key={i}
              ref={(el) => {
                items.current[i] = el;
              }}
              className={`notation text-[1.05rem] transition-[color,opacity] duration-500 ${
                current ? "text-jade" : played ? "text-ivory" : "text-muted opacity-40"
              }`}
            >
              {i % 2 === 0 && (
                <span className="mr-1 not-italic text-muted opacity-70">{i / 2 + 1}.</span>
              )}
              {san}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}
