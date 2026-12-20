import { existsSync } from "node:fs";
import { join } from "node:path";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { ScreensCarousel, type ScreenItem } from "./ScreensCarousel";

const SCREENS: Omit<ScreenItem, "image">[] = [
  { id: "home", title: "Home", caption: "Every mode one tap away." },
  { id: "computer", title: "Play vs Computer", caption: "Clocks, hints, undo and draw offers." },
  { id: "review", title: "Game review", caption: "Accuracy and a label for every move." },
  { id: "puzzles", title: "Puzzles", caption: "A rating that moves with every solve." },
  { id: "wifi", title: "Play on Wi-Fi", caption: "Tap a nearby player to send a challenge." },
  { id: "stats", title: "Statistics", caption: "Your results and local rating." },
];

/**
 * Runs at build time: a screen uses /public/screenshots/<id>.png (or .webp)
 * when that file exists, and a live mock-up otherwise.
 */
function withImages(): ScreenItem[] {
  const dir = join(process.cwd(), "public", "screenshots");
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return SCREENS.map((s) => {
    const file = ["webp", "png"]
      .map((ext) => `${s.id}.${ext}`)
      .find((f) => existsSync(join(dir, f)));
    return { ...s, image: file ? `${base}/screenshots/${file}` : null };
  });
}

export function Screens() {
  const items = withImages();
  const recreated = items.filter((i) => !i.image).map((i) => i.title);
  const realCount = items.length - recreated.length;
  return (
    <section
      id="screens"
      aria-labelledby="screens-title"
      className="relative overflow-hidden border-t border-hairline py-24 lg:py-36"
    >
      <Container>
        <SectionHeading id="screens-title" title="Inside the app">
          <p>Drag through the main screens, or use the arrow buttons.</p>
        </SectionHeading>
      </Container>
      <ScreensCarousel items={items} />
      {recreated.length > 0 && (
        <Container>
          <p className="mt-6 text-[0.85rem] text-muted">
            {realCount > 0
              ? "Screenshots from the app, except "
              : "Screens recreated from the app's layouts: "}
            {recreated.join(", ")}
            {realCount > 0
              ? ", which are recreated from the app's layouts with sample games."
              : ", shown with sample games."}
          </p>
        </Container>
      )}
    </section>
  );
}
