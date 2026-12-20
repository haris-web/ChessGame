import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chess Master",
    short_name: "Chess Master",
    description: "Free offline chess for Android: Stockfish, analysis, puzzles and Wi-Fi play.",
    start_url: "/",
    display: "browser",
    background_color: "#111413",
    theme_color: "#111413",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
