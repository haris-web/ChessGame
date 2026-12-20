"use client";

import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  type PanInfo,
} from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactElement } from "react";

import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { EASE, ONCE } from "@/lib/motion";

import { ComputerMock, HomeMock, PuzzleMock, ReviewMock, StatsMock, WifiMock } from "./ScreenMocks";

export interface ScreenItem {
  id: string;
  title: string;
  caption: string;
  image: string | null;
}

const MOCKS: Record<string, () => ReactElement> = {
  home: HomeMock,
  computer: ComputerMock,
  review: ReviewMock,
  puzzles: PuzzleMock,
  wifi: WifiMock,
  stats: StatsMock,
};

/**
 * Horizontal, draggable phone carousel. Snaps to the nearest phone on release;
 * phones tilt slightly with drag speed. Arrow buttons and the arrow keys move
 * one phone at a time.
 */
export function ScreensCarousel({ items }: { items: ScreenItem[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [bounds, setBounds] = useState({ min: 0, step: 280 });
  const x = useMotionValue(0);
  const velocity = useVelocity(x);
  const tilt = useSpring(useTransform(velocity, [-2000, 0, 2000], [16, 0, -16]), {
    stiffness: 200,
    damping: 24,
  });

  useEffect(() => {
    const measure = () => {
      const v = viewport.current;
      const t = track.current;
      const first = t?.children[0] as HTMLElement | undefined;
      const second = t?.children[1] as HTMLElement | undefined;
      if (!v || !t || !first) return;
      const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
      const min = Math.min(0, v.clientWidth - t.scrollWidth);
      setBounds({ min, step });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    return () => ro.disconnect();
  }, []);

  const lastIndex = Math.max(0, Math.min(items.length - 1, Math.ceil(-bounds.min / bounds.step)));

  const go = (i: number) => {
    const next = Math.max(0, Math.min(lastIndex, i));
    setIndex(next);
    animate(x, Math.max(bounds.min, -next * bounds.step), { duration: 0.7, ease: EASE });
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const projected = x.get() + info.velocity.x * 0.2;
    go(Math.round(-projected / bounds.step));
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div className="mt-12 lg:mt-16">
      <div
        ref={viewport}
        role="region"
        aria-roledescription="carousel"
        aria-label="App screens"
        tabIndex={0}
        onKeyDown={onKey}
        className="overflow-hidden py-6 pl-5 pr-5 [perspective:1400px] sm:pl-6 lg:pl-[max(2.5rem,calc((100vw-1200px)/2+2.5rem))]"
      >
        <motion.ul
          ref={track}
          className="flex w-max cursor-grab gap-5 active:cursor-grabbing sm:gap-8"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: bounds.min, right: 0 }}
          dragElastic={0.12}
          dragTransition={{ power: 0, bounceStiffness: 300, bounceDamping: 30 }}
          onDragEnd={onDragEnd}
          initial="hidden"
          whileInView="show"
          viewport={ONCE}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        >
          {items.map((item, i) => {
            const Mock = MOCKS[item.id];
            return (
              <motion.li
                key={item.id}
                className="group w-[13.5rem] shrink-0 sm:w-[15.5rem]"
                style={{ rotateY: tilt }}
                variants={{
                  hidden: { opacity: 0, y: 48 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
                }}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${items.length}: ${item.title}`}
              >
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                  <PhoneFrame label={`${item.title} screen`}>
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized screenshots
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    ) : (
                      <div className="pointer-events-none h-full" aria-hidden="true">
                        <Mock />
                      </div>
                    )}
                  </PhoneFrame>
                </div>
                <h3 className="mt-5 font-display text-[1.2rem] text-ivory">{item.title}</h3>
                <p className="mt-1 text-[0.92rem] text-muted">{item.caption}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      <div className="mx-auto mt-4 flex w-full max-w-[1200px] items-center gap-2 px-5 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className="grid h-11 w-11 place-items-center rounded-full text-ivory ring-1 ring-inset ring-hairline-strong transition-colors hover:bg-raised disabled:opacity-35"
          aria-label="Previous screen"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="M12.5 4 6.5 10l6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index >= lastIndex}
          className="grid h-11 w-11 place-items-center rounded-full text-ivory ring-1 ring-inset ring-hairline-strong transition-colors hover:bg-raised disabled:opacity-35"
          aria-label="Next screen"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="m7.5 4 6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="ml-3 text-[0.9rem] text-muted" aria-live="polite">
          {items[index].title}
        </span>
      </div>
    </div>
  );
}
