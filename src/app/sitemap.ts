import type { Metadata } from "next";
import type { MetadataRoute } from "next";
import { CATEGORIES, DISHES } from "@/data/menu";
import { LEGAL_PAGES } from "@/data/legal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Sitemap",
};

// Blog post URLs are NOT listed here — they are generated dynamically
// from the CMS in /sitemap-blogs.xml (referenced from robots.txt).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-05");
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE.baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
  ];
  for (const c of CATEGORIES) {
    entries.push({
      url: `${SITE.baseUrl}/${c.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }
  for (const d of DISHES) {
    entries.push({
      url: `${SITE.baseUrl}/${d.category}/${d.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }
  for (const tool of [
    "tgi-fridays-nutrition-calculator",
    "tgi-fridays-allergen-menu",
    "tgi-fridays-ordering-guide",
  ]) {
    entries.push({
      url: `${SITE.baseUrl}/${tool}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }
  entries.push({
    url: `${SITE.baseUrl}/blog`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  });
  for (const l of LEGAL_PAGES) {
    entries.push({
      url: `${SITE.baseUrl}/${l.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: l.slug === "faq" ? 0.8 : 0.5,
    });
  }
  entries.push({
    url: `${SITE.baseUrl}/tgi-fridays-happy-hour-menu-price`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  });
  return entries;
}
