/** The app's eight computer levels, described in words (no rating numbers). */
export interface Level {
  level: number;
  name: string;
  description: string;
}

export const LEVELS: Level[] = [
  {
    level: 1,
    name: "Beginner",
    description: "Still learning the moves. It leaves pieces hanging and misses easy captures.",
  },
  {
    level: 2,
    name: "Easy",
    description: "Knows the basics and develops its pieces, but walks into simple tactics.",
  },
  {
    level: 3,
    name: "Casual",
    description: "A relaxed club-night opponent. Plays sensible chess and forgives a slip or two.",
  },
  {
    level: 4,
    name: "Intermediate",
    description: "Punishes loose pieces and spots two-move tactics. Time to stop guessing.",
  },
  {
    level: 5,
    name: "Advanced",
    description: "Solid and tactical. It defends well and turns small advantages into wins.",
  },
  {
    level: 6,
    name: "Strong",
    description: "Plays like a strong club player: deep calculation and few weaknesses.",
  },
  {
    level: 7,
    name: "Expert",
    description: "Master-level play. Mistakes are rare and almost always punished.",
  },
  {
    level: 8,
    name: "Master",
    description: "Full-strength Stockfish on your phone. Beating it is an achievement.",
  },
];
