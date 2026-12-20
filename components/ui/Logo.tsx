/**
 * Chess Master mark: the stylised king from the app's own logo
 * (src/components/common/BrandMark.tsx in the app repository), with the same
 * geometry in a 100×100 box, plus the wordmark.
 */
export const KING = {
  crossV: { x: 46, y: 8, w: 8, h: 19, r: 2 },
  crossH: { x: 40, y: 13, w: 20, h: 7, r: 2 },
  head: { cx: 50, cy: 34, r: 9.5 },
  collar: { x: 35, y: 43, w: 30, h: 7, r: 3 },
  body: "M39 50 L61 50 L67 77 L33 77 Z",
  base: { x: 26, y: 78, w: 48, h: 11, r: 3.5 },
} as const;

/** The app's launcher-icon colours: brass king on deep jade. */
export const ICON_TILE = "#1F3D33";
export const ICON_KING = "#E2C286";

/**
 * The king's parts, bottom to top. A plain function (not a component) so the
 * build-time image routes can use it too. `className` goes on every part,
 * and each part gets its order in the CSS variable --k for staggered drawing.
 */
export function kingShapes(fill: string, className?: string) {
  const k = KING;
  const part = (i: number) => ({ className, style: { ["--k" as string]: i } });
  return [
    <rect
      key="base"
      x={k.base.x}
      y={k.base.y}
      width={k.base.w}
      height={k.base.h}
      rx={k.base.r}
      fill={fill}
      {...part(0)}
    />,
    <path key="body" d={k.body} fill={fill} {...part(1)} />,
    <rect
      key="collar"
      x={k.collar.x}
      y={k.collar.y}
      width={k.collar.w}
      height={k.collar.h}
      rx={k.collar.r}
      fill={fill}
      {...part(2)}
    />,
    <circle key="head" cx={k.head.cx} cy={k.head.cy} r={k.head.r} fill={fill} {...part(3)} />,
    <rect
      key="crossV"
      x={k.crossV.x}
      y={k.crossV.y}
      width={k.crossV.w}
      height={k.crossV.h}
      rx={k.crossV.r}
      fill={fill}
      {...part(4)}
    />,
    <rect
      key="crossH"
      x={k.crossH.x}
      y={k.crossH.y}
      width={k.crossH.w}
      height={k.crossH.h}
      rx={k.crossH.r}
      fill={fill}
      {...part(4)}
    />,
  ];
}

/** The logo tile as the app's home screen draws it: a dark king on a jade tile. */
export function KingMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <rect width="100" height="100" rx="24" fill="var(--jade)" />
      {kingShapes("var(--on-jade)")}
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <KingMark />
      <span className="text-[1.3rem] font-semibold leading-none tracking-[-0.01em] text-ivory">
        Chess Master
      </span>
    </span>
  );
}
