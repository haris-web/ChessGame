"use client";

import { animate, AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef } from "react";

import { AnimatedBoard } from "@/components/chess/AnimatedBoard";
import {
  CLASS_INFO,
  CLASS_ORDER,
  ClassificationBadge,
  ClassificationIcon,
} from "@/components/chess/ClassificationBadge";
import { EvalBar } from "@/components/chess/EvalBar";
import { EvalGraph } from "@/components/chess/EvalGraph";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ANALYSIS_DEPTH, OPERA_ACCURACY, OPERA_CLASSIFICATIONS, OPERA_EVALS } from "@/lib/analysis";
import { OPERA_FRAMES, OPERA_GAME } from "@/lib/games";
import { useCalmMotion, useTicker } from "@/lib/hooks";
import { EASE } from "@/lib/motion";

const MOVES = OPERA_GAME.moves.length;
const HOLD_TICKS = 4;
const ROW = 2.4; // rem, height of one move-list row
const VISIBLE_ROWS = 7;

function Counter({ value, run }: { value: number; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!run) {
      el.textContent = value.toFixed(1);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = v.toFixed(1);
      },
    });
    return () => controls.stop();
  }, [run, value]);
  return (
    <span ref={ref} className="tabular">
      {value.toFixed(1)}
    </span>
  );
}

const counts = CLASS_ORDER.map((c) => ({
  c,
  white: OPERA_CLASSIFICATIONS.filter((k, i) => k === c && i % 2 === 0).length,
  black: OPERA_CLASSIFICATIONS.filter((k, i) => k === c && i % 2 === 1).length,
}));

export function Analysis() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -20% 0px" });
  const seen = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const calm = useCalmMotion();
  const tick = useTicker(1400, inView && !calm);
  const ply = calm ? MOVES : Math.min(MOVES, tick % (MOVES + HOLD_TICKS));
  const rows = Math.ceil(ply / 2);
  const offset = Math.max(0, rows - VISIBLE_ROWS) * ROW;

  return (
    <section
      id="analysis"
      aria-labelledby="analysis-title"
      className="relative border-t border-hairline py-24 lg:py-36"
    >
      <Container>
        <SectionHeading id="analysis-title" title="See where the game was won">
          <p>
            Every finished game can be analysed move by move: an evaluation bar, the engine&apos;s
            best moves, a graph of the whole game, a label for every move from Best to Blunder, and
            an accuracy score for each player.
          </p>
        </SectionHeading>

        <div
          ref={ref}
          className="mt-14 grid gap-8 lg:mt-20 grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-10"
        >
          <div className="flex gap-3 self-start lg:col-span-6">
            <EvalBar evaluation={OPERA_EVALS[ply]} className="shrink-0 self-stretch" />
            <div className="min-w-0 flex-1">
              <AnimatedBoard
                frames={OPERA_FRAMES}
                ply={ply}
                coordinates
                speed={1400}
                label={`Analysis board for the Opera Game, after ${ply} of ${MOVES} moves.`}
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="rounded-[1.1rem] bg-surface p-5 ring-1 ring-inset ring-hairline">
              <div className="flex items-baseline justify-between text-[0.9rem] text-muted">
                <span>Evaluation graph</span>
                <span className="notation text-ivory">
                  {ply > 0
                    ? `${Math.ceil(ply / 2)}${ply % 2 ? "." : "…"} ${OPERA_GAME.moves[ply - 1]}`
                    : "Start"}
                </span>
              </div>
              <EvalGraph
                evals={OPERA_EVALS}
                classifications={OPERA_CLASSIFICATIONS}
                ply={ply}
                className="mt-4"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { side: "White", name: "Morphy", value: OPERA_ACCURACY.white },
                { side: "Black", name: "Duke & Count", value: OPERA_ACCURACY.black },
              ].map((p) => (
                <div
                  key={p.side}
                  className="rounded-[1.1rem] bg-surface p-5 ring-1 ring-inset ring-hairline"
                >
                  <p className="text-[0.85rem] text-muted">
                    {p.side}, {p.name}
                  </p>
                  <p className="mt-1 font-display text-[2.4rem] leading-none text-ivory">
                    <Counter value={p.value} run={seen && !calm} />
                    <span className="ml-1 text-[1.2rem] text-muted">%</span>
                  </p>
                  <p className="mt-1 text-[0.85rem] text-muted">Accuracy</p>
                </div>
              ))}
            </div>

            <div className="rounded-[1.1rem] bg-surface p-5 ring-1 ring-inset ring-hairline">
              <p className="text-[0.9rem] text-muted">Moves</p>
              <div
                className="relative mt-3 overflow-hidden"
                style={{ height: `${VISIBLE_ROWS * ROW}rem` }}
              >
                <motion.ol
                  className="absolute inset-x-0 top-0"
                  animate={{ y: `-${offset}rem` }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  {Array.from({ length: Math.ceil(MOVES / 2) }, (_, row) => (
                    <li
                      key={row}
                      className="grid grid-cols-[2.2rem_1fr_1fr] items-center border-b border-hairline"
                      style={{ height: `${ROW}rem` }}
                    >
                      <span className="tabular text-[0.85rem] text-muted">{row + 1}.</span>
                      {[row * 2, row * 2 + 1].map((i) =>
                        i < MOVES ? (
                          <span key={i} className="flex min-w-0 items-center gap-2">
                            <AnimatePresence>
                              {i < ply && (
                                <motion.span
                                  className="flex min-w-0 items-center gap-2"
                                  initial={{ opacity: 0, scale: 0.6 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                                >
                                  <ClassificationIcon kind={OPERA_CLASSIFICATIONS[i]} />
                                  <span
                                    className={`notation text-[1.02rem] ${i === ply - 1 ? "text-jade" : "text-ivory"}`}
                                  >
                                    {OPERA_GAME.moves[i]}
                                  </span>
                                  <span
                                    className={`truncate text-[0.78rem] text-muted ${
                                      OPERA_CLASSIFICATIONS[i] === "best" ? "sr-only" : ""
                                    }`}
                                  >
                                    {CLASS_INFO[OPERA_CLASSIFICATIONS[i]].label}
                                  </span>
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </span>
                        ) : (
                          <span key={i} />
                        ),
                      )}
                    </li>
                  ))}
                </motion.ol>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-hairline pt-6 lg:flex-row lg:items-start lg:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Move classes in this game">
            {counts.map(({ c, white, black }) => (
              <li key={c} className="flex items-center gap-2">
                <ClassificationBadge kind={c} />
                <span className="tabular text-[0.85rem] text-muted">
                  {white + black}
                  <span className="sr-only"> {white + black === 1 ? "move" : "moves"}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="max-w-[26rem] text-[0.85rem] text-muted lg:text-right">
            Illustration of the in-app analysis screen. The evaluations, labels and accuracy are
            Stockfish&apos;s (depth {ANALYSIS_DEPTH}) for the Opera Game, scored with the app&apos;s
            formulas.
          </p>
        </div>
      </Container>
    </section>
  );
}
