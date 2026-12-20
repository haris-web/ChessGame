"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

import { AnimatedBoard } from "@/components/chess/AnimatedBoard";
import type { BoardArrow } from "@/components/chess/Arrow";
import { Container } from "@/components/ui/Container";
import { moveNumberLabel } from "@/lib/chess";
import { STORY_FRAMES, STORY_MILESTONES } from "@/lib/games";
import { useCalmMotion } from "@/lib/hooks";
import { EASE } from "@/lib/motion";

const LAST = STORY_FRAMES.length - 1;
/** Moves are scrubbed over the first 80% of the section; the rest holds the final caption. */
const MOVES_SHARE = 0.8;

interface Chapter {
  title: string;
  body: string;
  /** Frame shown in the reduced-motion version. */
  still: number;
}

const CHAPTERS: Chapter[] = [
  {
    title: "Every rule, exactly right",
    body: "Castling on both sides, checks, pins and checkmate are all handled by a full rules engine. If a move is illegal, the app won't let you play it.",
    still: STORY_MILESTONES.castling,
  },
  {
    title: "En passant, promotion, every draw rule",
    body: "Capture en passant, promote to any piece, and get draws by stalemate, threefold repetition, the fifty-move rule or insufficient material, exactly as the rules say.",
    still: STORY_MILESTONES.promotion,
  },
  {
    title: "Clocks for every pace",
    body: "Bullet, Blitz, Rapid and Classical presets, or set your own time and increment.",
    still: STORY_MILESTONES.blackCastles,
  },
  {
    title: "Play anywhere, offline",
    body: "The engine, analysis and puzzles all run on your phone. Turn on airplane mode and keep playing.",
    still: LAST,
  },
];

function chapterFor(ply: number, progress: number) {
  if (progress > MOVES_SHARE + 0.02) return 3;
  if (ply <= 8) return 0;
  if (ply <= 16) return 1;
  return 2;
}

/** Highlights the special move of each milestone while the board is on it. */
const STORY_ARROWS: Record<number, BoardArrow[]> = {
  [STORY_MILESTONES.enPassant - 1]: [{ from: "e5", to: "d6" }],
  [STORY_MILESTONES.promotion - 1]: [{ from: "c7", to: "d8" }],
};

function formatClock(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** An illustrative 3 + 2 clock driven by the scroll position. */
function StoryClock({ ply }: { ply: number }) {
  const whiteMoves = Math.ceil(ply / 2);
  const blackMoves = Math.floor(ply / 2);
  const white = 180 - whiteMoves * 7.4 + whiteMoves * 2;
  const black = 180 - blackMoves * 9.1 + blackMoves * 2;
  const whiteToMove = ply % 2 === 0;
  const face = (label: string, value: number, active: boolean) => (
    <div
      className={`flex flex-1 items-baseline justify-between rounded-xl px-4 py-3 transition-colors duration-500 ${
        active ? "bg-ivory text-ink" : "bg-raised text-muted"
      }`}
    >
      <span className="text-[0.85rem]">{label}</span>
      <span className="tabular text-[1.6rem] font-semibold tracking-tight">
        {formatClock(value)}
      </span>
    </div>
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="mt-6 max-w-[22rem]"
      aria-hidden="true"
    >
      <div className="flex gap-2">
        {face("White", white, whiteToMove)}
        {face("Black", black, !whiteToMove)}
      </div>
      <p className="mt-2 text-[0.85rem] text-muted">Blitz 3 + 2</p>
    </motion.div>
  );
}

function AirplaneToggle() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="mt-6 inline-flex items-center gap-3 rounded-full bg-raised py-2 pl-3 pr-2 text-[0.95rem]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-jade" fill="currentColor">
        <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
      </svg>
      Airplane mode
      <span className="relative ml-1 h-6 w-10 rounded-full bg-jade">
        <motion.span
          className="absolute top-0.5 h-5 w-5 rounded-full bg-ink"
          initial={{ x: 2 }}
          animate={{ x: 18 }}
          transition={{ type: "spring", stiffness: 400, damping: 26, delay: 0.3 }}
        />
      </span>
    </motion.div>
  );
}

function StaticStory() {
  return (
    <Container className="py-24 lg:py-32">
      <h2 className="font-display max-w-[40rem] text-[2.35rem] leading-[1.04] tracking-[-0.02em] text-ivory sm:text-[2.9rem] lg:text-[3.6rem]">
        One move at a time
      </h2>
      <ol className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {CHAPTERS.map((c) => (
          <li key={c.title}>
            <AnimatedBoard frames={STORY_FRAMES} ply={c.still} coordinates />
            <h3 className="font-display mt-6 text-[1.45rem] leading-tight text-ivory">{c.title}</h3>
            <p className="mt-2 text-muted">{c.body}</p>
          </li>
        ))}
      </ol>
    </Container>
  );
}

export function ScrollStory() {
  const reduce = useCalmMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [ply, setPly] = useState(0);
  const [chapter, setChapter] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.max(0, Math.min(LAST, Math.round((p / MOVES_SHARE) * LAST)));
    setPly(next);
    setChapter(chapterFor(next, p));
  });

  if (reduce) {
    return (
      <section id="story" aria-label="One move at a time">
        <StaticStory />
      </section>
    );
  }

  const frame = STORY_FRAMES[ply];
  const current = CHAPTERS[chapter];
  let extra: ReactNode = null;
  if (chapter === 2) extra = <StoryClock key="clock" ply={ply} />;
  if (chapter === 3) extra = <AirplaneToggle key="air" />;

  return (
    <section
      id="story"
      ref={ref}
      aria-labelledby="story-title"
      className="relative h-[260vh] md:h-[320vh]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <Container className="grid items-center gap-x-12 gap-y-6 grid-cols-[minmax(0,1fr)] lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
            <h2 id="story-title" className="font-display text-[1.05rem] text-muted">
              One move at a time
            </h2>
            <div className="relative mt-3 min-h-[11.5rem] sm:min-h-[10rem] lg:min-h-[19rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <p className="font-display text-[2rem] leading-[1.05] tracking-[-0.02em] text-ivory sm:text-[2.4rem] lg:text-[3.1rem]">
                    {current.title}
                  </p>
                  <p className="mt-4 max-w-[28rem] text-muted max-sm:text-[1rem]">{current.body}</p>
                </motion.div>
              </AnimatePresence>
              <div className="hidden lg:block">
                <AnimatePresence mode="wait">{extra}</AnimatePresence>
              </div>
            </div>

            <ol className="mt-6 hidden gap-2 lg:flex" aria-hidden="true">
              {CHAPTERS.map((c, i) => (
                <li
                  key={c.title}
                  className="h-[3px] flex-1 overflow-hidden rounded-full bg-hairline"
                >
                  <motion.span
                    className="block h-full origin-left bg-jade"
                    animate={{ scaleX: i < chapter ? 1 : i === chapter ? 0.55 : 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                </li>
              ))}
            </ol>
          </div>

          <div className="relative mx-auto w-full max-w-[min(88vw,52svh)] lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:max-w-[min(100%,74svh)]">
            <AnimatedBoard
              frames={STORY_FRAMES}
              ply={ply}
              coordinates
              arrows={STORY_ARROWS}
              label="A short game that shows castling, en passant and promotion as you scroll."
            />
            <div className="mt-4 flex h-9 items-baseline justify-between" aria-hidden="true">
              <span className="notation text-[1.6rem] text-ivory">
                {frame.move ? (
                  <>
                    <span className="mr-1.5 text-muted">{moveNumberLabel(ply)}</span>
                    {frame.move.san}
                  </>
                ) : (
                  <span className="text-muted">Scroll to play</span>
                )}
              </span>
              <span className="text-[0.9rem] text-muted">
                {frame.move?.flags.includes("k") || frame.move?.flags.includes("q")
                  ? "Castling"
                  : frame.move?.flags.includes("e")
                    ? "En passant"
                    : frame.move?.flags.includes("p")
                      ? "Promotion"
                      : ""}
              </span>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
