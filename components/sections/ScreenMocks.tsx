import { AnimatedBoard } from "@/components/chess/AnimatedBoard";
import { ClassificationIcon } from "@/components/chess/ClassificationBadge";
import { EvalBar } from "@/components/chess/EvalBar";
import { KingMark } from "@/components/ui/Logo";
import { OPERA_ACCURACY, OPERA_CLASSIFICATIONS, OPERA_EVALS } from "@/lib/analysis";
import { LOOP_FRAMES, OPERA_FRAMES, OPERA_GAME, PUZZLE_PLY, STORY_FRAMES } from "@/lib/games";

/*
 * Stand-in phone screens built from this site's own components, following the
 * app's real screen titles and menu labels. Replaced automatically by real
 * screenshots placed in /public/screenshots (see README).
 */

const ink = "text-[#ECEAE4]";
const muted = "text-[#A3A9A5]";

function Header({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 px-3 pb-2 pt-7">
      <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 ${muted}`} fill="none" aria-hidden="true">
        <path
          d="M12.5 4 6.5 10l6 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className={`text-[0.78rem] font-semibold ${ink}`}>{title}</span>
    </div>
  );
}

function Player({ name, clock, active }: { name: string; clock?: string; active?: boolean }) {
  return (
    <div className="flex items-center justify-between px-3 py-1.5">
      <span className={`text-[0.62rem] ${ink}`}>{name}</span>
      {clock && (
        <span
          className={`tabular rounded px-1.5 py-0.5 text-[0.62rem] font-semibold ${
            active ? "bg-[#ECEAE4] text-[#111413]" : "bg-[#1A1E1C] text-[#A3A9A5]"
          }`}
        >
          {clock}
        </span>
      )}
    </div>
  );
}

const MENU = [
  ["Play vs Computer", "Eight levels, Stockfish powered"],
  ["Play vs Friend", "Pass and play on one device"],
  ["Play on Wi-Fi", "Two phones, same network"],
  ["Puzzles", "Real positions, rated"],
  ["Analysis", "Explore any position"],
  ["Saved Games", "Review, resume and export"],
];

export function HomeMock() {
  return (
    <div className="flex h-full flex-col px-3 pt-8">
      <div className="flex items-center gap-2">
        <KingMark className="h-5 w-5" />
        <span className={`font-display text-[0.95rem] ${ink}`}>Chess Master</span>
      </div>
      <div className="mt-3 space-y-1.5">
        {MENU.map(([title, sub]) => (
          <div key={title} className="rounded-xl bg-[#1A1E1C] px-3 py-2">
            <p className={`text-[0.68rem] font-semibold ${ink}`}>{title}</p>
            <p className={`text-[0.56rem] ${muted}`}>{sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ComputerMock() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Play vs Computer" />
      <Player name="Stockfish, Level 5" clock="4:12" />
      <div className="px-1">
        <AnimatedBoard frames={LOOP_FRAMES} ply={14} bare label="" />
      </div>
      <Player name="You" clock="3:58" active />
      <div className="mt-auto flex justify-around border-t border-white/10 py-2.5">
        {["Hint", "Undo", "Draw", "Resign"].map((a) => (
          <span key={a} className={`text-[0.58rem] ${muted}`}>
            {a}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ReviewMock() {
  const ply = 24;
  return (
    <div className="flex h-full flex-col">
      <Header title="Game review" />
      <div className="flex gap-1 px-1">
        <EvalBar evaluation={OPERA_EVALS[ply]} className="!w-3.5 shrink-0 [&_span]:hidden" />
        <div className="flex-1">
          <AnimatedBoard frames={OPERA_FRAMES} ply={ply} bare label="" />
        </div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5 px-3">
        {[
          ["White", OPERA_ACCURACY.white],
          ["Black", OPERA_ACCURACY.black],
        ].map(([side, v]) => (
          <div key={side} className="rounded-lg bg-[#1A1E1C] px-2 py-1.5">
            <p className={`text-[0.52rem] ${muted}`}>{side} accuracy</p>
            <p className={`font-display text-[0.95rem] ${ink}`}>{Number(v).toFixed(1)}%</p>
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1 px-3">
        {[18, 19, 20, 21].map((i) => (
          <div key={i} className="flex items-center gap-1.5">
            <ClassificationIcon
              kind={OPERA_CLASSIFICATIONS[i]}
              className="h-3 w-3 text-[0.45rem]"
            />
            <span className={`notation text-[0.66rem] ${ink}`}>{OPERA_GAME.moves[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PuzzleMock() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Puzzles" />
      <div className="mx-3 mb-2 flex justify-between rounded-xl bg-[#1A1E1C] px-3 py-2">
        <div>
          <p className={`text-[0.52rem] ${muted}`}>Puzzle rating</p>
          <p className={`font-display text-[0.95rem] ${ink}`}>1,200</p>
        </div>
        <div className="text-right">
          <p className={`text-[0.52rem] ${muted}`}>Streak</p>
          <p className={`font-display text-[0.95rem] ${ink}`}>0</p>
        </div>
      </div>
      <div className="px-1">
        <AnimatedBoard frames={OPERA_FRAMES} ply={PUZZLE_PLY} bare label="" />
      </div>
      <p className={`mt-2 px-3 text-[0.66rem] ${ink}`}>White to move</p>
      <p className={`px-3 text-[0.56rem] ${muted}`}>Find the best move.</p>
    </div>
  );
}

export function WifiMock() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Play on Wi-Fi" />
      <div className="px-3">
        <p className={`text-[0.62rem] ${ink}`}>
          You appear as <span className="font-semibold">Haris</span>
        </p>
        <p className={`mt-3 text-[0.56rem] ${muted}`}>Nearby players</p>
        <div className="mt-1.5 space-y-1.5">
          {["Sara", "Bilal"].map((name) => (
            <div key={name} className="flex items-center gap-2 rounded-xl bg-[#1A1E1C] px-3 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5DB592]" />
              <span>
                <span className={`block text-[0.66rem] ${ink}`}>{name}</span>
                <span className={`block text-[0.52rem] ${muted}`}>Available</span>
              </span>
            </div>
          ))}
        </div>
        <p className={`mt-3 text-[0.52rem] leading-snug ${muted}`}>
          Connect both phones to the same Wi-Fi or hotspot.
        </p>
      </div>
      <div className="mt-auto px-1 pb-2 opacity-60">
        <AnimatedBoard frames={STORY_FRAMES} ply={0} bare label="" />
      </div>
    </div>
  );
}

export function StatsMock() {
  const rows = [
    ["Average moves per game", "38"],
    ["Level 3", "4 won, 1 lost"],
    ["Level 4", "2 won, 3 lost"],
    ["Pass and play", "6 games"],
    ["Puzzles solved", "41"],
    ["Best streak", "9"],
  ];
  return (
    <div className="flex h-full flex-col">
      <Header title="Statistics" />
      <div className="px-3 text-center">
        <p className={`text-[0.52rem] ${muted}`}>Local rating</p>
        <p className={`font-display text-[1.7rem] leading-none ${ink}`}>1,284</p>
      </div>
      <div className="mt-3 space-y-px px-3">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between border-b border-white/10 py-1.5">
            <span className={`text-[0.58rem] ${muted}`}>{k}</span>
            <span className={`text-[0.58rem] ${ink}`}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
