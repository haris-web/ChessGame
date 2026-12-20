import { buildFrames, type Frame, type Square } from "./chess";

/**
 * Every game on the site is played through chess.js in buildFrames(), which
 * throws on an illegal move; tests/games.test.ts replays all of them.
 */

/** Paul Morphy vs Duke Karl of Brunswick & Count Isouard, Paris 1858. Public domain. */
export const OPERA_GAME = {
  white: "Paul Morphy",
  black: "Duke Karl & Count Isouard",
  place: "Paris 1858",
  result: "1-0",
  moves: [
    "e4",
    "e5",
    "Nf3",
    "d6",
    "d4",
    "Bg4",
    "dxe5",
    "Bxf3",
    "Qxf3",
    "dxe5",
    "Bc4",
    "Nf6",
    "Qb3",
    "Qe7",
    "Nc3",
    "c6",
    "Bg5",
    "b5",
    "Nxb5",
    "cxb5",
    "Bxb5+",
    "Nbd7",
    "O-O-O",
    "Rd8",
    "Rxd7",
    "Rxd7",
    "Rd1",
    "Qe6",
    "Bxd7+",
    "Nxd7",
    "Qb8+",
    "Nxb8",
    "Rd8#",
  ],
} as const;

export const OPERA_FRAMES: Frame[] = buildFrames(OPERA_GAME.moves);

/**
 * Plies (0-based move indexes) where the hero draws an arrow for the move
 * about to be played: 10.Nxb5, 13.Rxd7 and 16.Qb8+.
 */
export const OPERA_KEY_MOVES = [18, 24, 30] as const;

/**
 * A short constructed game for the scroll story. It is legal, not good chess:
 * it exists to show castling (4.O-O), en passant (6.exd6), a capture that
 * promotes (8.cxd8=Q+) and Black castling (12…O-O).
 */
export const STORY_GAME = {
  moves: [
    "e4",
    "Nc6",
    "Nf3",
    "Nf6",
    "Bc4",
    "a6",
    "O-O",
    "b5",
    "e5",
    "d5",
    "exd6",
    "bxc4",
    "dxc7",
    "Bd7",
    "cxd8=Q+",
    "Rxd8",
    "d3",
    "cxd3",
    "Qxd3",
    "e6",
    "Nc3",
    "Be7",
    "Re1",
    "O-O",
    "Bg5",
    "h6",
    "Bh4",
  ],
} as const;

export const STORY_FRAMES: Frame[] = buildFrames(STORY_GAME.moves);

/** Frame numbers (positions after the move) the scroll story stops on. */
export const STORY_MILESTONES = {
  castling: 7,
  enPassant: 11,
  promotion: 15,
  blackCastles: 24,
} as const;

/** The Opera Game after 15…Nxd7: White to move, mate in two. */
export const PUZZLE_PLY = 30;
export const PUZZLE = {
  fen: OPERA_FRAMES[PUZZLE_PLY].fen,
  /** White's moves and Black's forced reply, in SAN. */
  solution: ["Qb8+", "Nxb8", "Rd8#"] as const,
  hintSquare: "b3" as Square,
};

/** A quiet opening used by small decorative boards (Ruy Lopez main line). */
export const LOOP_GAME = {
  moves: [
    "e4",
    "e5",
    "Nf3",
    "Nc6",
    "Bb5",
    "a6",
    "Ba4",
    "Nf6",
    "O-O",
    "Be7",
    "Re1",
    "b5",
    "Bb3",
    "d6",
    "c3",
    "O-O",
    "h3",
    "Nb8",
    "d4",
    "Nbd7",
  ],
} as const;

export const LOOP_FRAMES: Frame[] = buildFrames(LOOP_GAME.moves);
