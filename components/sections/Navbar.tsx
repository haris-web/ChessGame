"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { release } from "@/config/release";
import { DownloadIcon } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { EASE } from "@/lib/motion";
import { NAV_LINKS } from "@/lib/nav";

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const pick = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      let best = -Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line && r.top > best) {
          best = r.top;
          current = id;
        }
      }
      setActive(current);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
  }, []);
  return active;
}

export function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const menuButton = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const first = setTimeout(
      () => document.querySelector<HTMLAnchorElement>("#mobile-menu a")?.focus(),
      50,
    );
    return () => {
      clearTimeout(first);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid || open
            ? "border-b border-hairline bg-[color-mix(in_srgb,var(--ink)_78%,transparent)] backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <Container className="flex h-[4.5rem] items-center justify-between gap-6">
          <a
            href="#top"
            className="relative z-10 -m-2 rounded-lg p-2"
            aria-label="Chess Master, back to top"
          >
            <Logo />
          </a>

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "location" : undefined}
                    className={`group relative inline-flex min-h-11 items-center px-3.5 text-[0.95rem] transition-colors ${
                      active === link.id ? "text-ivory" : "text-muted hover:text-ivory"
                    }`}
                  >
                    {link.label}
                    {active !== link.id && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-1.5 h-px origin-left scale-x-0 bg-hairline-strong transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                      />
                    )}
                    {active === link.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3.5 bottom-1.5 h-px bg-jade"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-1.5">
            <ThemeToggle />
            <span className="hidden sm:block">
              <MagneticButton href={release.apkUrl} className="!min-h-11 !px-5 text-[0.95rem]">
                <DownloadIcon />
                Download APK
              </MagneticButton>
            </span>
            <button
              ref={menuButton}
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full text-ivory lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <motion.span
                  className="absolute left-0 top-0 h-[1.5px] w-5 bg-current"
                  animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 top-[6px] h-[1.5px] w-5 bg-current"
                  animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.4 : 1 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.span
                  className="absolute left-0 top-[12px] h-[1.5px] w-5 bg-current"
                  animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-0 -z-10 flex flex-col bg-ink pt-[4.5rem] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <nav aria-label="Sections" className="flex-1 overflow-y-auto">
              <Container>
                <motion.ul
                  className="pt-6"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
                  }}
                >
                  {NAV_LINKS.map((link) => (
                    <motion.li
                      key={link.id}
                      className="border-b border-hairline"
                      variants={{
                        hidden: { opacity: 0, y: 24 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                      }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        className="flex min-h-16 items-center justify-between py-4 font-display text-[2.1rem] leading-none text-ivory"
                      >
                        {link.label}
                        {active === link.id && (
                          <span className="h-2 w-2 rounded-full bg-jade" aria-hidden="true" />
                        )}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: 0.4, duration: 0.6, ease: EASE },
                  }}
                  className="py-8"
                >
                  <a
                    href={release.apkUrl}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-jade px-6 font-semibold text-on-jade"
                  >
                    <DownloadIcon />
                    Download APK
                  </a>
                  <p className="mt-3 text-center text-[0.9rem] text-muted">
                    Free for Android. Version {release.version}.
                  </p>
                </motion.div>
              </Container>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
