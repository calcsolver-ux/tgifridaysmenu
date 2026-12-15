// Blog CMS integration — posts live on the CMS subdomain and are rendered
// on the main domain under /blog/<slug>.
//
// The CMS is expected to be WordPress with its REST API enabled:
//   GET {CMS_BASE_URL}/wp-json/wp/v2/posts?status=publish&_embed=1
// Checked 2026-12-15: cms.tgifridaysmenu.co did not resolve/serve publicly
// yet, so every fetch here fails soft to an empty list and the blog shows
// a graceful empty state until the CMS is live. See README "Blog / CMS
// setup" for exactly what to configure on the CMS side.
//
// The site is a static export (output: "export"), so posts are fetched
// at BUILD time and baked into the HTML in out/. Publishing a post in
// the CMS does not change the live site by itself: run `npm run build`
// again and re-upload out/ to make the new post (and its
// sitemap-blogs.xml entry) appear. See README "Deploy (shared hosting)".

/** Single config point for the CMS origin. Override with CMS_BASE_URL env. */
export const CMS_BASE_URL = (
  process.env.CMS_BASE_URL ?? "https://cms.tgifridaysmenu.co"
).replace(/\/$/, "");

export interface CmsPost {
  slug: string;
  title: string;
  excerpt: string;
  /** Sanitized HTML from the CMS editor. */
  contentHtml: string;
  datePublished: string; // ISO date
  dateModified: string; // ISO date
  imageUrl?: string;
  imageAlt?: string;
}

interface WpPost {
  slug?: string;
  date?: string;
  modified?: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: {
    "wp:featuredmedia"?: { source_url?: string; alt_text?: string }[];
  };
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#039;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
  "&hellip;": "…",
  "&mdash;": "—",
  "&ndash;": "–",
  "&rsquo;": "’",
  "&lsquo;": "‘",
  "&rdquo;": "”",
  "&ldquo;": "“",
};

export function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&[a-z]+;|&#039;/gi, (m) => ENTITIES[m.toLowerCase()] ?? m);
}

export function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Minimal HTML sanitizer for CMS content. The CMS is our own, but post
 * HTML is still treated as untrusted markup: scripts, iframes, forms,
 * event handlers and javascript: URLs are stripped before rendering.
 */
export function sanitizeHtml(html: string): string {
  return html
    .replace(/<(script|style|iframe|form|object|embed|link|meta)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|form|object|embed|link|meta)\b[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, ' $1="#"');
}

function toPost(wp: WpPost): CmsPost | null {
  if (!wp.slug || !wp.title?.rendered) return null;
  const media = wp._embedded?.["wp:featuredmedia"]?.[0];
  return {
    slug: wp.slug,
    title: stripTags(wp.title.rendered),
    excerpt: stripTags(wp.excerpt?.rendered ?? ""),
    contentHtml: sanitizeHtml(wp.content?.rendered ?? ""),
    datePublished: wp.date ?? new Date().toISOString(),
    dateModified: wp.modified ?? wp.date ?? new Date().toISOString(),
    imageUrl: media?.source_url,
    imageAlt: media?.alt_text ? decodeEntities(media.alt_text) : undefined,
  };
}

async function fetchWpPosts(query: string): Promise<CmsPost[]> {
  try {
    const res = await fetch(
      `${CMS_BASE_URL}/wp-json/wp/v2/posts?status=publish&_embed=1&per_page=100${query}`,
      {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) return [];
    const data: unknown = await res.json();
    if (!Array.isArray(data)) return [];
    return data
      .map((p) => toPost(p as WpPost))
      .filter((p): p is CmsPost => p !== null);
  } catch {
    // CMS unreachable / not set up yet — blog renders its empty state.
    return [];
  }
}

/** All published posts, newest first. Empty until the CMS is live. */
export async function getCmsPosts(): Promise<CmsPost[]> {
  const posts = await fetchWpPosts("");
  return posts.sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
}

/** One published post by slug, or null. */
export async function getCmsPost(slug: string): Promise<CmsPost | null> {
  const posts = await fetchWpPosts(`&slug=${encodeURIComponent(slug)}`);
  return posts[0] ?? null;
}
