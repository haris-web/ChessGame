"use client";

import { motion } from "motion/react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE, ONCE } from "@/lib/motion";

/** 24×24 line icons, 1.6 stroke. Each path draws in when the list scrolls into view. */
const ICONS: Record<string, string[]> = {
  clock: [
    "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z",
    "M12 9v4l2.5 2",
    "M9.5 2.5h5",
    "M18.5 5.5l1.5-1.5",
  ],
  save: ["M5 4h11l3 3v13H5z", "M8 4v5h7V4", "M8 20v-6h8v6"],
  pgn: ["M6 3h9l4 4v14H6z", "M14 3v5h5", "M9 13h7", "M9 17h5", "M9 9h3"],
  editor: ["M4 4h16v16H4z", "M4 12h16", "M12 4v16", "M15 15l4.5-4.5", "M17 13l2 2"],
  stats: ["M4 20h16", "M7 16v-4", "M12 16V7", "M17 16v-7"],
  tree: [
    "M6 4v16",
    "M6 9c0 3 4 3 6 3h2",
    "M6 15c0 2 3 2 5 2h3",
    "M17 12a2 2 0 1 0 0 .01",
    "M17 17a2 2 0 1 0 0 .01",
  ],
  rules: ["M8 20h8", "M9 20l1-6h4l1 6", "M10 14V9h4v5", "M9 9h6", "M12 3v4", "M10.5 5h3"],
  mode: ["M12 4a8 8 0 1 0 8 8 6 6 0 0 1-8-8Z"],
  sound: ["M4 10v4h3l5 4V6L7 10z", "M15.5 9a4 4 0 0 1 0 6", "M18 6.5a7.5 7.5 0 0 1 0 11"],
  noads: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M5.6 5.6l12.8 12.8", "M9 12h6"],
};

const FEATURES = [
  {
    icon: "clock",
    title: "Chess clocks",
    body: "Bullet, Blitz, Rapid, Classical or your own time, with increment and a low-time warning.",
  },
  {
    icon: "save",
    title: "Save and resume",
    body: "Games save as you play. Close the app and pick up exactly where you stopped.",
  },
  {
    icon: "pgn",
    title: "PGN and FEN",
    body: "Import games and positions, and export or share any game as PGN or FEN.",
  },
  {
    icon: "editor",
    title: "Position editor",
    body: "Set up any position, check it is legal, then play it or analyse it.",
  },
  {
    icon: "stats",
    title: "Stats and local rating",
    body: "Results against each computer level, on Wi-Fi and in pass-and-play, puzzle streaks, and a local rating that moves with every game.",
  },
  {
    icon: "tree",
    title: "Analysis board",
    body: "Try your own ideas from any position and keep each line as a variation.",
  },
  {
    icon: "rules",
    title: "Full chess rules",
    body: "Castling, en passant, promotion, and draws by stalemate, repetition, the fifty-move rule and insufficient material.",
  },
  {
    icon: "mode",
    title: "Light and dark mode",
    body: "Follows your phone's setting, or choose one yourself.",
  },
  {
    icon: "sound",
    title: "Sounds and haptics",
    body: "Move, capture and check sounds and gentle vibration, each one switchable.",
  },
  {
    icon: "noads",
    title: "No ads, no login",
    body: "Nothing to sign up for and nothing in the way of the board.",
  },
];

export function Features() {
  return (
    <section
      id="more"
      aria-labelledby="features-title"
      className="relative border-t border-hairline py-24 lg:py-36"
    >
      <Container>
        <SectionHeading id="features-title" title="Everything else you'd expect" />
        <motion.ul
          className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:mt-16 lg:gap-x-16"
          initial="hidden"
          whileInView="show"
          viewport={ONCE}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        >
          {FEATURES.map((f) => (
            <motion.li
              key={f.title}
              className="flex gap-5 border-t border-hairline py-6"
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="mt-0.5 h-7 w-7 shrink-0 text-jade"
                fill="none"
                aria-hidden="true"
              >
                {ICONS[f.icon].map((d) => (
                  <motion.path
                    key={d}
                    d={d}
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    variants={{
                      hidden: { pathLength: 0 },
                      show: {
                        pathLength: 1,
                        transition: { duration: 0.9, ease: EASE, delay: 0.15 },
                      },
                    }}
                  />
                ))}
              </svg>
              <div>
                <h3 className="font-display text-[1.3rem] leading-snug text-ivory">{f.title}</h3>
                <p className="mt-1 text-[0.98rem] text-muted">{f.body}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
