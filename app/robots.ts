import type { MetadataRoute } from "next";

import { release } from "@/config/release";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${release.siteUrl}/sitemap.xml`,
    host: release.siteUrl,
  };
}
