import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/data/menu";
import { POSTS, getPost } from "@/data/guides";
import { LEGAL_PAGES, getLegalPage } from "@/data/legal";
import CategoryPage from "@/components/CategoryPage";
import PostPage from "@/components/PostPage";
import LegalPageView from "@/components/LegalPageView";
import { fitTitle, fitDescription } from "@/lib/seo";
import { SITE } from "@/data/site";

export async function generateStaticParams() {
  const slugs = [
    ...CATEGORIES.map((c) => c.slug),
    ...POSTS.map((p) => p.slug),
    ...LEGAL_PAGES.map((l) => l.slug),
    "tgi-fridays-happy-hour-menu-price",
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
    return { title, description, alternates: { canonical: `${SITE.baseUrl}/${slug}` } };
  }
  const post = getPost(slug);
  if (post) {
    // Long post titles: keep the part before the colon and add the brand.
    const postTitle =
      post.title.length > 60
        ? fitTitle(`${post.title.split(":")[0]} | TGI Fridays Menu Guide`)
        : fitTitle(post.title);
    return {
      title: postTitle,
      description: fitDescription(`${post.excerpt} Read the full guide with prices, calories and allergens.`),
      alternates: { canonical: `${SITE.baseUrl}/${slug}` },
      openGraph: { type: "article", title: post.title, description: post.excerpt },
    };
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
      alternates: { canonical: `${SITE.baseUrl}/${slug}` },
    };
  }
  return { title: "Page not found" };
}

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (getCategory(slug)) return <CategoryPage slug={slug} />;
  const post = getPost(slug);
  if (post) return <PostPage post={post} />;
  const legal = getLegalPage(slug);
  if (legal) return <LegalPageView page={legal} />;
  notFound();
}
