"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LEVELS } from "@/lib/levels";
import { EASE } from "@/lib/motion";

/**
 * Level picker (a radio group: arrow keys move between levels). The meter
 * shows relative strength only; no rating numbers.
 */
export function EngineLevels() {
  const [selected, setSelected] = useState(3);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const level = LEVELS[selected];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };
    let next = selected;
    if (e.key in keys) next = (selected + keys[e.key] + LEVELS.length) % LEVELS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = LEVELS.length - 1;
    else return;
    e.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  };

  return (
    <section
      id="engine"
      aria-labelledby="engine-title"
      className="relative border-t border-hairline py-24 lg:py-36"
    >
      <Container className="grid gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="engine-title" title="Stockfish, at your level">
            <p>
              Chess Master runs Stockfish, one of the strongest chess engines there is, directly on
              your phone. Eight levels take it from a patient first opponent to full strength.
            </p>
            <p>Pick a level to see how it plays.</p>
          </SectionHeading>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          <div
            role="radiogroup"
            aria-label="Computer level"
            onKeyDown={onKey}
            className="grid grid-cols-4 gap-2 sm:grid-cols-8"
          >
            {LEVELS.map((l, i) => {
              const active = i === selected;
              return (
                <button
                  key={l.level}
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelected(i)}
                  className={`relative flex min-h-[4.5rem] flex-col items-center justify-center rounded-xl text-center transition-colors duration-300 ${
                    active
                      ? "text-on-jade"
                      : "bg-surface text-muted ring-1 ring-inset ring-hairline hover:text-ivory"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="level-pill"
                      className="absolute inset-0 rounded-xl bg-jade"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative font-display text-[1.6rem] leading-none">
                    {l.level}
                  </span>
                  <span className="relative mt-1 text-[0.72rem] leading-tight">{l.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-[1.4rem] bg-surface p-6 ring-1 ring-inset ring-hairline sm:p-9">
            <div className="flex items-baseline justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.h3
                  key={level.name}
                  className="font-display text-[2.2rem] leading-none text-ivory sm:text-[2.8rem]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {level.name}
                </motion.h3>
              </AnimatePresence>
              <span className="text-[0.9rem] text-muted">Level {level.level} of 8</span>
            </div>
            <div aria-live="polite" className="mt-4 min-h-[3.4rem] max-w-[32rem] text-muted">
              <AnimatePresence mode="wait">
                <motion.p
                  key={level.description}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {level.description}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between text-[0.85rem] text-muted">
                <span>Strength</span>
                <span>
                  {selected < 2
                    ? "Gentle"
                    : selected < 5
                      ? "Testing"
                      : selected < 7
                        ? "Tough"
                        : "Maximum"}
                </span>
              </div>
              <div className="mt-3 flex h-10 items-end gap-1.5" aria-hidden="true">
                {LEVELS.map((l, i) => (
                  <div
                    key={l.level}
                    className="relative h-full flex-1 overflow-hidden rounded-[3px] bg-hairline"
                  >
                    <motion.div
                      className="absolute inset-0 origin-bottom rounded-[3px] bg-jade"
                      initial={false}
                      animate={{ scaleY: i <= selected ? 0.3 + (i / 7) * 0.7 : 0 }}
                      transition={{
                        duration: 0.5,
                        ease: EASE,
                        delay: i <= selected ? i * 0.04 : 0,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
