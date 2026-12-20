"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { AnimatedBoard } from "@/components/chess/AnimatedBoard";
import { Piece } from "@/components/chess/Piece";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LOOP_FRAMES } from "@/lib/games";
import { legalTargets } from "@/lib/puzzle";
import { APP_THEMES, PIECE_SETS, type PieceSetId } from "@/lib/themes";

/** For each position, the legal moves of the piece about to move (as the app's move dots show them). */
const LOOP_DOTS = Object.fromEntries(
  LOOP_FRAMES.slice(0, -1).map((frame, i) => [
    i,
    legalTargets(frame.fen, LOOP_FRAMES[i + 1].move!.from),
  ]),
);

function Chip({
  selected,
  onSelect,
  children,
  label,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      onClick={onSelect}
      className={`relative flex min-h-11 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[0.95rem] transition-colors ${
        selected ? "text-ivory" : "text-muted hover:text-ivory"
      }`}
    >
      {selected && (
        <motion.span
          layoutId={`chip-${label.split(" ")[0]}`}
          className="absolute inset-0 rounded-full bg-raised ring-1 ring-inset ring-hairline-strong"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative flex items-center gap-2.5">{children}</span>
    </button>
  );
}

function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex min-h-12 w-full items-center justify-between gap-4 border-b border-hairline py-2 text-left text-[0.98rem] text-ivory"
    >
      {label}
      <span
        className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-300 ${on ? "bg-jade" : "bg-hairline-strong"}`}
      >
        <motion.span
          className="absolute top-0.5 h-5 w-5 rounded-full bg-ivory shadow"
          initial={false}
          animate={{ x: on ? 18 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </span>
    </button>
  );
}

export function Customisation() {
  const [themeId, setThemeId] = useState(APP_THEMES[0].id);
  const [setId, setSetId] = useState<PieceSetId>("classic");
  const [toggles, setToggles] = useState({
    sounds: true,
    haptics: true,
    coordinates: true,
    dots: true,
  });
  const theme = APP_THEMES.find((t) => t.id === themeId)!;
  const pieceSet = PIECE_SETS.find((s) => s.id === setId)!;

  return (
    <section
      id="customise"
      aria-labelledby="custom-title"
      className="relative border-t border-hairline py-24 lg:py-36"
    >
      <Container className="grid items-start gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="custom-title" title="Make the board yours">
            <p>
              Six board themes, three piece sets, light and dark mode, plus sounds, haptics,
              coordinates and legal-move dots you can switch on or off. Try the themes and piece
              sets here.
            </p>
          </SectionHeading>

          <Reveal delay={0.2} className="mt-10">
            <p className="text-[0.9rem] text-muted" id="theme-label">
              Board
            </p>
            <div
              role="radiogroup"
              aria-labelledby="theme-label"
              className="mt-2 flex flex-wrap gap-1"
            >
              {APP_THEMES.map((t) => (
                <Chip
                  key={t.id}
                  selected={t.id === themeId}
                  onSelect={() => setThemeId(t.id)}
                  label={`${t.name} board`}
                >
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 grid-cols-2 overflow-hidden rounded-full ring-1 ring-black/20"
                  >
                    <span style={{ background: t.light }} />
                    <span style={{ background: t.dark }} />
                    <span style={{ background: t.dark }} />
                    <span style={{ background: t.light }} />
                  </span>
                  {t.name}
                </Chip>
              ))}
            </div>

            <p className="mt-7 text-[0.9rem] text-muted" id="pieces-label">
              Pieces
            </p>
            <div
              role="radiogroup"
              aria-labelledby="pieces-label"
              className="mt-2 flex flex-wrap gap-1"
            >
              {PIECE_SETS.map((s) => (
                <Chip
                  key={s.id}
                  selected={s.id === setId}
                  onSelect={() => setSetId(s.id)}
                  label={`${s.name} pieces`}
                >
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 place-items-center rounded-full bg-[#EEEED2]"
                  >
                    <Piece color="w" type="n" set={s.id} className="h-6 w-6" />
                  </span>
                  {s.name}
                </Chip>
              ))}
            </div>
            <p className="mt-3 text-[0.82rem] text-muted">Pieces: {pieceSet.credit}.</p>
          </Reveal>
        </div>

        <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_13rem] lg:col-span-7 lg:grid-cols-1 lg:pl-6 xl:grid-cols-[minmax(0,1fr)_13rem]">
          <Reveal kind="clip">
            <AnimatedBoard
              frames={LOOP_FRAMES}
              autoplay
              loop
              speed={1500}
              endHold={2500}
              theme={theme}
              pieceSet={setId}
              coordinates={toggles.coordinates}
              dots={toggles.dots ? LOOP_DOTS : undefined}
              label={`A board in the ${theme.name} theme with ${pieceSet.name} pieces, playing a Ruy Lopez opening.`}
            />
          </Reveal>
          <Reveal delay={0.25}>
            <p className="text-[0.9rem] text-muted">Settings preview</p>
            <div className="mt-2 border-t border-hairline">
              <Toggle
                label="Sounds"
                on={toggles.sounds}
                onChange={(v) => setToggles((t) => ({ ...t, sounds: v }))}
              />
              <Toggle
                label="Haptics"
                on={toggles.haptics}
                onChange={(v) => setToggles((t) => ({ ...t, haptics: v }))}
              />
              <Toggle
                label="Coordinates"
                on={toggles.coordinates}
                onChange={(v) => setToggles((t) => ({ ...t, coordinates: v }))}
              />
              <Toggle
                label="Legal-move dots"
                on={toggles.dots}
                onChange={(v) => setToggles((t) => ({ ...t, dots: v }))}
              />
            </div>
            <p className="mt-3 text-[0.82rem] text-muted">
              A preview of the app&apos;s settings. Coordinates and legal-move dots change the board
              here; sounds and haptics work in the app.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
