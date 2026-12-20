"use client";

import { useSyncExternalStore } from "react";

const KEY = "cm-theme";

function read(): "dark" | "light" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function setTheme(next: "dark" | "light") {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage can be blocked (private mode, strict settings); the toggle still works for this visit.
  }
  listeners.forEach((l) => l());
}

/** Switches between the dark default and the ivory light mode; remembered in localStorage. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, read, () => "dark");
  const light = theme === "light";
  return (
    <button
      type="button"
      onClick={() => setTheme(light ? "dark" : "light")}
      className={`grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:text-ivory ${className}`}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={light}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
        {light ? (
          <path
            d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </button>
  );
}

/** Inline script (runs before paint) that applies the saved theme and decides whether the intro plays. */
export const PRE_PAINT_SCRIPT = `(function(){var d=document.documentElement;try{if(localStorage.getItem("${KEY}")==="light")d.dataset.theme="light"}catch(e){}try{var m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!m&&!sessionStorage.getItem("cm-intro")){d.dataset.intro="play";sessionStorage.setItem("cm-intro","1")}}catch(e){}})();`;
