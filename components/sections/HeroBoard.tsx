"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";

import { AnimatedBoard } from "@/components/chess/AnimatedBoard";
import type { BoardArrow } from "@/components/chess/Arrow";
import { MoveTicker } from "@/components/chess/MoveTicker";
import type { Frame } from "@/lib/chess";
import { OPERA_FRAMES, OPERA_GAME, OPERA_KEY_MOVES } from "@/lib/games";
import { useCalmMotion } from "@/lib/hooks";
import { EASE } from "@/lib/motion";

/** Arrows announce each key move one beat before it is played. */
const ARROWS: Record<number, BoardArrow[]> = Object.fromEntries(
  OPERA_KEY_MOVES.map((i) => {
    const next = OPERA_FRAMES[i + 1].move!;
    return [i, [{ from: next.from, to: next.to, tone: "jade" as const }]];
  }),
);
const HOLDS: Record<number, number> = Object.fromEntries(OPERA_KEY_MOVES.map((i) => [i, 700]));

function CheckmateLabel({ frame }: { frame: Frame }) {
  return (
    <AnimatePresence>
      {frame.mate && (
        <motion.div
          key="mate"
          className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.35),transparent)]"
            initial={{ x: "0%" }}
            animate={{ x: "400%" }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
          />
          <motion.span
            className="font-display rounded-full bg-[#111413]/85 px-6 py-2 text-[clamp(1.4rem,4vw,2.2rem)] italic text-[#5DB592] shadow-[0_10px_40px_rgba(0,0,0,0.5)] ring-1 ring-[#5DB592]/50"
            initial={{ scale: 0.85, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
          >
            Checkmate
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function HeroBoard() {
  const reduce = useCalmMotion();
  const [ply, setPly] = useState(0);
  const [tilt, setTilt] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 90, damping: 18, mass: 0.6 });
  const sry = useSpring(ry, { stiffness: 90, damping: 18, mass: 0.6 });

  useEffect(() => {
    const q = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const update = () => setTilt(q.matches && !reduce);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, [reduce]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-py * 12);
    ry.set(px * 12);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className="relative" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* soft light behind the board */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[18%] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
      />
      {/* Layers, outermost first: pointer tilt, fixed 3D tilt (desktop), entrance. */}
      <div className="[perspective:1600px]">
        <motion.div
          style={{ rotateX: srx, rotateY: sry }}
          className="[transform-style:preserve-3d]"
        >
          <div className="relative [transform-style:preserve-3d] lg:[transform:rotateX(18deg)_rotateZ(-6deg)]">
            <motion.div
              className="rounded-[10px] bg-[#232826] p-[2.2%] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(93,181,146,0.25)]"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
            >
              <AnimatedBoard
                frames={OPERA_FRAMES}
                autoplay
                loop
                speed={1200}
                holds={HOLDS}
                endHold={3000}
                arrows={ARROWS}
                entrance
                coordinates
                onMove={(p) => setPly(p)}
                label={`The Opera Game, ${OPERA_GAME.white} against ${OPERA_GAME.black}, ${OPERA_GAME.place}, playing move by move and ending in checkmate.`}
                overlay={(frame) => <CheckmateLabel frame={frame} />}
                bare
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="relative mt-8 lg:mt-12">
        <MoveTicker moves={OPERA_GAME.moves} ply={ply} />
        <p className="mt-2 px-4 text-[0.9rem] text-muted">
          {OPERA_GAME.white} vs {OPERA_GAME.black}, {OPERA_GAME.place}
        </p>
      </div>
    </div>
  );
}
