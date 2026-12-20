import QRCode from "qrcode";

import { formatDate, formatSize, release } from "@/config/release";
import { DownloadIcon } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScrollGlow } from "@/components/ui/ScrollGlow";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { CopyChecksum, InstallSteps } from "./DownloadParts";

/** Runs at build time: the QR code is plain SVG in the page, no external service. */
async function qrSvg(url: string): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 0,
    color: { dark: "#111413", light: "#00000000" },
  });
}

export async function Download() {
  const qr = await qrSvg(release.apkUrl);
  const facts = [
    { label: "Version", value: release.version },
    { label: "File size", value: formatSize(release.sizeBytes) },
    { label: "Needs", value: `${release.minAndroid} or newer` },
    { label: "Updated", value: formatDate(release.updatedAt) },
  ];

  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="relative overflow-hidden border-t border-hairline py-24 lg:py-36"
    >
      <ScrollGlow />
      <Container className="relative">
        <SectionHeading id="download-title" title="Download Chess Master" align="center">
          <p className="mx-auto">
            Free, for Android phones. Install the APK directly from this site.
          </p>
        </SectionHeading>

        <Reveal delay={0.3} className="mt-10 flex flex-col items-center">
          <MagneticButton href={release.apkUrl} className="!min-h-14 !px-8 text-[1.08rem]">
            <DownloadIcon />
            Download APK
          </MagneticButton>
          <a
            href={release.releasesUrl}
            className="mt-4 inline-flex min-h-11 items-center text-[0.95rem] text-muted underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-ivory"
          >
            All versions and release notes
          </a>
        </Reveal>

        <RevealGroup
          as="dl"
          stagger={0.07}
          className="mx-auto mt-12 grid max-w-[48rem] grid-cols-2 gap-px overflow-hidden rounded-[1.1rem] bg-hairline ring-1 ring-inset ring-hairline sm:grid-cols-4"
        >
          {facts.map((f) => (
            <RevealItem key={f.label} className="bg-surface px-5 py-4">
              <dt className="text-[0.82rem] text-muted">{f.label}</dt>
              <dd className="mt-0.5 text-[1.02rem] text-ivory">{f.value}</dd>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mx-auto mt-3 max-w-[48rem]">
          <CopyChecksum sha256={release.sha256} />
        </div>

        <div className="mx-auto mt-20 grid max-w-[60rem] gap-12 lg:grid-cols-[1fr_15rem] lg:gap-16">
          <div>
            <h3 className="font-display text-[1.75rem] text-ivory">How to install</h3>
            <InstallSteps />
            <p className="mt-8 max-w-[34rem] rounded-xl bg-surface p-5 text-[0.95rem] text-muted ring-1 ring-inset ring-hairline">
              <span className="text-ivory">Stay safe:</span> only download Chess Master from this
              site. If you want to be sure the file is the one published here, compare its SHA-256
              checksum with the one above.
            </p>
          </div>
          <Reveal kind="scale" delay={0.15} className="hidden lg:block">
            <div className="rounded-[1.2rem] bg-[#ECEAE4] p-5">
              <div
                className="aspect-square w-full [&_svg]:h-full [&_svg]:w-full"
                role="img"
                aria-label="QR code that opens the APK download link"
                dangerouslySetInnerHTML={{ __html: qr }}
              />
            </div>
            <p className="mt-3 text-center text-[0.9rem] text-muted">
              On a computer? Scan this with your phone to download.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
