import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a plain HTML/CSS/JS site to
  // `out/`, which can be uploaded to any shared hosting (public_html).
  // There is no Node.js server at request time, so blog posts from the
  // CMS are baked in at build time — publish a post, then rebuild and
  // re-upload to make it appear. See README "Deploy (shared hosting)".
  output: "export",
  // Folder URLs (/menu/appetizers/ -> out/menu/appetizers/index.html),
  // which Apache/shared hosting serves without any rewrite rules.
  trailingSlash: true,
  images: {
    // No image-optimization server in a static export; serve files as-is.
    unoptimized: true,
    // Blog featured images are served from the CMS subdomain.
    remotePatterns: [{ protocol: "https", hostname: "cms.tgifridaysmenu.co" }],
  },
  // NOTE: cacheComponents and partialPrefetching were removed — Next.js
  // does not support them with output: "export".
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
