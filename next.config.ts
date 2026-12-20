import type { NextConfig } from "next";

/**
 * Static export (out/). Cache Components and Partial Prefetching are switched
 * off because Next.js does not support them with `output: "export"` yet.
 * Set NEXT_PUBLIC_BASE_PATH (e.g. "/chess-master-site") when the site is served
 * from a sub-folder such as a GitHub Pages project page.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
