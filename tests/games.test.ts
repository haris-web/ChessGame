import { Chess } from "chess.js";
import { describe, expect, it } from "vitest";

import { OPERA_CLASSIFICATIONS, OPERA_EVALS } from "@/lib/analysis";
import { buildFrames, IllegalMoveError } from "@/lib/chess";
import {
  LOOP_FRAMES,
  LOOP_GAME,
  OPERA_FRAMES,
  OPERA_GAME,
  OPERA_KEY_MOVES,
  PUZZLE,
  PUZZLE_PLY,
  STORY_FRAMES,
  STORY_GAME,
  STORY_MILESTONES,
} from "@/lib/games";

describe("The Opera Game", () => {
  it("is legal from move 1 to 17.Rd8# and ends in checkmate", () => {
    const game = new Chess();
    for (const san of OPERA_GAME.moves) game.move(san);
    expect(game.isCheckmate()).toBe(true);
    expect(game.turn()).toBe("b");
    expect(OPERA_GAME.moves).toHaveLength(33);
  });

  it("produces one frame per position with stable piece identities", () => {
    expect(OPERA_FRAMES).toHaveLength(34);
    const final = OPERA_FRAMES.at(-1)!;
    expect(final.mate).toBe(true);
    expect(final.check).toBe("e8");
    expect(final.move?.san).toBe("Rd8#");
    // The rook that mates is the one that castled from a1 (12.O-O-O, 14.Rd1).
    const mater = final.pieces.find((p) => p.square === "d8");
    expect(mater?.id).toBe("wr-h1");
    const queenside = OPERA_FRAMES[23].pieces.find((p) => p.id === "wr-a1");
    expect(queenside?.square).toBe("d1");
  });

  it("matches chess.js piece placement in every frame", () => {
    for (const frame of OPERA_FRAMES) {
      const game = new Chess(frame.fen);
      const fromFen = game
        .board()
        .flat()
        .filter((c) => c !== null)
        .map((c) => `${c!.color}${c!.type}${c!.square}`)
        .sort();
      const fromFrame = frame.pieces.map((p) => `${p.color}${p.type}${p.square}`).sort();
      expect(fromFrame).toEqual(fromFen);
    }
  });

  it("marks the key moves 10.Nxb5, 13.Rxd7 and 16.Qb8+", () => {
    expect(OPERA_KEY_MOVES.map((i) => OPERA_GAME.moves[i])).toEqual(["Nxb5", "Rxd7", "Qb8+"]);
  });

  it("has an evaluation for every position and a classification for every move", () => {
    expect(OPERA_EVALS).toHaveLength(OPERA_FRAMES.length);
    expect(OPERA_CLASSIFICATIONS).toHaveLength(OPERA_GAME.moves.length);
  });
});

describe("The scroll-story game", () => {
  it("is legal and every frame matches chess.js", () => {
    expect(STORY_FRAMES).toHaveLength(STORY_GAME.moves.length + 1);
    for (const frame of STORY_FRAMES) {
      const game = new Chess(frame.fen);
      expect(frame.pieces).toHaveLength(game.board().flat().filter(Boolean).length);
    }
  });

  it("contains castling, en passant and a promotion at the milestones", () => {
    const castle = STORY_FRAMES[STORY_MILESTONES.castling].move!;
    expect(castle.san).toBe("O-O");
    expect(castle.flags).toContain("k");
    expect(
      STORY_FRAMES[STORY_MILESTONES.castling].pieces.find((p) => p.id === "wr-h1")?.square,
    ).toBe("f1");

    const ep = STORY_FRAMES[STORY_MILESTONES.enPassant].move!;
    expect(ep.flags).toContain("e");
    expect(ep.san).toBe("exd6");
    // The black d-pawn captured en passant is gone from d5.
    expect(STORY_FRAMES[STORY_MILESTONES.enPassant].pieces.some((p) => p.square === "d5")).toBe(
      false,
    );

    const promo = STORY_FRAMES[STORY_MILESTONES.promotion].move!;
    expect(promo.flags).toContain("p");
    expect(promo.promotion).toBe("q");
    const promoted = STORY_FRAMES[STORY_MILESTONES.promotion].pieces.find((p) => p.square === "d8");
    expect(promoted).toMatchObject({ id: "wp-e2", type: "q", promoted: true });

    expect(STORY_FRAMES[STORY_MILESTONES.blackCastles].move!.san).toBe("O-O");
  });
});

describe("The decorative loop game", () => {
  it("is legal", () => {
    expect(LOOP_FRAMES).toHaveLength(LOOP_GAME.moves.length + 1);
  });
});

describe("buildFrames", () => {
  it("rejects an illegal move", () => {
    expect(() => buildFrames(["e4", "e5", "Ke3"])).toThrow(IllegalMoveError);
  });

  it("starts from a custom FEN", () => {
    const frames = buildFrames(PUZZLE.solution, PUZZLE.fen);
    expect(frames.at(-1)!.mate).toBe(true);
  });
});

describe("The puzzle position", () => {
  it("is the Opera Game after 15…Nxd7 with White to move", () => {
    expect(OPERA_FRAMES[PUZZLE_PLY].move?.san).toBe("Nxd7");
    expect(PUZZLE.fen.split(" ")[1]).toBe("w");
    expect(PUZZLE.fen).toBe("4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16");
  });
});
