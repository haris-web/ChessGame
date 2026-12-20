import { Chess, type Square } from "chess.js";

export interface PuzzleState {
  /** Current position. */
  fen: string;
  /** Index into the solution of the next move the visitor must play. */
  step: number;
  solved: boolean;
}

export type AttemptResult =
  | { kind: "illegal" }
  | { kind: "wrong"; san: string }
  | {
      kind: "correct";
      san: string;
      fen: string;
      reply: { san: string; fen: string } | null;
      solved: boolean;
    };

export function startPuzzle(fen: string): PuzzleState {
  return { fen, step: 0, solved: false };
}

/** Squares the piece on `from` can legally move to (for move dots and keyboard play). */
export function legalTargets(fen: string, from: Square): Square[] {
  const game = new Chess(fen);
  return game.moves({ square: from, verbose: true }).map((m) => m.to);
}

/** True if the side to move owns a piece on `square`. */
export function isOwnPiece(fen: string, square: Square): boolean {
  const game = new Chess(fen);
  const piece = game.get(square);
  return Boolean(piece && piece.color === game.turn());
}

/**
 * Checks the visitor's move against the solution. A wrong move is reported
 * but not played. A correct move is played, followed by the defender's
 * scripted reply if there is one.
 */
export function attempt(
  state: PuzzleState,
  solution: readonly string[],
  from: Square,
  to: Square,
): AttemptResult {
  const game = new Chess(state.fen);
  const legal = game.moves({ square: from, verbose: true }).find((m) => m.to === to);
  if (!legal) return { kind: "illegal" };
  // Promotions in this puzzle are never needed; auto-queen if one comes up.
  const move = game.move({ from, to, promotion: legal.promotion ? "q" : undefined });
  const expected = solution[state.step];
  if (move.san !== expected) return { kind: "wrong", san: move.san };

  const fen = game.fen();
  const replySan = solution[state.step + 1];
  let reply: { san: string; fen: string } | null = null;
  if (replySan) {
    const r = game.move(replySan);
    reply = { san: r.san, fen: game.fen() };
  }
  const nextStep = state.step + (reply ? 2 : 1);
  return { kind: "correct", san: move.san, fen, reply, solved: nextStep >= solution.length };
}

/** Plays the whole solution from the start position (for "Show solution"). */
export function solutionFens(fen: string, solution: readonly string[]): string[] {
  const game = new Chess(fen);
  return solution.map((san) => {
    game.move(san);
    return game.fen();
  });
}
