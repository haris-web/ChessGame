"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { EASE, ONCE } from "@/lib/motion";

/**
 * Section title with a word-by-word reveal (words, not letters, so it stays
 * readable). The heading text is in the HTML from the start; reduced motion
 * shows it immediately.
 */
export function SectionHeading({
  id,
  title,
  children,
  align = "left",
  className = "",
}: {
  id?: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const words = title.split(" ");
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-[40rem] ${className}`}
    >
      <motion.h2
        id={id}
        className="font-display text-[2.35rem] leading-[1.04] tracking-[-0.02em] text-ivory sm:text-[2.9rem] lg:text-[3.6rem]"
        initial="hidden"
        whileInView="show"
        viewport={ONCE}
        transition={{ staggerChildren: 0.07 }}
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-top">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "105%" },
                show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? "\u00a0" : ""}
          </span>
        ))}
      </motion.h2>
      {children && (
        <motion.div
          className="mt-5 text-muted [&_p]:max-w-[34rem] [&_p+p]:mt-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ONCE}
          transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
