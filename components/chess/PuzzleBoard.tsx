"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

import { buildFrames, squareAt, type Square } from "@/lib/chess";
import { EASE } from "@/lib/motion";
import { attempt, isOwnPiece, legalTargets } from "@/lib/puzzle";
import { HOUSE_THEME } from "@/lib/themes";

import { CheckGlow, PieceLayer, SquareTint, squareToCell } from "./AnimatedBoard";
import { Piece } from "./Piece";
import { BoardSquares } from "./Square";

export type PuzzleStatus = "playing" | "wrong" | "waiting" | "solved" | "showing";

const NAMES = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" } as const;

interface Drag {
  from: Square;
  pointerId: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  moved: boolean;
  /** Board width in px when the drag started (sizes the ghost piece). */
  size: number;
}

/**
 * A playable board for one puzzle. Moves are checked with chess.js against
 * the solution. Works with drag, tap (select, then tap a target) and the
 * keyboard (arrow keys move between squares, Enter or Space selects and moves).
 */
export function PuzzleBoard({
  fen,
  solution,
  hintSquare,
  showHint,
  showSolution,
  resetKey,
  onStatus,
}: {
  fen: string;
  solution: readonly string[];
  hintSquare: Square;
  showHint: boolean;
  /** Changes to a new number to play the solution. */
  showSolution: number;
  /** Changes to a new number to reset the puzzle. */
  resetKey: number;
  onStatus: (status: PuzzleStatus, detail?: string) => void;
}) {
  const [played, setPlayed] = useState<string[]>([]);
  const [selected, setSelected] = useState<Square | null>(null);
  const [cursor, setCursor] = useState<Square>(hintSquare);
  const [locked, setLocked] = useState(false);
  const [shake, setShake] = useState<{ square: Square; key: number } | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [announce, setAnnounce] = useState("");
  const boardRef = useRef<HTMLDivElement>(null);
  const squareRefs = useRef<Map<Square, HTMLButtonElement>>(new Map());
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const statusRef = useRef(onStatus);
  useEffect(() => {
    statusRef.current = onStatus;
  });

  const frames = useMemo(() => buildFrames(played, fen), [played, fen]);
  const frame = frames[frames.length - 1];
  const solved = played.length >= solution.length;
  const targets = useMemo(
    () => (selected ? legalTargets(frame.fen, selected) : []),
    [selected, frame.fen],
  );

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  // Reset.
  const lastReset = useRef(resetKey);
  useEffect(() => {
    if (resetKey === lastReset.current) return;
    lastReset.current = resetKey;
    clearTimers();
    setPlayed([]);
    setSelected(null);
    setLocked(false);
    setAnnounce("Puzzle reset. White to move.");
    statusRef.current("playing", "reset");
  }, [resetKey]);

  // Show the solution move by move.
  const lastShow = useRef(showSolution);
  useEffect(() => {
    if (showSolution === lastShow.current) return;
    lastShow.current = showSolution;
    clearTimers();
    setSelected(null);
    setLocked(true);
    setPlayed([]);
    statusRef.current("showing");
    solution.forEach((_, i) => {
      timers.current.push(
        setTimeout(
          () => {
            setPlayed(solution.slice(0, i + 1) as string[]);
            setAnnounce(solution[i]);
            if (i === solution.length - 1) statusRef.current("solved", "shown");
          },
          700 + i * 1100,
        ),
      );
    });
  }, [showSolution, solution]);

  const tryMove = (from: Square, to: Square) => {
    const result = attempt({ fen: frame.fen, step: played.length, solved }, solution, from, to);
    setSelected(null);
    if (result.kind === "illegal") return;
    if (result.kind === "wrong") {
      setShake((prev) => ({ square: from, key: (prev?.key ?? 0) + 1 }));
      setAnnounce(`${result.san} is not the move. Try again.`);
      statusRef.current("wrong", result.san);
      return;
    }
    const next = [...played, result.san];
    setPlayed(next);
    setAnnounce(result.san);
    if (result.reply) {
      setLocked(true);
      statusRef.current("waiting", result.san);
      timers.current.push(
        setTimeout(() => {
          setPlayed([...next, result.reply!.san]);
          setAnnounce(`Black plays ${result.reply!.san}. White to move.`);
          setLocked(false);
          statusRef.current("playing");
        }, 750),
      );
    } else if (result.solved) {
      setLocked(true);
      statusRef.current("solved", result.san);
    }
  };

  const activate = (square: Square) => {
    if (locked || solved) return;
    if (selected && targets.includes(square)) {
      tryMove(selected, square);
    } else if (isOwnPiece(frame.fen, square)) {
      setSelected(square === selected ? null : square);
    } else {
      setSelected(null);
    }
  };

  /* ---------- pointer (drag and tap) */

  const squareFromPoint = (clientX: number, clientY: number): Square | null => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const col = Math.floor(((clientX - rect.left) / rect.width) * 8);
    const row = Math.floor(((clientY - rect.top) / rect.height) * 8);
    if (col < 0 || col > 7 || row < 0 || row > 7) return null;
    return squareAt(col, 7 - row);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (locked || solved || (e.pointerType === "mouse" && e.button !== 0)) return;
    const sq = squareFromPoint(e.clientX, e.clientY);
    if (!sq) return;
    if (isOwnPiece(frame.fen, sq)) {
      e.currentTarget.setPointerCapture(e.pointerId);
      const size = boardRef.current?.getBoundingClientRect().width ?? 0;
      setDrag({
        from: sq,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        x: e.clientX,
        y: e.clientY,
        moved: false,
        size,
      });
      setSelected(sq);
      setCursor(sq);
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const moved = drag.moved || Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 6;
    setDrag({ ...drag, x: e.clientX, y: e.clientY, moved });
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const sq = squareFromPoint(e.clientX, e.clientY);
    if (drag && e.pointerId === drag.pointerId) {
      const d = drag;
      setDrag(null);
      if (d.moved && sq && sq !== d.from) tryMove(d.from, sq);
      return;
    }
    // A tap that did not start on an own piece: complete a selected move.
    if (sq && selected && targets.includes(sq)) tryMove(selected, sq);
    else if (sq && !isOwnPiece(frame.fen, sq)) setSelected(null);
  };

  /* ---------- keyboard */

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const deltas: Record<string, [number, number]> = {
      ArrowUp: [0, 1],
      ArrowDown: [0, -1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const d = deltas[e.key];
    if (!d) return;
    e.preventDefault();
    const file = Math.min(7, Math.max(0, cursor.charCodeAt(0) - 97 + d[0]));
    const rank = Math.min(7, Math.max(0, Number(cursor[1]) - 1 + d[1]));
    const next = squareAt(file, rank);
    setCursor(next);
    squareRefs.current.get(next)?.focus();
  };

  const dragPiece = drag?.moved ? frame.pieces.find((p) => p.square === drag.from) : null;

  const describe = (sq: Square) => {
    const piece = frame.pieces.find((p) => p.square === sq);
    const name = piece
      ? `${piece.color === "w" ? "white" : "black"} ${NAMES[piece.type]}`
      : "empty";
    const extra = sq === selected ? ", selected" : targets.includes(sq) ? ", can move here" : "";
    return `${sq}, ${name}${extra}`;
  };

  return (
    <div className="relative">
      <div
        ref={boardRef}
        className="relative aspect-square w-full touch-none select-none overflow-hidden rounded-[6px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setDrag(null)}
      >
        <BoardSquares theme={HOUSE_THEME} orientation="w" coordinates />
        <AnimatePresence>
          {frame.move && (
            <SquareTint
              key={`f${played.length}`}
              square={frame.move.from}
              orientation="w"
              color={HOUSE_THEME.highlight}
            />
          )}
          {frame.move && (
            <SquareTint
              key={`t${played.length}`}
              square={frame.move.to}
              orientation="w"
              color={HOUSE_THEME.highlight}
            />
          )}
          {showHint && !solved && played.length === 0 && (
            <SquareTint
              key="hint"
              square={hintSquare}
              orientation="w"
              color="rgba(232,197,71,0.75)"
              className="animate-pulse"
            />
          )}
          {selected && (
            <SquareTint
              key={`s${selected}`}
              square={selected}
              orientation="w"
              color="rgba(127,176,105,0.55)"
            />
          )}
          {frame.check && (
            <CheckGlow key={`c${played.length}`} square={frame.check} orientation="w" />
          )}
        </AnimatePresence>

        <PieceLayer
          frame={frame}
          orientation="w"
          set="classic"
          moveDuration={0.45}
          hideSquare={dragPiece ? drag!.from : null}
          shake={shake}
        />

        {/* legal-move dots */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {targets.map((sq) => {
            const { col, row } = squareToCell(sq, "w");
            const capture = frame.pieces.some((p) => p.square === sq);
            return (
              <div
                key={sq}
                className="absolute left-0 top-0 grid h-[12.5%] w-[12.5%] place-items-center"
                style={{ transform: `translate3d(${col * 100}%, ${row * 100}%, 0)` }}
              >
                <span
                  className={
                    capture
                      ? "h-[86%] w-[86%] rounded-full ring-[5px] ring-inset ring-black/25"
                      : "h-[28%] w-[28%] rounded-full bg-black/25"
                  }
                />
              </div>
            );
          })}
        </div>

        {/* keyboard and screen-reader layer: one button per square */}
        <div
          role="group"
          aria-label="Puzzle board. Use the arrow keys to move between squares and Enter to select a piece or a target square."
          className="absolute inset-0 grid grid-cols-8 grid-rows-8"
          onKeyDown={onKeyDown}
        >
          {Array.from({ length: 64 }, (_, i) => {
            const row = Math.floor(i / 8);
            const col = i % 8;
            const sq = squareAt(col, 7 - row);
            return (
              <button
                key={sq}
                ref={(el) => {
                  if (el) squareRefs.current.set(sq, el);
                }}
                type="button"
                tabIndex={sq === cursor ? 0 : -1}
                aria-label={describe(sq)}
                aria-pressed={sq === selected}
                onFocus={() => setCursor(sq)}
                onClick={(e) => {
                  if (e.detail === 0) activate(sq);
                }}
                className="relative cursor-pointer focus-visible:z-10 focus-visible:rounded-none focus-visible:outline-offset-[-3px]"
              />
            );
          })}
        </div>
      </div>

      {dragPiece && drag && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[75]"
          style={{
            width: drag.size / 8,
            height: drag.size / 8,
            transform: `translate3d(${drag.x - drag.size / 16}px, ${drag.y - drag.size / 16}px, 0) scale(1.12)`,
          }}
        >
          <Piece
            color={dragPiece.color}
            type={dragPiece.type}
            className="h-full w-full drop-shadow-[0_8px_10px_rgba(0,0,0,0.45)]"
          />
        </div>
      )}

      <AnimatePresence>
        {solved && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[12px] ring-2 ring-jade shadow-[0_0_60px_10px_rgba(93,181,146,0.35)]"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          />
        )}
      </AnimatePresence>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
