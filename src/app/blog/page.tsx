import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getCmsPosts } from "@/lib/cms";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "TGI Fridays Guides & Blog: Menus, Prices & Tips 2026",
  description:
    "Guides to the TGI Fridays menu: vegetarian options, family meals, catering, happy hour, lowest-calorie picks and the story of the brand.",
  alternates: { canonical: `${SITE.baseUrl}/blog/` },
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogIndex() {
  const posts = await getCmsPosts();
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">Guides &amp; Blog</h1>
      <p className="mt-3 text-base leading-relaxed text-body">
        Menu guides, price checks and explainers about TGI Fridays — written from the official nutrition guide and
        published menus, in our own words.
      </p>
      {posts.length === 0 ? (
        <div className="mt-8 rounded-xl border border-border bg-white p-6">
          <h2 className="text-lg font-bold text-ink">New guides are on the way</h2>
          <p className="mt-2 text-sm leading-relaxed text-body">
            Our blog is being set up. In the meantime, browse the{" "}
            <Link href="/#menu" className="font-semibold text-brand hover:underline">
              full menu with prices
            </Link>{" "}
            or try the{" "}
            <Link href="/tgi-fridays-nutrition-calculator" className="font-semibold text-brand hover:underline">
              nutrition calculator
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {posts.map((p) => (
            <article key={p.slug} className="flex flex-col overflow-hidden rounded-xl border border-border bg-white">
              {p.imageUrl && (
                <Link href={`/blog/${p.slug}`} aria-label={p.title} className="block">
                  <Image
                    src={p.imageUrl}
                    alt={p.imageAlt ?? p.title}
                    width={800}
                    height={450}
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">{formatDate(p.datePublished)}</p>
                <h2 className="mt-2 text-lg font-bold leading-snug text-ink">
                  <Link href={`/blog/${p.slug}`} className="hover:text-brand">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-body">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="mt-3 text-sm font-bold text-brand hover:underline">
                  Read the guide →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
