import { memo, type ReactElement } from "react";

import type { Color, PieceType } from "@/lib/chess";
import type { PieceSetId } from "@/lib/themes";

/*
 * Piece artwork.
 * - Classic and Ivory: "cburnett" by Colin M.L. Burnett (Wikimedia Commons,
 *   CC BY-SA 3.0), geometry unchanged; Ivory only changes the three colours.
 * - Minimal: original artwork made for the Chess Master app.
 * All drawn on a 45×45 viewBox.
 */

type PieceCode = "wK" | "wQ" | "wR" | "wB" | "wN" | "wP" | "bK" | "bQ" | "bR" | "bB" | "bN" | "bP";

interface Palette {
  light: string;
  dark: string;
  detail: string;
}

function makeCburnett({ light, dark, detail }: Palette): Record<PieceCode, () => ReactElement> {
  const base = {
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
    stroke: dark,
  };
  return {
    wK: () => (
      <g fill="none" fillRule="evenodd" {...base}>
        <path strokeLinejoin="miter" d="M22.5 11.63V6M20 8h5" />
        <path
          fill={light}
          strokeLinecap="butt"
          strokeLinejoin="miter"
          d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"
        />
        <path
          fill={light}
          d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z"
        />
        <path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" />
      </g>
    ),
    wQ: () => (
      <g fill={light} fillRule="evenodd" {...base}>
        <path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0m16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0" />
        <path
          strokeLinecap="butt"
          d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14z"
        />
        <path
          strokeLinecap="butt"
          d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"
        />
        <path fill="none" d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" />
      </g>
    ),
    wR: () => (
      <g fill={light} fillRule="evenodd" {...base}>
        <path strokeLinecap="butt" d="M9 39h27v-3H9zm3-3v-4h21v4zm-1-22V9h4v2h5V9h5v2h5V9h4v5" />
        <path d="m34 14-3 3H14l-3-3" />
        <path strokeLinecap="butt" strokeLinejoin="miter" d="M31 17v12.5H14V17" />
        <path d="m31 29.5 1.5 2.5h-20l1.5-2.5" />
        <path fill="none" strokeLinejoin="miter" d="M11 14h23" />
      </g>
    ),
    wB: () => (
      <g fill="none" fillRule="evenodd" {...base}>
        <g fill={light} strokeLinecap="butt">
          <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z" />
          <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" />
          <path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" />
        </g>
        <path strokeLinejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" />
      </g>
    ),
    wN: () => (
      <g fill="none" fillRule="evenodd" {...base}>
        <path fill={light} d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" />
        <path
          fill={light}
          d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"
        />
        <path
          fill={dark}
          d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5"
        />
      </g>
    ),
    wP: () => (
      <path
        fill={light}
        stroke={dark}
        strokeLinecap="round"
        strokeWidth={1.5}
        d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"
      />
    ),
    bK: () => (
      <g fill="none" fillRule="evenodd" {...base}>
        <path strokeLinejoin="miter" d="M22.5 11.6V6" />
        <path
          fill={dark}
          strokeLinecap="butt"
          strokeLinejoin="miter"
          d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"
        />
        <path
          fill={dark}
          d="M11.5 37a22.3 22.3 0 0 0 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z"
        />
        <path strokeLinejoin="miter" d="M20 8h5" />
        <path
          stroke={detail}
          d="M32 29.5s8.5-4 6-9.7C34.1 14 25 18 22.5 24.6v2.1-2.1C20 18 9.9 14 7 19.9c-2.5 5.6 4.8 9 4.8 9"
        />
        <path
          stroke={detail}
          d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"
        />
      </g>
    ),
    bQ: () => (
      <g fillRule="evenodd" {...base}>
        <g stroke="none">
          <circle cx={6} cy={12} r={2.75} />
          <circle cx={14} cy={9} r={2.75} />
          <circle cx={22.5} cy={8} r={2.75} />
          <circle cx={31} cy={9} r={2.75} />
          <circle cx={39} cy={12} r={2.75} />
        </g>
        <path
          strokeLinecap="butt"
          d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5z"
        />
        <path
          strokeLinecap="butt"
          d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"
        />
        <path fill="none" strokeLinecap="butt" d="M11 38.5a35 35 1 0 0 23 0" />
        <path
          fill="none"
          stroke={detail}
          d="M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0"
        />
      </g>
    ),
    bR: () => (
      <g fillRule="evenodd" {...base}>
        <path strokeLinecap="butt" d="M9 39h27v-3H9zm3.5-7 1.5-2.5h17l1.5 2.5zm-.5 4v-4h21v4z" />
        <path strokeLinecap="butt" strokeLinejoin="miter" d="M14 29.5v-13h17v13z" />
        <path strokeLinecap="butt" d="M14 16.5 11 14h23l-3 2.5zM11 14V9h4v2h5V9h5v2h5V9h4v5z" />
        <path
          fill="none"
          stroke={detail}
          strokeLinejoin="miter"
          strokeWidth={1}
          d="M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23"
        />
      </g>
    ),
    bB: () => (
      <g fill="none" fillRule="evenodd" {...base}>
        <g fill={dark} strokeLinecap="butt">
          <path d="M9 36c3.4-1 10.1.4 13.5-2 3.4 2.4 10.1 1 13.5 2 0 0 1.6.5 3 2-.7 1-1.6 1-3 .5-3.4-1-10.1.5-13.5-1-3.4 1.5-10.1 0-13.5 1-1.4.5-2.3.5-3-.5 1.4-2 3-2 3-2z" />
          <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" />
          <path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" />
        </g>
        <path stroke={detail} strokeLinejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" />
      </g>
    ),
    bN: () => (
      <g fill="none" fillRule="evenodd" {...base}>
        <path fill={dark} d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" />
        <path
          fill={dark}
          d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-2 2.5-3c1 0 1 3 1 3"
        />
        <path
          fill={detail}
          stroke={detail}
          d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.43-9.75a.5 1.5 30 1 1-.86-.5.5 1.5 30 1 1 .86.5"
        />
        <path
          fill={detail}
          stroke="none"
          d="m24.55 10.4-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34s-5.79-6.64-9.19-7.16z"
        />
      </g>
    ),
    bP: () => (
      <path
        stroke={dark}
        strokeLinecap="round"
        strokeWidth={1.5}
        d="M22.5 9a4 4 0 0 0-3.22 6.38 6.48 6.48 0 0 0-.87 10.65c-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47a6.46 6.46 0 0 0-.87-10.65A4.01 4.01 0 0 0 22.5 9z"
      />
    ),
  };
}

interface Ink {
  fill: string;
  stroke: string;
  detail: string;
}

const WHITE: Ink = { fill: "#FAFAF7", stroke: "#26282B", detail: "#26282B" };
const BLACK: Ink = { fill: "#2A2C30", stroke: "#111214", detail: "#E9E9E4" };

const base = (ink: Ink, x = 10, w = 25) => (
  <rect
    x={x}
    y={32}
    width={w}
    height={6}
    rx={2}
    fill={ink.fill}
    stroke={ink.stroke}
    strokeWidth={1.5}
  />
);

const shapes: Record<PieceType, (ink: Ink) => ReactElement> = {
  p: (ink) => (
    <g>
      <path
        d="M17 32 L20.5 19.5 L24.5 19.5 L28 32 Z"
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <circle cx={22.5} cy={14.5} r={5.5} fill={ink.fill} stroke={ink.stroke} strokeWidth={1.5} />
      {base(ink, 13, 19)}
    </g>
  ),
  r: (ink) => (
    <g>
      <rect
        x={15}
        y={15}
        width={15}
        height={17}
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
      />
      <path
        d="M12 8 H17 V11 H20 V8 H25 V11 H28 V8 H33 V16 H12 Z"
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d="M15 20 H30" stroke={ink.detail} strokeWidth={1.2} />
      {base(ink)}
    </g>
  ),
  n: (ink) => (
    <g>
      <path
        d="M13 32 C13 26.5 16.5 24 19.5 21 L13.5 22.5 C11 21 11.5 17.5 14.5 15.5 L21.5 9.5 L22.5 5.5 L25.5 9 C31.5 10.5 35 18.5 33 32 Z"
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <circle cx={22} cy={13.5} r={1.4} fill={ink.detail} />
      <path
        d="M26 14 C28.5 18 29 24 28 30"
        stroke={ink.detail}
        strokeWidth={1.1}
        fill="none"
        strokeLinecap="round"
      />
      {base(ink)}
    </g>
  ),
  b: (ink) => (
    <g>
      <path
        d="M22.5 8 C28.5 12.5 30.5 19.5 28.5 26.5 L16.5 26.5 C14.5 19.5 16.5 12.5 22.5 8 Z"
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <circle cx={22.5} cy={6.5} r={2.2} fill={ink.fill} stroke={ink.stroke} strokeWidth={1.3} />
      <path d="M25.5 13.5 L20.5 19.5" stroke={ink.detail} strokeWidth={1.4} strokeLinecap="round" />
      <rect
        x={15.5}
        y={26.5}
        width={14}
        height={5.5}
        rx={1.5}
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
      />
      {base(ink)}
    </g>
  ),
  q: (ink) => (
    <g>
      <path
        d="M10.5 31 L12 14 L17.5 24 L22.5 10.5 L27.5 24 L33 14 L34.5 31 Z"
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {[12, 22.5, 33].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i === 1 ? 9 : 12.5}
          r={2.2}
          fill={ink.fill}
          stroke={ink.stroke}
          strokeWidth={1.3}
        />
      ))}
      <path d="M13 27.5 H32" stroke={ink.detail} strokeWidth={1.2} />
      {base(ink)}
    </g>
  ),
  k: (ink) => (
    <g>
      <path
        d="M12.5 31 C11.5 22.5 16 17.5 22.5 17.5 C29 17.5 33.5 22.5 32.5 31 Z"
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <rect
        x={21.25}
        y={4.5}
        width={2.5}
        height={12}
        rx={0.8}
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.2}
      />
      <rect
        x={18}
        y={7.75}
        width={9}
        height={2.5}
        rx={0.8}
        fill={ink.fill}
        stroke={ink.stroke}
        strokeWidth={1.2}
      />
      <path d="M14 26.5 H31" stroke={ink.detail} strokeWidth={1.2} />
      {base(ink)}
    </g>
  ),
};

const SETS: Record<PieceSetId, Record<PieceCode, () => ReactElement>> = {
  classic: makeCburnett({ light: "#fff", dark: "#000", detail: "#ececec" }),
  ivory: makeCburnett({ light: "#F4EAD5", dark: "#3A2618", detail: "#EADCC0" }),
  minimal: Object.fromEntries(
    (["wK", "wQ", "wR", "wB", "wN", "wP", "bK", "bQ", "bR", "bB", "bN", "bP"] as PieceCode[]).map(
      (code) => {
        const ink = code[0] === "w" ? WHITE : BLACK;
        const type = code[1].toLowerCase() as PieceType;
        return [code, () => shapes[type](ink)];
      },
    ),
  ) as Record<PieceCode, () => ReactElement>,
};

export interface PieceProps {
  color: Color;
  type: PieceType;
  set?: PieceSetId;
  className?: string;
}

/** One chess piece as inline SVG. Decorative: boards carry the accessible description. */
export const Piece = memo(function Piece({ color, type, set = "classic", className }: PieceProps) {
  const code = `${color}${type.toUpperCase()}` as PieceCode;
  return (
    <svg viewBox="0 0 45 45" className={className} aria-hidden="true" focusable="false">
      {SETS[set][code]()}
    </svg>
  );
});

/** Plain (non-memoised) SVG element for one piece, for build-time image generation. */
export function pieceSvg(color: Color, type: PieceType, set: PieceSetId = "classic", size = 64) {
  const code = `${color}${type.toUpperCase()}` as PieceCode;
  return (
    <svg viewBox="0 0 45 45" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      {SETS[set][code]()}
    </svg>
  );
}
