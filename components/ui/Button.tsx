import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "quiet";

// group/btn lets the icon inside react to hover; active:scale gives click feedback.
const base =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[1rem] font-semibold tracking-[-0.005em] transition-[background-color,box-shadow,scale,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary: "bg-jade text-on-jade hover:bg-jade-strong hover:shadow-[0_14px_34px_-16px_var(--jade)]",
  quiet:
    "text-ivory ring-1 ring-inset ring-hairline-strong hover:bg-raised hover:ring-[color:var(--muted)]",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <a className={buttonClass(variant, className)} {...rest}>
      {children}
    </a>
  );
}

/** Small download glyph used on every "Download APK" button. */
export function DownloadIcon({
  className = "h-[1.1em] w-[1.1em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-[2px]",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="none">
      <path
        d="M10 3v10m0 0-4-4m4 4 4-4M4 16.5h12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
