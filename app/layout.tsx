import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";

import { release } from "@/config/release";
import { BackToTop } from "@/components/ui/BackToTop";
import { Cursor } from "@/components/ui/Cursor";
import { kingShapes } from "@/components/ui/Logo";
import { Providers } from "@/components/ui/Providers";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PRE_PAINT_SCRIPT } from "@/components/ui/ThemeToggle";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
  preload: true,
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
  preload: true,
});

const TITLE = "Chess Master — Free Offline Chess for Android";
const DESCRIPTION =
  "Play the Stockfish engine at 8 levels, a friend on one phone, or a nearby player over Wi-Fi. Game analysis, 255 puzzles and chess clocks, all offline, with no ads and no login.";

const OG_ALT =
  "Chess Master: free offline chess for Android. The final position of the Opera Game, 17.Rd8 checkmate.";

export const metadata: Metadata = {
  metadataBase: new URL(release.siteUrl),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Chess Master",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Chess Master",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.png", alt: OG_ALT }],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#111413",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Chess Master",
  operatingSystem: "Android",
  applicationCategory: "GameApplication",
  description: DESCRIPTION,
  softwareVersion: release.version,
  fileSize: `${Math.round(release.sizeBytes / 1024 / 1024)}MB`,
  downloadUrl: release.apkUrl,
  url: release.siteUrl,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrument.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-screen bg-ink text-ivory">
        <a
          href="#main"
          className="fixed left-4 top-3 z-[90] -translate-y-24 rounded-full bg-jade px-5 py-3 font-semibold text-on-jade transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <div
          className="intro-overlay fixed inset-0 z-[100] place-items-center bg-ink"
          aria-hidden="true"
        >
          <svg viewBox="0 0 100 100" className="intro-king h-24 w-24">
            <rect className="intro-tile" width="100" height="100" rx="24" fill="#1F3D33" />
            {kingShapes("#E2C286", "intro-part")}
          </svg>
        </div>

        <Providers>
          <ScrollProgress />
          {children}
          <BackToTop />
          <Cursor />
        </Providers>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
