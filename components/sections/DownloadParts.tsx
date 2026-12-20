"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { EASE, ONCE } from "@/lib/motion";

export function CopyChecksum({ sha256 }: { sha256: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sha256);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="flex flex-col gap-2 rounded-[1.1rem] bg-surface px-5 py-4 ring-1 ring-inset ring-hairline sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-[0.82rem] text-muted">SHA-256 checksum</p>
        <p className="tabular mt-0.5 break-all text-[0.88rem] leading-snug text-ivory">{sha256}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-4 text-[0.9rem] text-ivory ring-1 ring-inset ring-hairline-strong transition-colors hover:bg-raised"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ install steps */

function StepDownload() {
  return (
    <svg viewBox="0 0 64 48" className="h-12 w-16" fill="none" aria-hidden="true">
      <rect
        x="18"
        y="2"
        width="28"
        height="44"
        rx="5"
        stroke="currentColor"
        strokeOpacity=".35"
        strokeWidth="1.5"
      />
      <motion.g
        variants={{
          hidden: { y: -10, opacity: 0 },
          show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE, delay: 0.2 } },
        }}
      >
        <path
          d="M32 12v14m0 0-5-5m5 5 5-5"
          stroke="var(--jade)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
      <rect x="24" y="33" width="16" height="3" rx="1.5" fill="currentColor" fillOpacity=".2" />
      <motion.rect
        x="24"
        y="33"
        width="16"
        height="3"
        rx="1.5"
        fill="var(--jade)"
        style={{ originX: 0 }}
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 1.1, ease: EASE, delay: 0.6 } },
        }}
      />
    </svg>
  );
}

function StepAllow() {
  return (
    <svg viewBox="0 0 64 48" className="h-12 w-16" fill="none" aria-hidden="true">
      <rect
        x="6"
        y="12"
        width="52"
        height="24"
        rx="6"
        stroke="currentColor"
        strokeOpacity=".35"
        strokeWidth="1.5"
      />
      <rect x="12" y="20" width="22" height="3" rx="1.5" fill="currentColor" fillOpacity=".35" />
      <rect x="12" y="26" width="14" height="3" rx="1.5" fill="currentColor" fillOpacity=".2" />
      <rect x="38" y="18" width="14" height="12" rx="6" fill="currentColor" fillOpacity=".2" />
      <motion.rect
        x="38"
        y="18"
        width="14"
        height="12"
        rx="6"
        fill="var(--jade)"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.3, delay: 0.7 } },
        }}
      />
      <motion.circle
        cx="44"
        cy="24"
        r="4.2"
        fill="#ECEAE4"
        variants={{
          hidden: { x: 0 },
          show: { x: 2, transition: { type: "spring", stiffness: 400, damping: 22, delay: 0.6 } },
        }}
      />
    </svg>
  );
}

function StepInstall() {
  return (
    <svg viewBox="0 0 64 48" className="h-12 w-16" fill="none" aria-hidden="true">
      <rect
        x="18"
        y="2"
        width="28"
        height="44"
        rx="5"
        stroke="currentColor"
        strokeOpacity=".35"
        strokeWidth="1.5"
      />
      <rect x="24" y="10" width="16" height="16" rx="4" fill="currentColor" fillOpacity=".15" />
      <path
        d="M28.5 22c0-2 2-2.5 3-3.5l-2.5.5c-.8-.4-.6-1.6.4-2.3l2.4-2 .3-1.3 1 1.2c2 .5 3.2 3.2 2.5 7.4z"
        fill="var(--jade)"
      />
      <motion.rect
        x="23"
        y="32"
        width="18"
        height="7"
        rx="3.5"
        fill="var(--jade)"
        style={{ originX: "50%", originY: "50%", transformBox: "fill-box" }}
        variants={{
          hidden: { scale: 1 },
          show: { scale: [1, 0.86, 1], transition: { duration: 0.45, delay: 0.9 } },
        }}
      />
    </svg>
  );
}

const STEPS = [
  {
    art: StepDownload,
    title: "Download the APK",
    body: "Tap Download APK on your phone. The file saves to your Downloads.",
  },
  {
    art: StepAllow,
    title: "Allow the install",
    body: "When Android asks, allow \u201cInstall unknown apps\u201d for your browser. You only need to do this once.",
  },
  {
    art: StepInstall,
    title: "Open and install",
    body: "Open the downloaded file and tap Install. Chess Master appears with your other apps.",
  },
];

export function InstallSteps() {
  return (
    <motion.ol
      className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-5"
      initial="hidden"
      whileInView="show"
      viewport={ONCE}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35 } } }}
    >
      {STEPS.map((s, i) => (
        <motion.li
          key={s.title}
          className="text-muted"
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
          }}
        >
          <div className="flex h-20 items-center rounded-xl bg-surface px-4 ring-1 ring-inset ring-hairline">
            <s.art />
          </div>
          <h4 className="mt-4 flex items-baseline gap-2 text-ivory">
            <span className="font-display text-[1.2rem] text-jade">{i + 1}</span>
            <span className="font-semibold">{s.title}</span>
          </h4>
          <p className="mt-1 text-[0.95rem]">{s.body}</p>
        </motion.li>
      ))}
    </motion.ol>
  );
}
