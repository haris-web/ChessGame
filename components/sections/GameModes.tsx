"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { AnimatedBoard } from "@/components/chess/AnimatedBoard";
import { Container } from "@/components/ui/Container";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCalmMotion, useTicker } from "@/lib/hooks";
import { LEVELS } from "@/lib/levels";
import { LOOP_FRAMES } from "@/lib/games";
import { EASE, ONCE } from "@/lib/motion";

const LOOP_LAST = LOOP_FRAMES.length - 1;

/** Shared card shell: lifts 4 px and brightens on hover, and reports hover/in-view to its demo. */
function ModeCard({
  id,
  title,
  body,
  className = "",
  demo,
  order = 0,
}: {
  /** Position in the grid, for the staggered entrance. */
  order?: number;
  id?: string;
  title: string;
  body: ReactNode;
  className?: string;
  demo: (state: { active: boolean; fast: boolean }) => ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "100px 0px" });
  const calm = useCalmMotion();
  const [hover, setHover] = useState(false);
  return (
    <motion.article
      id={id}
      ref={ref}
      aria-labelledby={id ? `${id}-title` : undefined}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, ease: EASE, delay: order * 0.1 },
      }}
      viewport={ONCE}
      whileHover={{ y: -4, transition: { duration: 0.4, ease: EASE } }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`group relative flex flex-col overflow-hidden rounded-[1.4rem] bg-surface ring-1 ring-inset ring-hairline transition-[box-shadow] duration-500 hover:ring-hairline-strong ${className}`}
    >
      <div className="relative flex min-h-[19rem] flex-1 items-center justify-center overflow-hidden border-b border-hairline bg-[radial-gradient(70%_80%_at_50%_45%,var(--raised),transparent)] px-6 py-10">
        {demo({ active: inView && !calm, fast: hover })}
      </div>
      <div className="p-6 sm:p-8">
        <h3
          id={id ? `${id}-title` : undefined}
          className="font-display text-[1.75rem] leading-tight text-ivory"
        >
          {title}
        </h3>
        <div className="mt-2 max-w-[30rem] text-muted">{body}</div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ vs Computer */

function ComputerDemo({ active, fast }: { active: boolean; fast: boolean }) {
  const tick = useTicker(fast ? 650 : 1300, active);
  const ply = active ? tick % (LOOP_LAST + 1) : LOOP_LAST;
  const level = Math.min(7, Math.floor((ply / (LOOP_LAST + 1)) * 8));
  const botToMove = ply % 2 === 1;
  return (
    <div className="flex w-full max-w-[22rem] flex-col items-center gap-6" aria-hidden="true">
      <div className="relative w-full max-w-[15rem]">
        <AnimatedBoard frames={LOOP_FRAMES} ply={ply} speed={fast ? 700 : 1300} label="" />
        <AnimatePresence>
          {botToMove && active && (
            <motion.span
              key={ply}
              className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-jade"
              initial={{ scale: 0.6, opacity: 0.9 }}
              animate={{ scale: [0.6, 1.6], opacity: [0.9, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-jade" />
      </div>
      <div className="w-full">
        <div className="flex items-baseline justify-between text-[0.9rem]">
          <span className="text-muted">Level {level + 1}</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={level}
              className="font-display text-[1.15rem] text-ivory"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {LEVELS[level].name}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="relative mt-2.5 h-1.5 rounded-full bg-hairline">
          <motion.div
            className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-jade/60"
            animate={{ scaleX: (level + 1) / 8 }}
            transition={{ duration: 0.7, ease: EASE }}
          />
          <div className="absolute inset-y-0 left-2 right-2">
            <motion.div
              className="absolute inset-y-0 left-0 w-full"
              animate={{ x: `${(level / 7) * 100}%` }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <span className="absolute -left-2 -top-[5px] h-4 w-4 rounded-full bg-ivory shadow-[0_2px_8px_rgba(0,0,0,0.4)]" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ vs Friend */

function FriendDemo({ active, fast }: { active: boolean; fast: boolean }) {
  const tick = useTicker(fast ? 900 : 1700, active);
  const ply = active ? tick % (LOOP_LAST + 1) : 0;
  return (
    <div aria-hidden="true" className="[perspective:900px]">
      <motion.div
        animate={{ rotate: ply * 180 }}
        transition={{ duration: fast ? 0.55 : 0.9, ease: EASE, delay: 0.35 }}
      >
        <PhoneFrame className="w-[8.5rem]">
          <div className="flex h-full flex-col justify-center px-2">
            <AnimatedBoard frames={LOOP_FRAMES} ply={ply} speed={900} bare label="" />
          </div>
        </PhoneFrame>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ Wi-Fi */

/** Points along a quadratic curve between the phones, in a 100 × 40 viewBox. */
function arc(fromLeft: boolean) {
  const a = fromLeft ? { x: 22, y: 20 } : { x: 78, y: 20 };
  const b = fromLeft ? { x: 78, y: 20 } : { x: 22, y: 20 };
  const c = { x: 50, y: -4 };
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    xs.push((1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t ** 2 * b.x);
    ys.push((1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t ** 2 * b.y);
  }
  return { xs, ys, start: a };
}

function WifiDemo({ active, fast }: { active: boolean; fast: boolean }) {
  const travel = fast ? 0.55 : 0.9;
  const tick = useTicker(fast ? 1100 : 2000, active);
  const ply = active ? (tick % LOOP_LAST) + 1 : LOOP_LAST;
  const [arrived, setArrived] = useState(ply);
  useEffect(() => {
    const id = setTimeout(() => setArrived(ply), travel * 1000);
    return () => clearTimeout(id);
  }, [ply, travel]);
  const whiteMoved = ply % 2 === 1;
  const left = whiteMoved ? ply : arrived;
  const right = whiteMoved ? arrived : ply;
  const path = arc(whiteMoved);

  return (
    <div className="relative w-full max-w-[34rem]" aria-hidden="true">
      <div className="flex items-center justify-between">
        <PhoneFrame className="w-[7.5rem] sm:w-[9rem]">
          <div className="flex h-full flex-col justify-center px-1.5">
            <AnimatedBoard frames={LOOP_FRAMES} ply={left} bare label="" />
          </div>
        </PhoneFrame>
        <PhoneFrame className="w-[7.5rem] sm:w-[9rem]">
          <div className="flex h-full flex-col justify-center px-1.5">
            <AnimatedBoard frames={LOOP_FRAMES} ply={right} orientation="b" bare label="" />
          </div>
        </PhoneFrame>
      </div>
      <svg
        viewBox="0 0 100 40"
        className="pointer-events-none absolute inset-x-0 top-1/2 w-full -translate-y-1/2 overflow-visible"
      >
        <path
          d="M22 20 Q50 -4 78 20"
          fill="none"
          stroke="rgba(93,181,146,0.4)"
          strokeWidth={0.4}
          strokeDasharray="1.2 1.6"
        />
        {active && (
          <g key={`rings-${ply}`}>
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx={path.start.x}
                cy={path.start.y}
                r={4}
                fill="none"
                stroke="#5DB592"
                strokeWidth={0.35}
                initial={{ scale: 0.4, opacity: 0.8 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 1.1, delay: i * 0.18, ease: "easeOut" }}
                style={{ transformBox: "fill-box", originX: "50%", originY: "50%" }}
              />
            ))}
            <motion.circle
              r={1.6}
              cx={0}
              cy={0}
              fill="#BDE6D3"
              style={{ filter: "drop-shadow(0 0 1.6px #5DB592)" }}
              initial={{ x: path.xs[0], y: path.ys[0], opacity: 0 }}
              animate={{ x: path.xs, y: path.ys, opacity: [0, 1, 1, 1, 0] }}
              transition={{ duration: travel, ease: "easeInOut" }}
            />
          </g>
        )}
      </svg>
    </div>
  );
}

export function GameModes() {
  return (
    <section id="features" aria-labelledby="modes-title" className="relative py-24 lg:py-36">
      <Container>
        <SectionHeading id="modes-title" title="Three ways to play">
          <p>
            Against the engine, across the table, or across the room. No account and no internet
            needed for any of them.
          </p>
        </SectionHeading>
        <div className="mt-14 grid gap-5 lg:mt-20 grid-cols-[minmax(0,1fr)] lg:grid-cols-12">
          <ModeCard
            className="lg:col-span-7"
            title="Play vs Computer"
            body={
              <p>
                Stockfish with 8 levels, from Beginner to Master. Play White, Black or let the app
                pick at random.
              </p>
            }
            demo={(s) => <ComputerDemo {...s} />}
          />
          <ModeCard
            className="lg:col-span-5"
            order={1}
            title="Play vs Friend"
            body={
              <p>
                Pass-and-play on one phone. Turn on auto-flip and the board turns to face whoever is
                to move.
              </p>
            }
            demo={(s) => <FriendDemo {...s} />}
          />
          <ModeCard
            id="wifi"
            className="lg:col-span-12"
            order={2}
            title="Play on Wi-Fi"
            body={
              <p>
                Challenge a player nearby on the same Wi-Fi network or phone hotspot. Moves go
                straight from one phone to the other, with no internet and no server.
              </p>
            }
            demo={(s) => <WifiDemo {...s} />}
          />
        </div>
      </Container>
    </section>
  );
}
