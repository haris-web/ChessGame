import { Chess } from "chess.js";
import { describe, expect, it } from "vitest";

import { PUZZLE } from "@/lib/games";
import { attempt, isOwnPiece, legalTargets, solutionFens, startPuzzle } from "@/lib/puzzle";

describe("Mate-in-two puzzle", () => {
  it("has a unique first move that leads to mate", () => {
    const game = new Chess(PUZZLE.fen);
    const mating = game.moves().filter((san) => {
      const g = new Chess(PUZZLE.fen);
      g.move(san);
      // Every black reply must allow mate in one.
      return g.moves().every((reply) => {
        const h = new Chess(g.fen());
        h.move(reply);
        return h.moves().some((m) => {
          const k = new Chess(h.fen());
          k.move(m);
          return k.isCheckmate();
        });
      });
    });
    expect(mating).toEqual(["Qb8+"]);
  });

  it("accepts Qb8+, plays Nxb8, then accepts Rd8# as solved", () => {
    let state = startPuzzle(PUZZLE.fen);
    const first = attempt(state, PUZZLE.solution, "b3", "b8");
    expect(first.kind).toBe("correct");
    if (first.kind !== "correct") return;
    expect(first.san).toBe("Qb8+");
    expect(first.reply?.san).toBe("Nxb8");
    expect(first.solved).toBe(false);

    state = { fen: first.reply!.fen, step: 2, solved: false };
    const second = attempt(state, PUZZLE.solution, "d1", "d8");
    expect(second.kind).toBe("correct");
    if (second.kind !== "correct") return;
    expect(second.san).toBe("Rd8#");
    expect(second.reply).toBeNull();
    expect(second.solved).toBe(true);
    expect(new Chess(second.fen).isCheckmate()).toBe(true);
  });

  it("reports a legal but wrong move without playing it", () => {
    const state = startPuzzle(PUZZLE.fen);
    const result = attempt(state, PUZZLE.solution, "g5", "f6");
    expect(result).toEqual({ kind: "wrong", san: "Bf6" });
  });

  it("reports an illegal move", () => {
    const state = startPuzzle(PUZZLE.fen);
    expect(attempt(state, PUZZLE.solution, "b3", "b2").kind).toBe("illegal");
    expect(attempt(state, PUZZLE.solution, "e8", "d8").kind).toBe("illegal");
  });

  it("lists legal targets and own pieces", () => {
    expect(legalTargets(PUZZLE.fen, "b3")).toContain("b8");
    expect(isOwnPiece(PUZZLE.fen, "b3")).toBe(true);
    expect(isOwnPiece(PUZZLE.fen, "e8")).toBe(false);
    expect(isOwnPiece(PUZZLE.fen, "a4")).toBe(false);
  });

  it("replays the full solution to checkmate", () => {
    const fens = solutionFens(PUZZLE.fen, PUZZLE.solution);
    expect(fens).toHaveLength(3);
    expect(new Chess(fens[2]).isCheckmate()).toBe(true);
  });
});
