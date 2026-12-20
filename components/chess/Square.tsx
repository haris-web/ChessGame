import { memo } from "react";

import { FILES, type Color } from "@/lib/chess";
import type { BoardTheme } from "@/lib/themes";

export interface BoardSquaresProps {
  theme: BoardTheme;
  orientation: Color;
  coordinates?: boolean;
}

/**
 * The 64 squares as one SVG (crisp at any size, one DOM node per square).
 * Memoised: it only re-renders when the theme, orientation or coordinates change.
 */
export const BoardSquares = memo(function BoardSquares({
  theme,
  orientation,
  coordinates = false,
}: BoardSquaresProps) {
  const cells = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const light = (row + col) % 2 === 0;
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={col}
          y={row}
          width={1.01}
          height={1.01}
          fill={light ? theme.light : theme.dark}
        />,
      );
    }
  }
  const files = orientation === "w" ? FILES : [...FILES].reverse();
  const ranks = orientation === "w" ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <svg
      viewBox="0 0 8 8"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {cells}
      {coordinates && (
        <g fontFamily="var(--font-sans)" fontWeight={600} fontSize={0.19} shapeRendering="auto">
          {files.map((f, col) => (
            <text
              key={f}
              x={col + 0.93}
              y={7.93}
              textAnchor="end"
              fill={(7 + col) % 2 === 0 ? theme.dark : theme.light}
            >
              {f}
            </text>
          ))}
          {ranks.map((r, row) => (
            <text key={r} x={0.06} y={row + 0.23} fill={row % 2 === 0 ? theme.dark : theme.light}>
              {r}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
});
