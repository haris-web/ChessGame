/**
 * Everything the Download section, footer and metadata say about the release.
 * Update this file (and only this file) when you publish a new APK.
 * See README "Publishing a new version".
 */
export const release = {
  /** App version shown to visitors (matches app.json "version"). */
  version: "1.0.0",
  /** Direct download link to the APK attached to a GitHub Release. */
  apkUrl:
    "https://github.com/haris-web/chess-master-releases/releases/download/v1.0.0/chess-master-1.0.0.apk",
  /** Page listing every release, used for "All versions". */
  releasesUrl: "https://github.com/haris-web/chess-master-releases/releases",
  /** File size in bytes, from the APK itself. */
  sizeBytes: 112_439_456,
  /** Lowest supported Android version (minSdkVersion 24). */
  minAndroid: "Android 7.0",
  /** Build date, ISO format. */
  updatedAt: "2026-12-18",
  /** SHA-256 of the APK, lowercase hex. */
  sha256: "ab8b290cb72428bbd492fb8f2e8c1dd56d7b54399231578635ba6e6efc2d3428",
  /** Public source code of the app (required by Stockfish's GPLv3 licence). */
  sourceUrl: "https://github.com/haris-web/chess-master-app",
  /** Public address of this website, no trailing slash. */
  siteUrl: "https://chess-master-app.vercel.app",
  /** Android package name. */
  packageName: "com.haris.chessmaster",
} as const;

export function formatSize(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
