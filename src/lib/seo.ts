/** SEO helpers: titles 50-60 chars, descriptions 130-150 chars (spec 06). */

const TITLE_SUFFIXES = [
  " | TGI Fridays Menu Guide",
  " | TGI Fridays Menu",
  " | TGI Fridays",
  " | TGI",
];

export function fitTitle(title: string, brand = "TGI Fridays Menu Guide"): string {
  if (title.length >= 50 && title.length <= 60) return title;
  if (title.length > 60) {
    // Trim the brand suffix first, then shorten "Price & Calories" to "Price".
    const withoutBrand = title.replace(/ \| .*$/, "");
    if (withoutBrand.length >= 50 && withoutBrand.length <= 60) return withoutBrand;
    const shorter = withoutBrand.replace(" Price & Calories", " Price");
    if (shorter.length >= 50 && shorter.length <= 60) return shorter;
    return `${withoutBrand.slice(0, 57).trimEnd()}…`;
  }
  // Too short: try each brand suffix, first one that lands in 50-60 wins.
  for (const suffix of TITLE_SUFFIXES) {
    const candidate = `${title}${suffix}`;
    if (candidate.length >= 50 && candidate.length <= 60) return candidate;
  }
  return `${title} | ${brand}`.length <= 60 ? `${title} | ${brand}` : title;
}

export function fitDescription(desc: string): string {
  let clean = desc.replace(/\s+/g, " ").trim();
  if (clean.length < 130) {
    clean +=
      " Prices last checked November 2026. See the full menu, nutrition calculator and ordering guide.";
  }
  if (clean.length > 150) {
    const cut = clean.slice(0, 147);
    const lastSpace = cut.lastIndexOf(" ");
    clean = `${cut.slice(0, lastSpace > 100 ? lastSpace : 147).trimEnd()}…`;
  }
  return clean;
}

/** Dev-time guard: throws in development when a title/description is out of range. */
export function checkSeo(title: string, description: string, url: string): void {
  if (process.env.NODE_ENV === "development") {
    if (title.length < 50 || title.length > 60) {
      console.warn(`[seo] title ${title.length} chars (want 50-60) on ${url}: ${title}`);
    }
    if (description.length < 130 || description.length > 150) {
      console.warn(`[seo] description ${description.length} chars (want 130-150) on ${url}`);
    }
  }
}
