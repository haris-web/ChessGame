import { ImageResponse } from "next/og";

import { pieceSvg } from "@/components/chess/Piece";
import { ICON_KING, ICON_TILE, kingShapes } from "@/components/ui/Logo";
import { rankOf, fileOf } from "@/lib/chess";
import { OPERA_FRAMES } from "@/lib/games";
import { HOUSE_THEME } from "@/lib/themes";

export const dynamic = "force-static";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The share image, written to out/og.png at `next build`: the Opera Game's
 * final position beside the wordmark.
 */
export function GET() {
  const final = OPERA_FRAMES[OPERA_FRAMES.length - 1];
  const sq = 62;
  const squares = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      squares.push(
        <div
          key={`${row}-${col}`}
          style={{
            position: "absolute",
            left: col * sq,
            top: row * sq,
            width: sq,
            height: sq,
            background: (row + col) % 2 === 0 ? HOUSE_THEME.light : HOUSE_THEME.dark,
          }}
        />,
      );
    }
  }
  const pieces = final.pieces.map((p) => (
    <div
      key={p.id}
      style={{
        position: "absolute",
        left: fileOf(p.square) * sq,
        top: (7 - rankOf(p.square)) * sq,
        width: sq,
        height: sq,
        display: "flex",
      }}
    >
      {pieceSvg(p.color, p.type, "classic", sq)}
    </div>
  ));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 72px",
        background: "radial-gradient(circle at 78% 50%, #173126 0%, #111413 62%)",
        color: "#ECEAE4",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 520 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg viewBox="0 0 100 100" width="64" height="64">
            <rect width="100" height="100" rx="24" fill={ICON_TILE} />
            {kingShapes(ICON_KING)}
          </svg>
          <span style={{ fontSize: 44, letterSpacing: -1, fontWeight: 600 }}>Chess Master</span>
        </div>
        <div style={{ marginTop: 40, fontSize: 64, lineHeight: 1.04, letterSpacing: -2 }}>
          Grandmaster chess. Zero internet.
        </div>
        <div style={{ marginTop: 28, fontSize: 28, color: "#A3A9A5", lineHeight: 1.35 }}>
          Free for Android. Stockfish, analysis, puzzles and Wi-Fi play. No ads.
        </div>
      </div>
      <div
        style={{
          position: "relative",
          width: sq * 8 + 16,
          height: sq * 8 + 16,
          display: "flex",
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
          border: "8px solid #232826",
        }}
      >
        {squares}
        {pieces}
      </div>
    </div>,
    OG_SIZE,
  );
}
