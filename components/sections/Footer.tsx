import { release } from "@/config/release";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { NAV_LINKS } from "@/lib/nav";

const CREDITS = [
  {
    name: "Stockfish",
    text: "chess engine by the Stockfish developers, GNU GPL v3.",
    link: { href: release.sourceUrl, label: "App source code" },
  },
  {
    name: "Chess pieces",
    text: "“cburnett” set by Colin M.L. Burnett, CC BY-SA 3.0 (the Ivory set is a recolouring). Minimal set: original artwork.",
    link: {
      href: "https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces",
      label: "Wikimedia Commons",
    },
  },
  {
    name: "The Opera Game",
    text: "Paul Morphy vs Duke Karl of Brunswick and Count Isouard, Paris 1858. Public domain.",
  },
  {
    name: "Fonts",
    text: "Fraunces and Instrument Sans, SIL Open Font License 1.1.",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline pb-10 pt-16 lg:pt-20">
      <Container>
        <RevealGroup
          stagger={0.1}
          className="grid gap-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-12"
        >
          <RevealItem className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-[20rem] text-muted">
              Free offline chess for Android. No ads, no login, no internet needed.
            </p>
            <a
              href={release.apkUrl}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-ivory underline decoration-jade underline-offset-4"
            >
              Download APK, version {release.version}
            </a>
          </RevealItem>

          <RevealItem className="lg:col-span-2">
            <nav aria-label="Footer">
              <ul className="space-y-1">
                {[...NAV_LINKS, { id: "download", label: "Download" }].map((l) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      className="group relative inline-flex min-h-11 items-center text-muted transition-colors hover:text-ivory"
                    >
                      {l.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-2.5 h-px origin-left scale-x-0 bg-jade transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </RevealItem>

          <RevealItem className="lg:col-span-6">
            <h2 className="text-[0.95rem] font-semibold text-ivory">Credits and licences</h2>
            <dl className="mt-4 space-y-4 text-[0.92rem]">
              {CREDITS.map((c) => (
                <div key={c.name}>
                  <dt className="text-ivory">{c.name}</dt>
                  <dd className="text-muted">
                    {c.text}{" "}
                    {c.link && (
                      <a
                        href={c.link.href}
                        className="text-ivory underline decoration-hairline-strong underline-offset-4 hover:decoration-jade"
                      >
                        {c.link.label}
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </RevealItem>
        </RevealGroup>

        <div className="mt-16 flex flex-col gap-2 border-t border-hairline pt-6 text-[0.88rem] text-muted sm:flex-row sm:justify-between">
          <p>© 2026 Chess Master. Made by Haris.</p>
          <p>Not affiliated with any chess website or federation.</p>
        </div>
      </Container>
    </footer>
  );
}
