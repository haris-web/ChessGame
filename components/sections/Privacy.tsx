"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

import { AnimatedBoard } from "@/components/chess/AnimatedBoard";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LOOP_FRAMES } from "@/lib/games";
import { EASE } from "@/lib/motion";

const POINTS = [
  { title: "No account", body: "There is nothing to sign up for. Open the app and play." },
  {
    title: "No tracking",
    body: "No analytics, no ads, no ad identifiers. The app does not report what you do.",
  },
  {
    title: "No internet needed",
    body: "Games, the engine, analysis and puzzles all run on the phone. Wi-Fi play talks only to the other phone on your network.",
  },
];

export function Privacy() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });

  return (
    <section
      id="privacy"
      aria-labelledby="privacy-title"
      className="relative overflow-hidden border-t border-hairline py-24 lg:py-36"
    >
      <Container className="grid items-center gap-16 grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <SectionHeading id="privacy-title" title="Your games stay on your phone" />
          <RevealGroup as="dl" className="mt-10 space-y-7" stagger={0.1} delay={0.15}>
            {POINTS.map((p) => (
              <RevealItem
                key={p.title}
                kind="left"
                className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <dt className="font-display text-[1.25rem] text-ivory">{p.title}</dt>
                <dd className="text-muted">{p.body}</dd>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <div ref={ref} className="flex justify-center lg:col-span-6" aria-hidden="true">
          <Reveal kind="scale" duration={0.8} className="relative">
            <PhoneFrame className="w-[15rem] sm:w-[16.5rem]">
              <div className="flex h-full flex-col px-3 pb-4 pt-8">
                <div className="flex items-center justify-between px-1 text-[0.7rem] text-[#A3A9A5]">
                  <span className="tabular">9:41</span>
                  <motion.svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    animate={{ opacity: on ? 1 : 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
                  </motion.svg>
                </div>
                <div className="mt-4 rounded-2xl bg-[#1A1E1C] p-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[0.8rem] text-[#ECEAE4]">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 text-[#5DB592]"
                        fill="currentColor"
                      >
                        <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
                      </svg>
                      Airplane mode
                    </span>
                    <span
                      className={`relative h-5 w-9 rounded-full transition-colors duration-500 delay-500 ${on ? "bg-[#5DB592]" : "bg-[#3a3f47]"}`}
                    >
                      <motion.span
                        className="absolute top-0.5 h-4 w-4 rounded-full bg-[#ECEAE4]"
                        initial={false}
                        animate={{ x: on ? 18 : 2 }}
                        transition={{ type: "spring", stiffness: 380, damping: 26, delay: 0.5 }}
                      />
                    </span>
                  </div>
                </div>
                <div className="mt-auto">
                  <AnimatedBoard
                    frames={LOOP_FRAMES}
                    autoplay
                    loop
                    speed={1400}
                    endHold={2000}
                    bare
                    label=""
                  />
                  <p className="mt-3 text-center text-[0.75rem] text-[#A3A9A5]">Still playing.</p>
                </div>
              </div>
            </PhoneFrame>
            <motion.div
              className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: on ? 1 : 0 }}
              transition={{ duration: 1.2, ease: EASE }}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
