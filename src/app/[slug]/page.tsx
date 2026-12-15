import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/data/menu";
import { LEGAL_PAGES, getLegalPage } from "@/data/legal";
import CategoryPage from "@/components/CategoryPage";
import LegalPageView from "@/components/LegalPageView";
import { fitTitle, fitDescription } from "@/lib/seo";
import { SITE } from "@/data/site";

export async function generateStaticParams() {
  const slugs = [
    ...CATEGORIES.map((c) => c.slug),
    ...LEGAL_PAGES.map((l) => l.slug),
    "tgi-fridays-happy-hour-menu-price", // standalone page in legal.ts
  ];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (category) {
    let catTitle = `${category.name} Menu Prices 2026 | TGI Fridays Menu`;
    if (catTitle.length < 50) catTitle += " & Nutrition";
    const title = fitTitle(catTitle);
    const description = fitDescription(
      `See every ${category.name} dish with 2026 prices, calories and allergens. Compare the full ${category.name} menu and find the best pick for your table.`,
    );
    return { title, description, alternates: { canonical: `${SITE.baseUrl}/${slug}/` } };
  }
  const legal = getLegalPage(slug);
  if (legal) {
    // Short legal titles get a full descriptive tail so they reach 50+ chars.
    const legalTitle =
      legal.title.length <= 16
        ? `${legal.title} — Independent TGI Fridays Menu Guide 2026`
        : legal.title;
    return {
      title: fitTitle(legalTitle),
      description: fitDescription(
        legal.intro ?? `${legal.title} — ${SITE.brand}. Independent guide, not affiliated with TGI Fridays.`,
      ),
      alternates: { canonical: `${SITE.baseUrl}/${slug}/` },
    };
  }
  return { title: "Page not found" };
}

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (getCategory(slug)) return <CategoryPage slug={slug} />;
  const legal = getLegalPage(slug);
  if (legal) return <LegalPageView page={legal} />;
  notFound();
}
