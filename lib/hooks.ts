"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const noop = () => () => {};

/** False during server render and hydration, true afterwards. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/**
 * Reduced-motion preference that is always false until hydration finishes,
 * so the first client render matches the static HTML.
 */
export function useCalmMotion(): boolean {
  const reduce = useReducedMotion();
  const mounted = useMounted();
  return mounted && Boolean(reduce);
}

/**
 * Counts up every `interval` ms while `active` is true (used by the small
 * looping demos; pass the element's in-view state so they pause off-screen).
 */
export function useTicker(interval: number, active: boolean): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setTick((t) => t + 1), interval);
    return () => clearInterval(id);
  }, [interval, active]);
  return tick;
}
