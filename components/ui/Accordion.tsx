"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

import { EASE, ONCE } from "@/lib/motion";

export interface AccordionItem {
  question: string;
  answer: ReactNode;
}

/** Disclosure list: each question is a button controlling a labelled region. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  return (
    <motion.div
      className="border-t border-hairline"
      initial="hidden"
      whileInView="show"
      viewport={ONCE}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
    >
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <motion.div
            key={item.question}
            className="border-b border-hairline"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
            }}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.3rem] leading-snug text-ivory sm:text-[1.45rem]"
              >
                <span className="transition-colors group-hover:text-jade">{item.question}</span>
                <span
                  aria-hidden="true"
                  className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-hairline-strong"
                >
                  <span className="absolute h-[1.5px] w-3.5 bg-current" />
                  <motion.span
                    className="absolute h-3.5 w-[1.5px] bg-current"
                    animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <div className="max-w-[40rem] pb-6 pr-12 text-muted [&_a]:text-ivory [&_a]:underline [&_a]:decoration-jade [&_a]:underline-offset-4 [&_p+p]:mt-3">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
