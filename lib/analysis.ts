/**
 * Real Stockfish analysis of the Opera Game (the stockfish.js lite build the app ships, depth 18),
 * classified and scored with the same formulas the app uses (Lichess win %,
 * classification bands and accuracy). Shown on the site as an illustration of
 * the in-app analysis screen.
 */
export type Classification = "best" | "excellent" | "good" | "inaccuracy" | "mistake" | "blunder";

export type Evaluation =
  { kind: "cp"; value: number } | { kind: "mate"; value: number } | { kind: "mated" };

/** White-perspective evaluation of each position, index = ply (0 = start). */
export const OPERA_EVALS: Evaluation[] = [
  { kind: "cp", value: 29 },
  { kind: "cp", value: 36 },
  { kind: "cp", value: 34 },
  { kind: "cp", value: 38 },
  { kind: "cp", value: 62 },
  { kind: "cp", value: 56 },
  { kind: "cp", value: 123 },
  { kind: "cp", value: 99 },
  { kind: "cp", value: 141 },
  { kind: "cp", value: 131 },
  { kind: "cp", value: 120 },
  { kind: "cp", value: 139 },
  { kind: "cp", value: 274 },
  { kind: "cp", value: 279 },
  { kind: "cp", value: 294 },
  { kind: "cp", value: 209 },
  { kind: "cp", value: 252 },
  { kind: "cp", value: 268 },
  { kind: "cp", value: 418 },
  { kind: "cp", value: 454 },
  { kind: "cp", value: 674 },
  { kind: "cp", value: 722 },
  { kind: "cp", value: 721 },
  { kind: "cp", value: 754 },
  { kind: "cp", value: 776 },
  { kind: "cp", value: 770 },
  { kind: "cp", value: 818 },
  { kind: "cp", value: 820 },
  { kind: "cp", value: 1015 },
  { kind: "cp", value: 1140 },
  { kind: "mate", value: 2 },
  { kind: "mate", value: 1 },
  { kind: "mate", value: 1 },
  { kind: "mated" },
];

/** Classification of each move, index = move (0 = 1.e4). */
export const OPERA_CLASSIFICATIONS: Classification[] = [
  "best",
  "best",
  "best",
  "good",
  "best",
  "inaccuracy",
  "best",
  "good",
  "best",
  "best",
  "best",
  "mistake",
  "best",
  "excellent",
  "inaccuracy",
  "best",
  "best",
  "inaccuracy",
  "best",
  "inaccuracy",
  "best",
  "best",
  "best",
  "best",
  "best",
  "excellent",
  "best",
  "good",
  "best",
  "good",
  "best",
  "best",
  "best",
];

export const OPERA_ACCURACY = { white: 96.9, black: 81.0 } as const;

export const ANALYSIS_DEPTH = 18;

/** White win % from an evaluation (Lichess formula, as in the app). */
export function winPercent(e: Evaluation, whiteToMoveIsMated = false): number {
  if (e.kind === "mated") return whiteToMoveIsMated ? 0 : 100;
  if (e.kind === "mate") return e.value > 0 ? 100 : 0;
  const c = Math.max(-1000, Math.min(1000, e.value));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * c)) - 1);
}

export function evalLabel(e: Evaluation): string {
  if (e.kind === "mated") return "1-0";
  if (e.kind === "mate") return (e.value > 0 ? "M" : "-M") + Math.abs(e.value);
  const v = e.value / 100;
  return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1);
}
