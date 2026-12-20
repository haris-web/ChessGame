/**
 * Board colours. HOUSE is the board used across this website: the app's
 * default Jade theme. The others are the six
 * board themes that ship in the app, with the app's exact colours
 * (src/lib/theme/boardThemes.ts in the app repository).
 */
export interface BoardTheme {
  id: string;
  name: string;
  light: string;
  dark: string;
  /** Last-move highlight overlay. */
  highlight: string;
}

export const HOUSE_THEME: BoardTheme = {
  id: "house",
  name: "Jade",
  light: "#EEEED2",
  dark: "#6F9A7A",
  highlight: "rgba(232, 197, 71, 0.55)",
};

export const APP_THEMES: BoardTheme[] = [
  {
    id: "jade",
    name: "Jade",
    light: "#EEEED2",
    dark: "#6F9A7A",
    highlight: "rgba(232, 197, 71, 0.55)",
  },
  {
    id: "walnut",
    name: "Walnut",
    light: "#F0D9B5",
    dark: "#B58863",
    highlight: "rgba(205, 210, 106, 0.6)",
  },
  {
    id: "slate",
    name: "Slate",
    light: "#DEE3E6",
    dark: "#8CA2AD",
    highlight: "rgba(155, 199, 0, 0.45)",
  },
  {
    id: "sand",
    name: "Sand",
    light: "#F4EBDC",
    dark: "#C9AE87",
    highlight: "rgba(120, 170, 220, 0.45)",
  },
  {
    id: "coral",
    name: "Coral",
    light: "#F3E3DA",
    dark: "#C78B7A",
    highlight: "rgba(250, 215, 110, 0.55)",
  },
  {
    id: "midnight",
    name: "Midnight",
    light: "#9AA4B1",
    dark: "#4B5766",
    highlight: "rgba(110, 200, 170, 0.5)",
  },
];

export type PieceSetId = "classic" | "ivory" | "minimal";

export interface PieceSetInfo {
  id: PieceSetId;
  name: string;
  credit: string;
}

/** The three piece sets in the app. */
export const PIECE_SETS: PieceSetInfo[] = [
  { id: "classic", name: "Classic", credit: "cburnett by Colin M.L. Burnett, CC BY-SA 3.0" },
  { id: "ivory", name: "Ivory", credit: "cburnett, recoloured, CC BY-SA 3.0" },
  { id: "minimal", name: "Minimal", credit: "Original Chess Master artwork" },
];
