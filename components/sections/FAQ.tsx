import { formatSize, release } from "@/config/release";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ITEMS: AccordionItem[] = [
  {
    question: "Is it free?",
    answer: (
      <p>Yes. Chess Master is free, with no ads, no in-app purchases and no account to create.</p>
    ),
  },
  {
    question: "Does it need internet?",
    answer: (
      <p>
        No. The engine, analysis, puzzles and saved games all live on your phone, so everything
        works in airplane mode. Wi-Fi play needs both phones on the same Wi-Fi network or hotspot,
        but not an internet connection.
      </p>
    ),
  },
  {
    question: "Is it on the Play Store?",
    answer: (
      <p>
        Not at the moment. You can download the APK from this site and install it directly. See
        &ldquo;How to install&rdquo; above.
      </p>
    ),
  },
  {
    question: "Is the APK safe?",
    answer: (
      <>
        <p>
          The APK is built from the app&apos;s source code and signed by the developer. It asks only
          for network access, used for Wi-Fi play on your local network, and vibration, used for
          haptics. It does not ask for your contacts, location, camera, microphone or files.
        </p>
        <p>
          To check the download is the one published here, compare its SHA-256 checksum with the one
          in the Download section.
        </p>
      </>
    ),
  },
  {
    question: "How do I play on Wi-Fi?",
    answer: (
      <>
        <p>
          Connect both phones to the same Wi-Fi network, or turn on a hotspot on one phone and join
          it from the other. Open Play on Wi-Fi on both phones; each one shows the other under
          Nearby players. Tap the other player&apos;s name, choose your colour and time control, and
          they accept the challenge on their phone.
        </p>
        <p>
          If the phones can&apos;t see each other, tap Connect by IP address on one phone and type
          the address shown on the same screen of the other phone.
        </p>
      </>
    ),
  },
  {
    question: "Which Android versions does it support?",
    answer: (
      <p>
        {release.minAndroid} or newer. The download is {formatSize(release.sizeBytes)}, because it
        includes the chess engine and works for all common phone processors.
      </p>
    ),
  },
  {
    question: "Why does Android warn me about unknown apps?",
    answer: (
      <p>
        Android shows this for any app installed from outside the Play Store. It asks you to allow
        your browser (or file manager) to install apps. You can switch that permission off again in
        Settings after installing.
      </p>
    ),
  },
  {
    question: "Where do the puzzles come from?",
    answer: (
      <p>
        They were made for Chess Master with the Stockfish engine: positions from engine games where
        exactly one move wins, each checked by Stockfish so the solution is clear. There are 255 of
        them: 93 checkmates in one and 162 positions where one move wins material or the game.
      </p>
    ),
  },
  {
    question: "Is the source code available?",
    answer: (
      <p>
        Yes. Chess Master includes Stockfish, which is licensed under the GNU GPL version 3, so the
        app&apos;s source code is published:{" "}
        <a href={release.sourceUrl}>{release.sourceUrl.replace("https://", "")}</a>.
      </p>
    ),
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative border-t border-hairline py-24 lg:py-36"
    >
      <Container className="grid gap-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" title="Questions" />
        </div>
        <div className="lg:col-span-8">
          <Accordion items={ITEMS} />
        </div>
      </Container>
    </section>
  );
}
