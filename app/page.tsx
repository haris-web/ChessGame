import dynamic from "next/dynamic";

import { Download } from "@/components/sections/Download";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Screens } from "@/components/sections/Screens";

// Interactive sections below the fold get their own JavaScript chunks. They
// are still rendered to static HTML at build time (no layout shift, good for
// SEO); only their scripts load separately.
const ScrollStory = dynamic(() =>
  import("@/components/sections/ScrollStory").then((m) => m.ScrollStory),
);
const GameModes = dynamic(() => import("@/components/sections/GameModes").then((m) => m.GameModes));
const EngineLevels = dynamic(() =>
  import("@/components/sections/EngineLevels").then((m) => m.EngineLevels),
);
const Analysis = dynamic(() => import("@/components/sections/Analysis").then((m) => m.Analysis));
const Puzzle = dynamic(() => import("@/components/sections/Puzzle").then((m) => m.Puzzle));
const Customisation = dynamic(() =>
  import("@/components/sections/Customisation").then((m) => m.Customisation),
);
const Features = dynamic(() => import("@/components/sections/Features").then((m) => m.Features));
const Privacy = dynamic(() => import("@/components/sections/Privacy").then((m) => m.Privacy));

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ScrollStory />
        <GameModes />
        <EngineLevels />
        <Analysis />
        <Puzzle />
        <Customisation />
        <Features />
        <Privacy />
        <Screens />
        <Download />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
