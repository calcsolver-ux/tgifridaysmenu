import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getCmsPost, getCmsPosts } from "@/lib/cms";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { breadcrumbJsonLd, articleJsonLd } from "@/components/JsonLd";
import { fitTitle, fitDescription } from "@/lib/seo";
import { SITE } from "@/data/site";

// Static export: post pages are generated at build time from whatever
// the CMS returns then. A post published later needs a rebuild +
// re-upload of out/ before its page exists on the live site.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getCmsPosts();
  // Next.js static export requires at least one generated route, so
  // while the CMS returns no posts we generate a single noindexed
  // "coming-soon" placeholder page instead of failing the build.
  if (posts.length === 0) return [{ slug: "coming-soon" }];
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCmsPost(slug);
  if (!post) {
    return slug === "coming-soon"
      ? { title: "Guides Coming Soon", robots: { index: false, follow: true } }
      : { title: "Post not found" };
  }
  const title =
    post.title.length > 60
      ? fitTitle(`${post.title.split(":")[0]} | TGI Fridays Menu Guide`)
      : fitTitle(post.title);
  return {
    title,
    description: fitDescription(post.excerpt || post.title),
    alternates: { canonical: `${SITE.baseUrl}/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE.baseUrl}/blog/${post.slug}/`,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: post.imageUrl ? [{ url: post.imageUrl, alt: post.imageAlt ?? post.title }] : undefined,
    },
  };
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getCmsPost(slug);
  if (!post) {
    // Placeholder generated only while the CMS has no posts (see
    // generateStaticParams). It disappears once real posts are baked in.
    if (slug !== "coming-soon") notFound();
    return (
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "Coming soon" }]}
        />
        <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">Guides coming soon</h1>
        <p className="mt-4 text-base leading-relaxed text-body">
          Our menu guides are being prepared. In the meantime, browse the{" "}
          <Link href="/#menu" className="font-semibold text-brand hover:underline">
            full menu with prices
          </Link>
          .
        </p>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: "Blog", item: `${SITE.baseUrl}/blog/` },
          { name: post.title, item: `${SITE.baseUrl}/blog/${post.slug}/` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          headline: post.title,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          image: post.imageUrl ?? `${SITE.baseUrl}/images/og-default.jpg`,
          url: `${SITE.baseUrl}/blog/${post.slug}/`,
        })}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
      />
      {post.imageUrl && (
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <Image
            src={post.imageUrl}
            alt={post.imageAlt ?? post.title}
            width={1200}
            height={675}
            sizes="(max-width: 768px) 100vw, 768px"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      )}
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">{post.title}</h1>
      <p className="mt-3 text-sm text-muted">
        Published {formatDate(post.datePublished)} · Updated {formatDate(post.dateModified)}
      </p>
      {post.excerpt && <p className="mt-4 text-lg leading-relaxed text-body">{post.excerpt}</p>}
      {/* CMS content is sanitized in src/lib/cms.ts before rendering. */}
      <div className="cms-content mt-6" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
    </article>
  );
}
