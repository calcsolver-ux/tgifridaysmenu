import Link from "next/link";
import { CATEGORIES, dishesByCategory } from "@/data/menu";
import { CATEGORY_CONTENT } from "@/data/categories";
import { dishMinPrice, median, formatPrice } from "@/lib/format";
import { Flame } from "@/components/FlameLogo";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceNote from "@/components/PriceNote";
import { DishCardHorizontal } from "@/components/DishCard";
import DishImage, { CategoryImage } from "@/components/DishImage";
import Faq from "@/components/Faq";
import JsonLd, { breadcrumbJsonLd, itemListJsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";

function priceRangeText(slug: string): string | null {
  const dishes = dishesByCategory(slug);
  const prices = dishes.map(dishMinPrice).filter((p): p is number => p !== null);
  if (prices.length === 0) return null;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? formatPrice(min) : `${formatPrice(min)} – ${formatPrice(max)}`;
}

export default function CategoryPage({ slug }: { slug: string }) {
  const meta = CATEGORIES.find((c) => c.slug === slug)!;
  const content = CATEGORY_CONTENT[slug];
  const dishes = dishesByCategory(slug);
  const range = priceRangeText(slug);
  const priced = dishes.map(dishMinPrice).filter((p): p is number => p !== null);
  const med = median(priced);
  const others = CATEGORIES.filter((c) => c.slug !== slug);
  const guides = (content?.relatedGuides ?? []).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: "Menu", item: `${SITE.baseUrl}/#menu` },
          { name: meta.name, item: `${SITE.baseUrl}/${slug}` },
        ])}
      />
      <JsonLd
        data={itemListJsonLd(
          dishes.map((d) => ({ name: d.name, url: `${SITE.baseUrl}/${d.category}/${d.slug}` })),
        )}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Menu", href: "/#menu" }, { label: meta.name }]} />

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <h1 className="text-4xl font-extrabold leading-tight text-ink sm:text-5xl">{meta.title}</h1>
          <div className="mt-4">
            <PriceNote />
          </div>
          <p className="mt-6 text-base leading-relaxed text-body">{content?.intro}</p>

          {content?.sections.map((s, i) => (
            <section key={s.heading} id={`section-${i + 1}`} className="mt-10 scroll-mt-32">
              <h2 className="text-2xl font-extrabold text-ink">{s.heading}</h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-body">{s.body}</p>
            </section>
          ))}

          <section id="dishes" className="mt-10 scroll-mt-32">
            <h2 className="text-2xl font-extrabold text-ink">
              {meta.name} — Dishes &amp; Prices
            </h2>
            <p className="mt-2 text-sm text-muted">
              {dishes.length} dishes{range ? ` · ${range}` : ""}. Prices last checked {SITE.priceCheckedShort}; they
              vary by location.
            </p>
            <div className="mt-4 space-y-4">
              {dishes.map((d) => (
                <DishCardHorizontal key={d.slug} dish={d} />
              ))}
            </div>
          </section>

          {content?.tip && (
            <section className="mt-10 rounded-xl border border-border bg-surface px-5 py-4">
              <h2 className="text-xl font-bold text-ink">{content.tip.heading}</h2>
              <p className="mt-2 text-base leading-relaxed text-body">{content.tip.body}</p>
            </section>
          )}

          <section className="mt-10">
            <h2 className="text-2xl font-extrabold text-ink">In This Section</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="text-sm font-semibold text-brand hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {guides.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-extrabold text-ink">Related Guides</h2>
              <ul className="mt-3 space-y-2">
                {guides.map((g) => (
                  <li key={g}>
                    <Link href={`/${g}`} className="font-semibold text-brand hover:underline">
                      {g.replace(/-/g, " ")}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div id="faq" className="mt-10 scroll-mt-32">
            <Faq items={content?.faqs ?? []} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-border bg-white">
              <CategoryImage slug={slug} name={meta.name} fallbackSlug={dishes[0]?.slug ?? "placeholder"} />
              <div className="p-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-muted">Quick Facts</h2>
                <dl className="mt-2 space-y-1 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted">Dishes</dt>
                    <dd className="font-semibold text-ink">{dishes.length}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Price range</dt>
                    <dd className="font-semibold text-ink">{range ?? "Varies"}</dd>
                  </div>
                  {med !== null && (
                    <div className="flex justify-between">
                      <dt className="text-muted">Median price</dt>
                      <dd className="font-semibold text-ink">{formatPrice(med)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-muted">Prices checked</dt>
                    <dd className="font-semibold text-ink">{SITE.priceCheckedShort}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <nav aria-label="On this page" className="rounded-xl border border-border bg-white p-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted">On This Page</h2>
              <ul className="mt-2 space-y-1 text-sm">
                {(content?.sections ?? []).map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#section-${i + 1}`} className="font-medium text-brand hover:underline">
                      {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#dishes" className="font-medium text-brand hover:underline">
                    Dishes &amp; Prices
                  </a>
                </li>
                <li>
                  <a href="#faq" className="font-medium text-brand hover:underline">
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
              <Link
                href="/#menu"
                className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-night px-4 py-2 text-sm font-bold text-white hover:bg-brand"
              >
                ← Back to menu
              </Link>
            </nav>

            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-body">
                <Flame className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                Prices vary by location — most TGI Fridays restaurants are franchise-owned and set their own prices.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
