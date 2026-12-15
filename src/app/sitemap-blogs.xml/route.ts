// Blog sitemap: generated from the CMS at BUILD time and written to
// out/sitemap-blogs.xml by the static export. A newly published post
// appears here after the next `npm run build` + re-upload of out/.
// Referenced from robots.txt alongside the main /sitemap.xml. URLs are
// the public main-domain blog URLs, never the CMS subdomain.

import { getCmsPosts } from "@/lib/cms";
import { SITE } from "@/data/site";

// Prerender to a static file in out/ during `next build`.
export const dynamic = "force-static";

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getCmsPosts();
  const urls = [
    `  <url>\n    <loc>${SITE.baseUrl}/blog/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`,
    ...posts.map((p) => {
      const lastmod = new Date(p.dateModified);
      const lastmodTag = Number.isNaN(lastmod.getTime())
        ? ""
        : `\n    <lastmod>${lastmod.toISOString()}</lastmod>`;
      return `  <url>\n    <loc>${xmlEscape(`${SITE.baseUrl}/blog/${p.slug}/`)}</loc>${lastmodTag}\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`;
    }),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
