import type { Classification } from "@/lib/analysis";

export const CLASS_INFO: Record<Classification, { label: string; color: string; symbol: string }> =
  {
    best: { label: "Best", color: "var(--color-best)", symbol: "★" },
    excellent: { label: "Excellent", color: "var(--color-excellent)", symbol: "!" },
    good: { label: "Good", color: "var(--color-good)", symbol: "✓" },
    inaccuracy: { label: "Inaccuracy", color: "var(--color-inaccuracy)", symbol: "?!" },
    mistake: { label: "Mistake", color: "var(--color-mistake)", symbol: "?" },
    blunder: { label: "Blunder", color: "var(--color-blunder)", symbol: "??" },
  };

export const CLASS_ORDER: Classification[] = [
  "best",
  "excellent",
  "good",
  "inaccuracy",
  "mistake",
  "blunder",
];

/** Round icon carrying the chess annotation symbol, so meaning never depends on colour. */
export function ClassificationIcon({
  kind,
  className = "h-5 w-5 text-[0.7rem]",
}: {
  kind: Classification;
  className?: string;
}) {
  const info = CLASS_INFO[kind];
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full font-bold leading-none text-[#111413] ${className}`}
      style={{ background: info.color }}
    >
      {info.symbol}
    </span>
  );
}

/** Icon plus written label. */
export function ClassificationBadge({
  kind,
  showLabel = true,
}: {
  kind: Classification;
  showLabel?: boolean;
}) {
  const info = CLASS_INFO[kind];
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.85rem]">
      <ClassificationIcon kind={kind} />
      <span className={showLabel ? "text-ivory" : "sr-only"}>{info.label}</span>
    </span>
  );
}
