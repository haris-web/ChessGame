"use client";

import { AnimatePresence, motion, useInView, type TargetAndTransition } from "motion/react";
import { memo, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import {
  buildFrames,
  describePosition,
  fileOf,
  rankOf,
  START_FEN,
  type Color,
  type Frame,
  type PieceType,
  type Square,
} from "@/lib/chess";
import { useCalmMotion } from "@/lib/hooks";
import { EASE } from "@/lib/motion";
import { HOUSE_THEME, type BoardTheme, type PieceSetId } from "@/lib/themes";

import { ArrowLayer, type BoardArrow } from "./Arrow";
import { Piece } from "./Piece";
import { BoardSquares } from "./Square";

/* ------------------------------------------------------------------ geometry */

export function squareToCell(square: Square, orientation: Color) {
  return {
    col: orientation === "w" ? fileOf(square) : 7 - fileOf(square),
    row: orientation === "w" ? 7 - rankOf(square) : rankOf(square),
  };
}

const cellStyle = (col: number, row: number) => ({
  transform: `translate3d(${col * 100}%, ${row * 100}%, 0)`,
});

/* ------------------------------------------------------------------ layers (shared with PuzzleBoard) */

export function SquareTint({
  square,
  orientation,
  color,
  className = "",
}: {
  square: Square;
  orientation: Color;
  color: string;
  className?: string;
}) {
  const { col, row } = squareToCell(square, orientation);
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 top-0 h-[12.5%] w-[12.5%] ${className}`}
      style={{ ...cellStyle(col, row), background: color }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    />
  );
}

export function CheckGlow({ square, orientation }: { square: Square; orientation: Color }) {
  const { col, row } = squareToCell(square, orientation);
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 h-[12.5%] w-[12.5%]"
      style={cellStyle(col, row)}
    >
      <motion.div
        className="h-full w-full"
        style={{
          background:
            "radial-gradient(circle, rgba(232,80,64,0.95) 0%, rgba(214,70,58,0.55) 38%, rgba(200,66,59,0) 72%)",
        }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 1, 0.8], scale: [0.6, 1.08, 1] }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
      />
    </div>
  );
}

interface SpriteProps {
  id: string;
  color: Color;
  type: PieceType;
  col: number;
  row: number;
  set: PieceSetId;
  moveDuration: number;
  /** Delay for the square-by-square entrance wave, or null for no entrance. */
  waveDelay: number | null;
  promoted: boolean;
  /** Hidden while it is being dragged (the drag ghost is drawn instead). */
  hidden?: boolean;
  /** Changes to this number make the piece shake (wrong move). */
  shakeKey?: number;
}

/** One piece. Memoised on primitives, so only pieces that move re-render. */
const PieceSprite = memo(function PieceSprite({
  color,
  type,
  col,
  row,
  set,
  moveDuration,
  waveDelay,
  promoted,
  hidden = false,
  shakeKey = 0,
}: SpriteProps) {
  const x = `${col * 100}%`;
  const y = `${row * 100}%`;
  const initial: TargetAndTransition | false =
    waveDelay === null ? false : { x, y, opacity: 0, scale: 0.72 };
  return (
    <motion.div
      className="absolute left-0 top-0 h-[12.5%] w-[12.5%] will-change-transform"
      initial={initial}
      animate={{ x, y, opacity: hidden ? 0 : 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.55, transition: { duration: 0.32, ease: EASE } }}
      transition={{
        x: { duration: moveDuration, ease: EASE },
        y: { duration: moveDuration, ease: EASE },
        opacity: { duration: hidden ? 0 : 0.45, delay: waveDelay ?? 0 },
        scale: { duration: 0.55, delay: waveDelay ?? 0, ease: EASE },
      }}
    >
      <motion.div
        key={type}
        className="h-full w-full"
        initial={promoted ? { scale: 1.45, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: promoted ? moveDuration * 0.6 : 0 }}
      >
        <motion.div
          key={shakeKey}
          className="h-full w-full"
          initial={false}
          animate={shakeKey ? { x: ["0%", "-9%", "9%", "-6%", "6%", "0%"] } : undefined}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        >
          <Piece
            color={color}
            type={type}
            set={set}
            className="h-full w-full drop-shadow-[0_2px_2px_rgba(0,0,0,0.28)]"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
});

export function PieceLayer({
  frame,
  orientation,
  set,
  moveDuration = 0.5,
  wave = false,
  hideSquare = null,
  shake = null,
}: {
  frame: Frame;
  orientation: Color;
  set: PieceSetId;
  moveDuration?: number;
  wave?: boolean;
  hideSquare?: Square | null;
  shake?: { square: Square; key: number } | null;
}) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <AnimatePresence initial={wave}>
        {frame.pieces.map((p) => {
          const { col, row } = squareToCell(p.square, orientation);
          return (
            <PieceSprite
              key={p.id}
              id={p.id}
              color={p.color}
              type={p.type}
              col={col}
              row={row}
              set={set}
              moveDuration={moveDuration}
              waveDelay={wave ? 0.12 + (col + (7 - row)) * 0.035 : null}
              promoted={Boolean(p.promoted)}
              hidden={p.square === hideSquare}
              shakeKey={shake && shake.square === p.square ? shake.key : 0}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ AnimatedBoard */

export interface AnimatedBoardProps {
  /** Precomputed frames (from lib/games.ts). Alternatively pass moves (+ startFen). */
  frames?: Frame[];
  moves?: readonly string[];
  startFen?: string;
  /** Controlled position. When set, the board shows this ply and does not autoplay. */
  ply?: number;
  autoplay?: boolean;
  loop?: boolean;
  /** Milliseconds per move while autoplaying. */
  speed?: number;
  /** Extra hold (ms) on chosen plies, e.g. before a key move. */
  holds?: Record<number, number>;
  /** Pause at the end of the game before looping (ms). */
  endHold?: number;
  startPly?: number;
  orientation?: Color;
  theme?: BoardTheme;
  pieceSet?: PieceSetId;
  coordinates?: boolean;
  showLastMove?: boolean;
  /** Arrows shown while the board is on a given ply. */
  arrows?: Record<number, BoardArrow[]>;
  highlights?: Square[];
  /** Legal-move dots shown while the board is on a given ply. */
  dots?: Record<number, Square[]>;
  /** Play the square-by-square entrance wave on mount (and on each loop). */
  entrance?: boolean;
  onMove?: (ply: number, frame: Frame) => void;
  /** Overrides the generated aria-label. An empty string marks the board as decorative. */
  label?: string;
  /** Things drawn over the board (labels, sweeps). Receives the current frame. */
  overlay?: (frame: Frame) => ReactNode;
  className?: string;
  /** Rounded corners and inner shadow are on by default. */
  bare?: boolean;
}

/**
 * The site's chess board. Every position comes from chess.js (buildFrames).
 * Pieces glide on transform only; captured pieces fade and shrink; castling
 * moves both king and rook; promotions pop in. Autoplay pauses off-screen and
 * is disabled when the visitor prefers reduced motion (the last position is shown).
 */
export function AnimatedBoard({
  frames: framesProp,
  moves,
  startFen = START_FEN,
  ply: controlledPly,
  autoplay = false,
  loop = false,
  speed = 1200,
  holds,
  endHold = 3000,
  startPly = 0,
  orientation = "w",
  theme = HOUSE_THEME,
  pieceSet = "classic",
  coordinates = false,
  showLastMove = true,
  arrows,
  highlights,
  dots,
  entrance = false,
  onMove,
  label,
  overlay,
  className = "",
  bare = false,
}: AnimatedBoardProps) {
  const frames = useMemo(
    () => framesProp ?? buildFrames(moves ?? [], startFen),
    [framesProp, moves, startFen],
  );
  const last = frames.length - 1;
  const reduce = useCalmMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "120px 0px" });

  const [internalPly, setInternalPly] = useState(startPly);
  const [cycle, setCycle] = useState(0);
  const [fading, setFading] = useState(false);

  const playing = autoplay && controlledPly === undefined && !reduce;
  const ply = controlledPly ?? (autoplay && reduce ? last : internalPly);
  const safePly = Math.max(0, Math.min(last, ply));
  const frame = frames[safePly];

  useEffect(() => {
    if (!playing || !inView) return;
    let timer: ReturnType<typeof setTimeout>;
    if (internalPly < last) {
      timer = setTimeout(
        () => setInternalPly((p) => Math.min(last, p + 1)),
        speed + (holds?.[internalPly] ?? 0),
      );
    } else if (loop) {
      timer = setTimeout(() => {
        setFading(true);
        timer = setTimeout(() => {
          setInternalPly(startPly);
          setCycle((c) => c + 1);
          setFading(false);
        }, 600);
      }, endHold);
    }
    return () => clearTimeout(timer);
  }, [playing, inView, internalPly, last, loop, speed, holds, endHold, startPly]);

  const onMoveRef = useRef(onMove);
  useEffect(() => {
    onMoveRef.current = onMove;
  });
  useEffect(() => {
    onMoveRef.current?.(safePly, frames[safePly]);
  }, [safePly, frames]);

  const activeArrows = arrows?.[safePly] ?? [];
  const moveDuration = Math.min(0.6, (speed / 1000) * 0.45);

  return (
    <div
      ref={ref}
      role={label === "" ? undefined : "img"}
      aria-label={label === "" ? undefined : (label ?? describePosition(frame))}
      aria-hidden={label === "" ? true : undefined}
      className={`relative aspect-square w-full select-none overflow-hidden ${
        bare
          ? ""
          : "rounded-[6px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75),inset_0_0_0_1px_rgba(0,0,0,0.25)]"
      } ${className}`}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={theme.id + theme.light}
          className="absolute inset-0"
          style={{ zIndex: 1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, zIndex: 0, transition: { duration: 0.7 } }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <BoardSquares theme={theme} orientation={orientation} coordinates={coordinates} />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 z-[2]">
        <AnimatePresence>
          {showLastMove && frame.move && (
            <SquareTint
              key={`f${safePly}`}
              square={frame.move.from}
              orientation={orientation}
              color={theme.highlight}
            />
          )}
          {showLastMove && frame.move && (
            <SquareTint
              key={`t${safePly}`}
              square={frame.move.to}
              orientation={orientation}
              color={theme.highlight}
            />
          )}
          {highlights?.map((sq) => (
            <SquareTint
              key={`h${sq}`}
              square={sq}
              orientation={orientation}
              color="rgba(232,197,71,0.5)"
            />
          ))}
          {frame.check && (
            <CheckGlow key={`c${safePly}`} square={frame.check} orientation={orientation} />
          )}
        </AnimatePresence>

        <motion.div
          key={cycle}
          className="absolute inset-0"
          animate={{ opacity: fading ? 0 : 1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <PieceLayer
            frame={frame}
            orientation={orientation}
            set={pieceSet}
            moveDuration={moveDuration}
            wave={entrance && !reduce}
          />
        </motion.div>

        {dots?.[safePly] && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {dots[safePly].map((sq) => {
              const { col, row } = squareToCell(sq, orientation);
              return (
                <motion.div
                  key={`${safePly}-${sq}`}
                  className="absolute left-0 top-0 grid h-[12.5%] w-[12.5%] place-items-center"
                  style={cellStyle(col, row)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.25 }}
                >
                  <span className="h-[28%] w-[28%] rounded-full bg-black/25" />
                </motion.div>
              );
            })}
          </div>
        )}
        <ArrowLayer arrows={activeArrows} orientation={orientation} />
        {overlay?.(frame)}
      </div>
    </div>
  );
}
