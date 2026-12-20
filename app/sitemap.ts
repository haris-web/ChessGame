import type { MetadataRoute } from "next";

import { release } from "@/config/release";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${release.siteUrl}/`,
      lastModified: new Date(`${release.updatedAt}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
