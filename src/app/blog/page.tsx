import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/data/guides";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "TGI Fridays Guides & Blog: Menus, Prices & Tips 2026",
  description:
    "Guides to the TGI Fridays menu: vegetarian options, family meals, catering, happy hour, lowest-calorie picks and the story of the brand.",
  alternates: { canonical: `${SITE.baseUrl}/blog` },
};

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">Guides &amp; Blog</h1>
      <p className="mt-3 text-base leading-relaxed text-body">
        Menu guides, price checks and explainers about TGI Fridays — written from the official nutrition guide and
        published menus, in our own words.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {posts.map((p) => (
          <article key={p.slug} className="flex flex-col rounded-xl border border-border bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">{p.datePublished}</p>
            <h2 className="mt-2 text-lg font-bold leading-snug text-ink">
              <Link href={`/${p.slug}`} className="hover:text-brand">
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-body">{p.excerpt}</p>
            <Link href={`/${p.slug}`} className="mt-3 text-sm font-bold text-brand hover:underline">
              Read the guide →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
