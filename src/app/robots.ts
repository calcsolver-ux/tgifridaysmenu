import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

// Prerender to a static file in out/ during `next build` (static export).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/wp-admin/"],
      },
    ],
    sitemap: [`${SITE.baseUrl}/sitemap.xml`, `${SITE.baseUrl}/sitemap-blogs.xml`],
  };
}
