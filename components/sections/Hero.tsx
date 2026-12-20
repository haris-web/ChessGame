import { release } from "@/config/release";
import { buttonClass, DownloadIcon } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";

import { HeroBackdrop } from "./HeroBackdrop";
import { HeroBoard } from "./HeroBoard";

const HEADLINE = [
  ["Grandmaster", "chess."],
  ["Zero", "internet."],
];
const FACTS = ["Stockfish engine", "8 levels", "100% offline", "No ads"];

/**
 * The headline is server-rendered and animated with CSS only, so it is the
 * first thing painted (it is the LCP element) and never waits for JavaScript.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-[4.5rem]">
      <HeroBackdrop />
      <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-x-10 gap-y-14 pb-20 pt-10 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:pb-24 lg:pt-6">
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
          <h1
            id="hero-title"
            className="font-display text-[3.3rem] leading-[0.98] tracking-[-0.035em] text-ivory xs:text-[3.7rem] sm:text-[4.4rem] lg:text-[5.1rem] xl:text-[5.9rem]"
          >
            {HEADLINE.map((line, l) => (
              <span key={l} className="block">
                {line.map((word, w) => (
                  <span key={word}>
                    <span className="rise-word" style={{ ["--i" as string]: l * 2 + w }}>
                      {word}
                    </span>
                    {w < line.length - 1 ? " " : null}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div>
            <p
              className="hero-in mt-7 max-w-[31rem] text-[1.12rem] leading-relaxed text-muted lg:text-[1.2rem]"
              style={{ ["--d" as string]: "380ms" }}
            >
              Chess Master puts the Stockfish engine, full game analysis, 255 puzzles and Wi-Fi play
              between two phones on your Android phone. All of it works offline, and there are no
              ads.
            </p>
            <div
              className="hero-in mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap"
              style={{ ["--d" as string]: "500ms" }}
            >
              <MagneticButton href={release.apkUrl}>
                <DownloadIcon />
                Download APK
              </MagneticButton>
              <a href="#story" className={buttonClass("quiet")}>
                See it play
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem] text-muted">
              {FACTS.map((fact, i) => (
                <li
                  key={fact}
                  className="hero-in flex items-center gap-5"
                  style={{ ["--d" as string]: `${640 + i * 70}ms` }}
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="inline-block h-[7px] w-[7px] rotate-45 bg-jade/70"
                    />
                  )}
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="order-1 mx-auto w-full min-w-0 max-w-[34rem] lg:order-2 lg:col-span-6 lg:max-w-none lg:pl-4 xl:pl-8">
          <HeroBoard />
        </div>
      </Container>
    </section>
  );
}
