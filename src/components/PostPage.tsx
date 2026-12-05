import Link from "next/link";
import type { Post } from "@/data/types";
import Breadcrumbs from "@/components/Breadcrumbs";
import { RenderSections } from "@/components/ContentBlocks";
import Faq from "@/components/Faq";
import { AVAILABLE_BLOG_PHOTOS, BlogImage } from "@/components/DishImage";
import JsonLd, { breadcrumbJsonLd, articleJsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";

export default function PostPage({ post }: { post: Post }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: "Blog", item: `${SITE.baseUrl}/blog` },
          { name: post.title, item: `${SITE.baseUrl}/${post.slug}` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          headline: post.title,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          image: `${SITE.baseUrl}/images/blog/${post.slug}.webp`,
          url: `${SITE.baseUrl}/${post.slug}`,
        })}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
      />
      {AVAILABLE_BLOG_PHOTOS.has(post.slug) && (
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <BlogImage slug={post.slug} name={post.title} />
        </div>
      )}
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">{post.title}</h1>
      <p className="mt-3 text-sm text-muted">
        Published {post.datePublished} · Updated {post.dateModified} · Information checked: November 2026 · Market:
        United States
      </p>
      <p className="mt-4 text-lg leading-relaxed text-body">{post.excerpt}</p>

      <RenderSections sections={post.sections} />

      <div className="mt-10">
        <Faq items={post.faqs} />
      </div>

      {post.relatedLinks && post.relatedLinks.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold text-ink">Read More</h2>
          <ul className="mt-3 space-y-2">
            {post.relatedLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold text-brand hover:underline">
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
