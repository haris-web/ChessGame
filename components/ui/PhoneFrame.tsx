import type { ReactNode } from "react";

/** A plain phone outline (not any manufacturer's design) holding a screen. */
export function PhoneFrame({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/19] rounded-[2.1rem] bg-[#090B0A] p-[7px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(244,239,230,0.14)] ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-[#111413]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-2 z-10 h-[6px] w-[30%] -translate-x-1/2 rounded-full bg-[#090B0A]"
        />
        {children}
      </div>
    </div>
  );
}
