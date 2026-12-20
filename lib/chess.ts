import { Chess, type Square } from "chess.js";

export type { Square };
export type Color = "w" | "b";
export type PieceType = "p" | "n" | "b" | "r" | "q" | "k";

export const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
export const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

/** A piece with an identity that survives moves, so the board can animate it. */
export interface BoardPiece {
  id: string;
  color: Color;
  type: PieceType;
  square: Square;
  /** True once a pawn has promoted (used for the promotion pop). */
  promoted?: boolean;
}

export interface FrameMove {
  san: string;
  from: Square;
  to: Square;
  color: Color;
  /** chess.js flags: n, b, e (en passant), c, p (promotion), k / q (castling). */
  flags: string;
  captured?: PieceType;
  promotion?: PieceType;
}

/** The position after `ply` half-moves. Frame 0 is the start position. */
export interface Frame {
  ply: number;
  fen: string;
  pieces: BoardPiece[];
  move: FrameMove | null;
  /** Square of the king that is in check, if any. */
  check: Square | null;
  mate: boolean;
}

export class IllegalMoveError extends Error {
  constructor(
    public readonly san: string,
    public readonly ply: number,
  ) {
    super(`Illegal move "${san}" at ply ${ply}`);
    this.name = "IllegalMoveError";
  }
}

/** Square helpers: file 0–7 (a–h), rank 0–7 (1–8). */
export function fileOf(square: Square): number {
  return square.charCodeAt(0) - 97;
}
export function rankOf(square: Square): number {
  return Number(square[1]) - 1;
}
export function squareAt(file: number, rank: number): Square {
  return `${FILES[file]}${rank + 1}` as Square;
}
export function isLightSquare(square: Square): boolean {
  return (fileOf(square) + rankOf(square)) % 2 === 1;
}

function piecesFromGame(game: Chess): BoardPiece[] {
  const pieces: BoardPiece[] = [];
  for (const row of game.board()) {
    for (const cell of row) {
      if (cell) {
        pieces.push({
          id: `${cell.color}${cell.type}-${cell.square}`,
          color: cell.color,
          type: cell.type,
          square: cell.square,
        });
      }
    }
  }
  return pieces;
}

function checkSquare(game: Chess): Square | null {
  if (!game.inCheck()) return null;
  const turn = game.turn();
  for (const row of game.board()) {
    for (const cell of row) {
      if (cell && cell.type === "k" && cell.color === turn) return cell.square;
    }
  }
  return null;
}

/**
 * Plays `moves` (SAN) from `startFen` with chess.js and returns one frame per
 * position. Throws IllegalMoveError on the first illegal move, so every game
 * the site shows is legal by construction.
 */
export function buildFrames(moves: readonly string[], startFen: string = START_FEN): Frame[] {
  const game = new Chess(startFen);
  let pieces = piecesFromGame(game);
  const frames: Frame[] = [
    { ply: 0, fen: game.fen(), pieces, move: null, check: checkSquare(game), mate: false },
  ];

  moves.forEach((san, index) => {
    let result;
    try {
      result = game.move(san);
    } catch {
      throw new IllegalMoveError(san, index + 1);
    }
    const { from, to, color, flags } = result;
    const rank = color === "w" ? "1" : "8";

    let next = pieces.map((p) => ({ ...p }));
    // Remove the captured piece (en passant captures on a different square).
    if (flags.includes("e")) {
      const victim = `${to[0]}${from[1]}` as Square;
      next = next.filter((p) => p.square !== victim);
    } else if (result.captured) {
      next = next.filter((p) => p.square !== to);
    }
    next = next.map((p) => {
      if (p.square !== from) return p;
      if (result.promotion) return { ...p, square: to, type: result.promotion, promoted: true };
      return { ...p, square: to };
    });
    if (flags.includes("k")) {
      next = next.map((p) =>
        p.square === `h${rank}` ? { ...p, square: `f${rank}` as Square } : p,
      );
    }
    if (flags.includes("q")) {
      next = next.map((p) =>
        p.square === `a${rank}` ? { ...p, square: `d${rank}` as Square } : p,
      );
    }
    pieces = next;

    frames.push({
      ply: index + 1,
      fen: game.fen(),
      pieces,
      move: {
        san: result.san,
        from,
        to,
        color,
        flags,
        captured: result.captured,
        promotion: result.promotion,
      },
      check: checkSquare(game),
      mate: game.isCheckmate(),
    });
  });

  return frames;
}

/** Move number label for a ply that has just been played, e.g. ply 1 → "1.", ply 2 → "1…". */
export function moveNumberLabel(ply: number): string {
  const n = Math.ceil(ply / 2);
  return ply % 2 === 1 ? `${n}.` : `${n}…`;
}

/** Human description of a position, used for aria-labels. */
export function describePosition(frame: Frame): string {
  const names: Record<PieceType, string> = {
    k: "king",
    q: "queen",
    r: "rook",
    b: "bishop",
    n: "knight",
    p: "pawn",
  };
  const order: PieceType[] = ["k", "q", "r", "b", "n", "p"];
  const side = (color: Color) =>
    order
      .flatMap((type) =>
        frame.pieces
          .filter((p) => p.color === color && p.type === type)
          .map((p) => `${names[type]} ${p.square}`),
      )
      .join(", ");
  const status = frame.mate
    ? "Checkmate."
    : frame.check
      ? "Check."
      : `${frame.fen.split(" ")[1] === "w" ? "White" : "Black"} to move.`;
  return `Chess position. White: ${side("w")}. Black: ${side("b")}. ${status}`;
}
