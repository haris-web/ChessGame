"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { PuzzleBoard, type PuzzleStatus } from "@/components/chess/PuzzleBoard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PUZZLE } from "@/lib/games";
import { EASE } from "@/lib/motion";

interface Message {
  tone: "neutral" | "wrong" | "success";
  title: string;
  body: string;
}

const START: Message = {
  tone: "neutral",
  title: "White to move. Mate in two.",
  body: "Drag a piece, or tap it and then tap where it should go.",
};

function messageFor(status: PuzzleStatus, detail?: string): Message {
  switch (status) {
    case "wrong":
      return {
        tone: "wrong",
        title: "Not quite, try again",
        body: `${detail} lets Black off the hook. Look for a move Black has to answer.`,
      };
    case "waiting":
      return { tone: "neutral", title: `${detail}`, body: "Black has only one reply." };
    case "solved":
      return detail === "shown"
        ? {
            tone: "success",
            title: "16.Qb8+ Nxb8 17.Rd8#",
            body: "The queen is given away to pull the knight off d7, and the rook mates on the back rank.",
          }
        : {
            tone: "success",
            title: "Brilliant — that's Morphy's combination",
            body: "16.Qb8+ Nxb8 17.Rd8#, played in Paris in 1858 and still one of the most famous finishes in chess.",
          };
    case "showing":
      return { tone: "neutral", title: "Here's how Morphy did it", body: "Watch the board." };
    default:
      return { tone: "neutral", title: "Your move", body: "White to move. Mate in two." };
  }
}

export function Puzzle() {
  const [message, setMessage] = useState<Message>(START);
  const [hint, setHint] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [showKey, setShowKey] = useState(0);

  const toneClass = {
    neutral: "text-ivory",
    wrong: "text-mistake",
    success: "text-jade",
  }[message.tone];

  return (
    <section
      id="puzzle"
      aria-labelledby="puzzle-title"
      className="relative border-t border-hairline py-24 lg:py-36"
    >
      <Container className="grid items-center gap-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="puzzle-title" title="Try it yourself">
            <p>This is the Opera Game after 15…Nxd7. Morphy found a mate in two. Can you?</p>
          </SectionHeading>

          <Reveal delay={0.2}>
            <div className="mt-10 min-h-[9.5rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={message.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    message.tone === "wrong"
                      ? { opacity: 1, y: 0, x: [0, -6, 6, -3, 3, 0] }
                      : { opacity: 1, y: 0 }
                  }
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <p
                    className={`flex items-center gap-2.5 font-display text-[1.75rem] leading-tight ${toneClass}`}
                  >
                    {message.tone === "wrong" && (
                      <span
                        aria-hidden="true"
                        className="grid h-6 w-6 place-items-center rounded-full bg-mistake text-[0.8rem] font-bold text-ink not-italic"
                      >
                        ?
                      </span>
                    )}
                    {message.tone === "success" && (
                      <span
                        aria-hidden="true"
                        className="grid h-6 w-6 place-items-center rounded-full bg-jade text-[0.8rem] text-on-jade"
                      >
                        ★
                      </span>
                    )}
                    {message.title}
                  </p>
                  <p className="mt-2 max-w-[28rem] text-muted">{message.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setHint(true);
                  setMessage({
                    tone: "neutral",
                    title: "Hint",
                    body: "Look at the queen on b3. What does Black have to give up to stop it?",
                  });
                }}
                className="min-h-11 rounded-full px-5 text-[0.95rem] text-ivory ring-1 ring-inset ring-hairline-strong transition-colors hover:bg-raised"
              >
                Hint
              </button>
              <button
                type="button"
                onClick={() => {
                  setHint(false);
                  setResetKey((k) => k + 1);
                  setMessage(START);
                }}
                className="min-h-11 rounded-full px-5 text-[0.95rem] text-ivory ring-1 ring-inset ring-hairline-strong transition-colors hover:bg-raised"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setHint(false);
                  setShowKey((k) => k + 1);
                }}
                className="min-h-11 rounded-full px-5 text-[0.95rem] text-ivory ring-1 ring-inset ring-hairline-strong transition-colors hover:bg-raised"
              >
                Show solution
              </button>
            </div>

            <p className="mt-10 max-w-[28rem] border-t border-hairline pt-6 text-[0.95rem] text-muted">
              The app includes 255 puzzles, generated and checked with Stockfish, with a daily
              puzzle, a puzzle rating that moves with every solve, and streaks.
            </p>
          </Reveal>
        </div>

        <Reveal
          kind="clip"
          className="mx-auto w-full max-w-[36rem] lg:col-span-7 lg:max-w-none lg:pl-10"
        >
          <PuzzleBoard
            fen={PUZZLE.fen}
            solution={PUZZLE.solution}
            hintSquare={PUZZLE.hintSquare}
            showHint={hint}
            resetKey={resetKey}
            showSolution={showKey}
            onStatus={(status, detail) => {
              if (status !== "playing") setHint(false);
              if (status === "playing") {
                setMessage(
                  detail === "reset"
                    ? START
                    : {
                        tone: "neutral",
                        title: "Your move",
                        body: "Black took the queen. Finish it.",
                      },
                );
              } else {
                setMessage(messageFor(status, detail));
              }
            }}
          />
        </Reveal>
      </Container>
    </section>
  );
}
