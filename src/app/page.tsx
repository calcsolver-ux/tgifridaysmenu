import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, DISHES, dishesByCategory, getDish } from "@/data/menu";
import type { Dish } from "@/data/types";
import { dishMinPrice, dishPriceLabel, formatPrice } from "@/lib/format";
import { SITE } from "@/data/site";
import { Flame } from "@/components/FlameLogo";
import SectionBar from "@/components/SectionBar";
import PriceNote from "@/components/PriceNote";
import DishCard from "@/components/DishCard";
import Faq from "@/components/Faq";
import JsonLd, {
  websiteJsonLd,
  organizationJsonLd,
  faqJsonLd,
  itemListJsonLd,
} from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "TGI Fridays Menu With Prices 2026 | Full Menu Guide",
  description:
    "The full TGI Fridays menu with prices for 2026: appetizers, burgers, ribs, happy hour deals, calories and allergens for every dish, checked November 2026.",
  alternates: { canonical: `${SITE.baseUrl}/` },
  openGraph: {
    type: "website",
    siteName: SITE.brand,
    title: "TGI Fridays Menu With Prices 2026 | Full Menu Guide",
    description:
      "Every TGI Fridays dish with 2026 prices, calories and allergens — appetizers, burgers, ribs, meal deals, kids meals, desserts and party platters.",
    url: `${SITE.baseUrl}/`,
    images: [
      {
        url: `${SITE.baseUrl}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "TGI Fridays Menu Guide — menu with prices",
      },
    ],
  },
};

const HOME_FAQ = [
  {
    q: "What is on the TGI Fridays menu?",
    a: "The TGI Fridays menu covers sharing platters, appetizers, flame-grilled steaks and ribs, mains, burgers and sandwiches, salad bowls, meal deals, kids meals, desserts, drinks, sides and catering party trays. This guide lists 109 dishes across 12 sections, each with its price, calories and allergens where published.",
  },
  {
    q: "Where can I see the TGI Fridays menu with prices?",
    a: "Right here — every section on this page shows the dishes with their prices, and the price table near the top summarises the price range for each part of the menu. Prices were last checked in November 2026 against published restaurant and delivery menus.",
  },
  {
    q: "Are TGI Fridays menu prices the same at every restaurant?",
    a: "No. Most TGI Fridays restaurants are franchise-owned and set their own prices, and delivery apps usually add a markup. The prices here are dine-in figures last checked in November 2026 — treat them as a guide and confirm at your local restaurant.",
  },
  {
    q: "What are the most popular items on the TGI Fridays menu?",
    a: "Long-running favourites include the Mozzarella Sticks, loaded potato skins, boneless and traditional wings, the Whiskey-Glaze Burger, FRIDAYS Big Ribs and the Signature Whiskey-Glaze Sampler. Our Top Hot Items section below links to each one with its price and calories.",
  },
  {
    q: "Does TGI Fridays have a happy hour?",
    a: "Many locations run a happy hour with selected premium cocktails for $5, dine-in only at participating restaurants, and some offer 50-cent wings on Mondays after 5 PM. Times and offers vary by location, so call ahead — see our happy hour prices page for details.",
  },
  {
    q: "Does TGI Fridays have a kids menu?",
    a: "Yes. The kids menu includes cheese sliders, crispy chicken fingers, cheddar mac & cheese, pasta, fried shrimp and a Cup of Dirt dessert, mostly priced between $3.29 and $7.89. See the full kids menu page for portions and allergens.",
  },
  {
    q: "What is the cheapest way to eat at TGI Fridays?",
    a: "Meal deals and sharing platters usually give the best value per person, and weekday lunch pricing pairs a smaller entree with a side and a drink. The $5 happy hour and Monday wing deals are the best-known savings where they run — both vary by location.",
  },
  {
    q: "Where can I check TGI Fridays nutrition and allergens?",
    a: "Each dish page on this site lists calories, protein, carbs and fat where published, plus allergen flags. For a full meal, use our free nutrition calculator to add dishes and see totals update live, or open the allergen menu page to filter by allergen.",
  },
  {
    q: "Does TGI Fridays do catering and party platters?",
    a: "Yes — the platters and trays section covers party-size wings, ribs, sliders, salads and sides for groups, with bundles for game days and family meals. Catering orders usually go through ezCater; see the ordering guide for lead times.",
  },
  {
    q: "What is the TGI Fridays 3 For All deal?",
    a: "3 For All bundles a starter, an entree and a drink for one set price — from $11.99 at participating locations when last checked. It is one of the best-value ways to order a full meal; see the meal deals page for what is included and confirm the price at your restaurant.",
  },
  {
    q: "Is this the official TGI Fridays website?",
    a: "No. This is an independent menu guide and is not affiliated with, endorsed by or operated by TGI Fridays. We do not take orders or reservations — for the official site, locations and ordering, use tgifridays.com.",
  },
  {
    q: "Can I build my meal and check the calories first?",
    a: "Yes — use our free nutrition calculator to add dishes and see calories, protein, carbs, fat and sodium update live, with allergen flags for your meal before you order.",
  },
];

const DEAL_CARDS = [
  {
    title: "Lunch Pricing",
    body: "Weekday midday combos pair a half entree or sandwich with a side and a drink — the cheapest way to try a main.",
    href: "/meal-deals",
    label: "See meal deals",
  },
  {
    title: "Happy Hour",
    body: "Selected premium cocktails for $5, dine-in only at participating restaurants. Times vary by location, so call ahead.",
    href: "/tgi-fridays-happy-hour-menu-price",
    label: "Happy hour prices",
  },
  {
    title: "Family & Group Bundles",
    body: "GameDay packs from $16.99 and larger bundles up to $94.29 feed a whole table — wings, ribs, sliders and sides together.",
    href: "/blog/tgi-fridays-family-meals",
    label: "See family meals",
  },
];

/** Dishes featured in the popular-items table and Top Hot Items cards. */
const HOT_ITEM_KEYS: [string, string][] = [
  ["apps", "mozzarella-sticks"],
  ["apps", "boneless-wings"],
  ["hot-off-the-grill", "fridaystm-big-ribs"],
  ["burgers-sandwiches", "fridaystm-signature-whiskey-glaze-burger"],
  ["apps", "fridaystm-signature-whiskey-glaze-sampler"],
  ["fridays-united", "loud-loaded-nachos-platter"],
];

const POPULAR_KEYS: [string, string][] = [
  ["apps", "mozzarella-sticks"],
  ["apps", "pretzel-bites"],
  ["apps", "boneless-wings"],
  ["apps", "fridaystm-signature-whiskey-glaze-sampler"],
  ["burgers-sandwiches", "bacon-cheeseburger"],
  ["burgers-sandwiches", "fridaystm-signature-whiskey-glaze-burger"],
  ["hot-off-the-grill", "fridaystm-big-ribs"],
  ["meal-deals", "boneless-wing-basket"],
  ["desserts", "cinnamon-sugar-pretzel-bites"],
];

function sectionRange(slug: string): string | null {
  const prices = dishesByCategory(slug)
    .map(dishMinPrice)
    .filter((p): p is number => p !== null);
  if (prices.length === 0) return null;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? formatPrice(min) : `${formatPrice(min)} – ${formatPrice(max)}`;
}

function pickDishes(keys: [string, string][]): Dish[] {
  return keys
    .map(([cat, slug]) => getDish(cat, slug))
    .filter((d): d is Dish => Boolean(d));
}

function ContentSection({
  eyebrow,
  heading,
  children,
}: {
  eyebrow: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">{heading}</h2>
      <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-body">{children}</div>
    </section>
  );
}

export default function Home() {
  const mostViewed = getDish("apps", "mozzarella-sticks");
  const totalDishes = DISHES.length;
  const hotItems = pickDishes(HOT_ITEM_KEYS);
  const popular = pickDishes(POPULAR_KEYS);
  const lightest = DISHES.filter((d) => d.nutrition && d.category !== "drinks" && !d.todo)
    .sort((a, b) => (a.nutrition?.calories ?? 0) - (b.nutrition?.calories ?? 0))
    .slice(0, 6);

  return (
    <div>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />
      <JsonLd
        data={itemListJsonLd(
          CATEGORIES.map((c) => ({ name: c.title, url: `${SITE.baseUrl}/${c.slug}/` })),
        )}
      />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
              Independent menu guide · Updated November 2026
            </p>
            <h1 className="mt-3 text-5xl font-extrabold leading-[1.05] text-ink sm:text-6xl">
              TGI Fridays Menu
              <span className="block text-brand">With Prices</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              The full TGI Fridays menu with prices for 2026 — appetizers, burgers, ribs, salads, meal deals, kids
              meals, desserts, drinks and party platters, with calories and allergens for every dish. Whether you are
              planning a family dinner, a happy hour with friends or a game-day spread, this guide shows what is on
              the menu, what it costs and what is in it before you go.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#fridays-united"
                className="inline-flex min-h-12 items-center rounded-lg bg-brand px-5 py-3 text-base font-bold text-white hover:bg-brand-dark"
              >
                Browse the full menu →
              </Link>
              <Link
                href="/tgi-fridays-nutrition-calculator"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-base font-bold text-ink hover:bg-surface"
              >
                <Flame className="h-5 w-5 text-brand" />
                Nutrition calculator
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">
              Independent guide — not affiliated with TGI Fridays. Prices vary by location.
            </p>
            <nav aria-label="On this page" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold">
              <a href="#prices" className="text-brand hover:underline">Menu prices</a>
              <a href="#menu" className="text-brand hover:underline">Full menu</a>
              <a href="#hot-items" className="text-brand hover:underline">Top hot items</a>
              <a href="#deals" className="text-brand hover:underline">Deals</a>
              <a href="#faq" className="text-brand hover:underline">FAQs</a>
            </nav>
            <dl className="mt-8 grid max-w-md grid-cols-3 divide-x divide-border rounded-xl border border-border bg-white text-center">
              <div className="px-3 py-4">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">Dishes listed</dt>
                <dd className="mt-1 text-2xl font-extrabold text-ink">{totalDishes}+</dd>
              </div>
              <div className="px-3 py-4">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">Menu sections</dt>
                <dd className="mt-1 text-2xl font-extrabold text-ink">{CATEGORIES.length}</dd>
              </div>
              <div className="px-3 py-4">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">Prices dated</dt>
                <dd className="mt-1 text-2xl font-extrabold text-ink">100%</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <Image
              src="/images/hero/burger-hero.webp"
              alt="Signature Whiskey-Glaze Burger"
              width={1280}
              height={1920}
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="aspect-[4/5] max-h-[510px] w-full rounded-2xl object-cover"
            />
            {mostViewed && (
              <Link
                href={`/apps/${mostViewed.slug}`}
                className="absolute bottom-4 left-4 block rounded-xl border border-border bg-white px-4 py-3 shadow-lg hover:border-brand"
              >
                <p className="text-[11px] font-bold uppercase tracking-wide text-brand">Most viewed</p>
                <p className="mt-0.5 font-bold text-ink">{mostViewed.name}</p>
                <p className="text-sm font-extrabold text-brand">
                  {dishMinPrice(mostViewed) !== null ? formatPrice(dishMinPrice(mostViewed) as number) : "See price"}
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>

      <SectionBar />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <PriceNote />
      </div>

      {/* Intro content */}
      <div id="prices" className="scroll-mt-32">
      <ContentSection eyebrow="Menu guide" heading="TGI Fridays Menu Prices at a Glance">
        <p>
          TGI Fridays built its name on big, shareable starters and sweet whiskey glazes, and the current menu still
          leans into that formula: loaded appetizers and wings to open, flame-grilled ribs, steaks and burgers in the
          middle, and warm desserts and cocktails to finish. Prices on this page were last checked in{" "}
          {SITE.priceChecked} against published restaurant and delivery menus. Because most locations are
          franchise-owned, your local TGI Fridays menu prices can sit a little above or below the figures here — use
          them to plan the bill, then confirm when you order.
        </p>
        <p>
          Start with the tables below for the quick answer, then browse each section&rsquo;s cards for photos, portion
          notes and a Details button on every dish. If you are counting calories or avoiding an allergen, the{" "}
          <Link href="/tgi-fridays-nutrition-calculator" className="font-semibold text-brand hover:underline">
            nutrition calculator
          </Link>{" "}
          and{" "}
          <Link href="/tgi-fridays-allergen-menu" className="font-semibold text-brand hover:underline">
            allergen menu
          </Link>{" "}
          cover the whole menu in one place.
        </p>
      </ContentSection>
      </div>

      {/* Category price table */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="px-4 py-3 text-left text-base font-bold text-ink">
              TGI Fridays menu prices by section ({SITE.priceChecked})
            </caption>
            <thead>
              <tr className="border-y border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">Menu section</th>
                <th scope="col" className="px-4 py-3 font-bold">Dishes</th>
                <th scope="col" className="px-4 py-3 font-bold">Price range</th>
                <th scope="col" className="px-4 py-3 font-bold">Full menu</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((c) => (
                <tr key={c.slug} className="border-b border-border last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">{c.name}</th>
                  <td className="px-4 py-3 text-body">{dishesByCategory(c.slug).length}</td>
                  <td className="px-4 py-3 font-semibold text-brand">{sectionRange(c.slug) ?? "Varies by location"}</td>
                  <td className="px-4 py-3">
                    <Link href={`/${c.slug}`} className="font-bold text-brand hover:underline">
                      View {c.name} →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">
          Ranges use the lowest listed size per dish. A few dishes are still being re-verified and show no price yet —
          those pages say so rather than guessing.
        </p>
      </section>

      {/* Popular items table */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Most ordered</p>
        <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">Popular TGI Fridays Menu Items</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">
          These are the dishes people ask about most — the starters that built the brand, the signature burger and
          ribs, and the basket-and-dessert combo that ends a lot of visits. Tap Details for the full nutrition,
          allergens and portion notes.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Popular TGI Fridays dishes with prices and calories</caption>
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">Dish</th>
                <th scope="col" className="px-4 py-3 font-bold">Section</th>
                <th scope="col" className="px-4 py-3 font-bold">Price</th>
                <th scope="col" className="px-4 py-3 font-bold">Calories</th>
                <th scope="col" className="px-4 py-3 font-bold">Details</th>
              </tr>
            </thead>
            <tbody>
              {popular.map((d) => (
                <tr key={`${d.category}/${d.slug}`} className="border-b border-border last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">{d.name}</th>
                  <td className="px-4 py-3 text-body">
                    {CATEGORIES.find((c) => c.slug === d.category)?.name ?? d.category}
                  </td>
                  <td className="px-4 py-3 font-semibold text-brand">
                    {dishPriceLabel(d) ?? "Varies by location"}
                  </td>
                  <td className="px-4 py-3 text-body">
                    {d.nutrition ? `${d.nutrition.calories.toLocaleString()} cal` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/${d.category}/${d.slug}`}
                      className="inline-flex min-h-9 items-center rounded-lg bg-night px-3 py-1.5 text-xs font-bold text-white hover:bg-brand"
                    >
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dish sections, interleaved with content */}
      <div id="menu" className="mx-auto max-w-7xl scroll-mt-32 px-4 sm:px-6 lg:px-8">
        {CATEGORIES.map((c) => {
          const dishes = dishesByCategory(c.slug);
          const range = sectionRange(c.slug);
          return (
            <div key={c.slug}>
              <section id={c.slug} className="scroll-mt-32 py-10">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Section</p>
                    <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">
                      <Link href={`/${c.slug}`} className="hover:text-brand">
                        {c.title}
                      </Link>
                    </h2>
                  </div>
                  <p className="text-sm font-semibold text-muted">
                    {dishes.length} dishes{range ? ` · ${range}` : ""}
                  </p>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {dishes.map((d) => (
                    <DishCard key={d.slug} dish={d} />
                  ))}
                </div>
                <div className="mt-4">
                  <Link href={`/${c.slug}`} className="text-sm font-bold text-brand hover:underline">
                    View the full {c.name} menu →
                  </Link>
                </div>
              </section>

              {c.slug === "apps" && (
                <div className="border-y border-border bg-surface px-4 py-10 sm:px-6 lg:px-8">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Starters</p>
                  <h2 className="mt-1 text-3xl font-extrabold text-ink">
                    TGI Fridays Appetizers, Wings &amp; Sharing Plates
                  </h2>
                  <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-body">
                    <p>
                      The appetizers are where a Fridays meal usually starts — and for a lot of tables, where it ends.
                      Mozzarella Sticks and loaded potato skins are the long-running signatures, wings come bone-in or
                      boneless with a choice of sauces, and the Whiskey-Glaze Sampler puts the brand&rsquo;s sweet
                      glaze on three starters at once. Portions are built for sharing: most apps feed two to four
                      people as an opener, which is why two starters plus a salad often beats two full mains on price.
                    </p>
                    <p>
                      Watching the numbers? Starters run from about 400 calories for the Pretzel Bites to well over
                      1,500 for the biggest sampler, so check the{" "}
                      <Link href="/apps" className="font-semibold text-brand hover:underline">
                        full appetizers menu
                      </Link>{" "}
                      before the table orders three of everything.
                    </p>
                  </div>
                </div>
              )}

              {c.slug === "burgers-sandwiches" && (
                <div className="border-y border-border bg-surface px-4 py-10 sm:px-6 lg:px-8">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Grill favourites</p>
                  <h2 className="mt-1 text-3xl font-extrabold text-ink">
                    TGI Fridays Burgers, Ribs &amp; Flame-Grilled Mains
                  </h2>
                  <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-body">
                    <p>
                      The Signature Whiskey Glaze Burger is the headline act — a glazed patty with the same sweet
                      finish as the FRIDAYS Big Ribs — but the{" "}
                      <Link href="/burgers-sandwiches" className="font-semibold text-brand hover:underline">
                        burgers and sandwiches menu
                      </Link>{" "}
                      also covers a classic cheeseburger, a bacon cheeseburger and a Texas BBQ build for anyone who
                      wants smoke over sweetness. From the grill, ribs, steaks and whiskey-glazed chicken carry the
                      section, with sides and swaps explained on each dish page.
                    </p>
                    <p>
                      Burgers on this guide run from about $10 to $17 before tax and tip, and most land between 900
                      and 1,200 calories with fries. If that is more than you planned, the salad bowls and lighter
                      mains further down keep the same flavours at a smaller size.
                    </p>
                  </div>
                </div>
              )}

              {c.slug === "drinks" && (
                <div className="border-y border-border bg-surface px-4 py-10 sm:px-6 lg:px-8">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Family &amp; bar</p>
                  <h2 className="mt-1 text-3xl font-extrabold text-ink">
                    Kids Meals, Desserts, Drinks &amp; Happy Hour
                  </h2>
                  <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-body">
                    <p>
                      Families get a proper{" "}
                      <Link href="/kids-meals" className="font-semibold text-brand hover:underline">
                        kids menu
                      </Link>{" "}
                      — sliders, chicken fingers, mac &amp; cheese and pasta, mostly under $8 — while the{" "}
                      <Link href="/desserts" className="font-semibold text-brand hover:underline">
                        desserts menu
                      </Link>{" "}
                      leans warm and shareable, from cinnamon-sugar pretzel bites to butter cake. At the bar,
                      cocktails and slushes headline the{" "}
                      <Link href="/drinks" className="font-semibold text-brand hover:underline">
                        drinks menu
                      </Link>
                      , and many locations fold selected drinks into a $5 happy hour, dine-in only. Happy hour times
                      are set locally, so check our{" "}
                      <Link
                        href="/tgi-fridays-happy-hour-menu-price"
                        className="font-semibold text-brand hover:underline"
                      >
                        happy hour prices page
                      </Link>{" "}
                      and call your restaurant before you go.
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Top hot items */}
      <section id="hot-items" className="scroll-mt-32 border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Top hot items</p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">The Dishes Everyone Orders</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">
            Six plates carry the menu&rsquo;s reputation: the mozzarella sticks and nachos that start the table, the
            wings and sampler built for sharing, and the whiskey-glazed burger and ribs that made the glaze famous.
            Each card links to the full dish page with price, calories and allergens.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hotItems.map((d) => (
              <DishCard key={`${d.category}/${d.slug}`} dish={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Category images */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Browse by section</p>
        <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">Every Part of the Menu, in Pictures</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="group relative block overflow-hidden rounded-xl border border-border"
            >
              <Image
                src={`/images/categories/${c.slug}.webp`}
                alt={`${c.name} at TGI Fridays`}
                width={800}
                height={600}
                sizes="(max-width: 768px) 50vw, 320px"
                className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-night/80 px-3 py-2 text-sm font-bold text-white">
                {c.name}
                {sectionRange(c.slug) ? (
                  <span className="block text-xs font-semibold text-brand-soft">{sectionRange(c.slug)}</span>
                ) : null}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Nutrition highlights */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Nutrition</p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">
            TGI Fridays Nutrition &amp; Allergen Guide
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-body">
            <p>
              Fridays portions are generous, so the calorie spread is wide: a house side salad or fried shrimp plate
              can sit near 200–300 calories, while sharing samplers and rib platters pass 1,500. The table below lists
              the lightest dishes we have verified nutrition for. For anything else, every dish page carries calories,
              protein, carbs and fat, and the{" "}
              <Link href="/tgi-fridays-allergen-menu" className="font-semibold text-brand hover:underline">
                allergen menu
              </Link>{" "}
              flags egg, milk, wheat, soy, nuts, fish, shellfish and sesame across the menu. Allergens marked
              &ldquo;estimated&rdquo; are our reading of the ingredients, not a guarantee — always tell your server
              about an allergy.
            </p>
          </div>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="px-4 py-3 text-left text-base font-bold text-ink">
                Lightest verified dishes on the menu
              </caption>
              <thead>
                <tr className="border-y border-border bg-surface text-xs uppercase tracking-wide text-muted">
                  <th scope="col" className="px-4 py-3 font-bold">Dish</th>
                  <th scope="col" className="px-4 py-3 font-bold">Calories</th>
                  <th scope="col" className="px-4 py-3 font-bold">Protein</th>
                  <th scope="col" className="px-4 py-3 font-bold">Price</th>
                  <th scope="col" className="px-4 py-3 font-bold">Details</th>
                </tr>
              </thead>
              <tbody>
                {lightest.map((d) => (
                  <tr key={`${d.category}/${d.slug}`} className="border-b border-border last:border-0">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">{d.name}</th>
                    <td className="px-4 py-3 text-body">{d.nutrition?.calories.toLocaleString()} cal</td>
                    <td className="px-4 py-3 text-body">{d.nutrition?.proteinG}g</td>
                    <td className="px-4 py-3 font-semibold text-brand">
                      {dishPriceLabel(d) ?? "Varies by location"}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/${d.category}/${d.slug}`}
                        className="inline-flex min-h-9 items-center rounded-lg bg-night px-3 py-1.5 text-xs font-bold text-white hover:bg-brand"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6">
            <Link href="/tgi-fridays-nutrition-calculator" className="font-bold text-brand hover:underline">
              Build your meal in the nutrition calculator →
            </Link>
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">The restaurant</p>
        <h2 className="mt-1 text-3xl font-extrabold text-ink">The TGI Fridays Experience</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">
          TGI Fridays opened its first restaurant in New York City in 1965 and grew into one of the best-known
          casual-dining chains in the United States — famous for loaded potato skins, whiskey-glazed ribs, burgers
          and wings, served in a loud, Friday-night atmosphere. The business has changed hands several times since,
          and the restaurant count is far smaller than it once was, but the menu&rsquo;s core — big sharing
          appetizers, flame-grilled meats and sweet glazes — is still what people go for.
        </p>
        <p className="mt-4 text-base">
          <Link href="/blog/what-does-tgi-fridays-mean" className="font-semibold text-brand hover:underline">
            What does TGI Fridays mean?
          </Link>
          {" · "}
          <Link href="/blog/who-owns-tgi-fridays" className="font-semibold text-brand hover:underline">
            Who owns TGI Fridays?
          </Link>
        </p>
      </section>

      {/* Deals */}
      <section id="deals" className="scroll-mt-32 border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Save money</p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink">TGI Fridays Deals, Meal Deals &amp; Savings</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">
            The best value on the menu rarely comes from ordering mains one by one. Meal deals bundle an entree with
            sides — the 3 For All deal pairs a starter, entree and drink from $11.99 at participating locations —
            family packs feed a table for less per head, and happy hour cuts selected cocktails to $5 where it
            runs. Deals are set by each franchise, so treat every offer below as &ldquo;participating locations&rdquo;
            until your restaurant confirms it.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {DEAL_CARDS.map((card) => (
              <article key={card.title} className="rounded-xl border border-border bg-white p-5">
                <h3 className="text-lg font-bold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{card.body}</p>
                <Link href={card.href} className="mt-3 inline-block text-sm font-bold text-brand hover:underline">
                  {card.label} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Find near you + support + connect */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-bold text-ink">Find A TGI Fridays Near You</h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              Locations are franchise-owned and menus and prices vary by restaurant. Check the official locator before
              you travel.
            </p>
            <a
              href="https://locations.tgifridays.com"
              target="_blank"
              rel="noopener"
              className="mt-3 inline-block text-sm font-bold text-brand hover:underline"
            >
              Open the official location finder ↗
            </a>
          </article>
          <article className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-bold text-ink">Customer Support &amp; Contact</h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              For orders, reservations or complaints, contact TGI Fridays Guest Relations at {SITE.guestRelationsPhone}.
              This site cannot help with orders or reservations — for corrections to our pages, see our{" "}
              <Link href="/contact-us" className="font-semibold text-brand hover:underline">
                contact page
              </Link>
              .
            </p>
          </article>
          <article className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-bold text-ink">Connect With TGI Fridays</h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              Follow the restaurant&rsquo;s own channels for news and offers. These links leave our site.
            </p>
            <p className="mt-3 space-x-3 text-sm font-bold">
              <a href="https://www.facebook.com/TGIFridays" target="_blank" rel="noopener" className="text-brand hover:underline">
                Facebook
              </a>
              <a href="https://www.instagram.com/tgifridays" target="_blank" rel="noopener" className="text-brand hover:underline">
                Instagram
              </a>
              <a href="https://x.com/TGIFridays" target="_blank" rel="noopener" className="text-brand hover:underline">
                X
              </a>
            </p>
          </article>
        </div>
      </section>

      {/* How to order */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Ordering</p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink">How to Order</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              { n: "1", title: "Delivery", body: "Order through the official site or a delivery app. Fees and times are shown at checkout; delivery orders cannot be changed once submitted." },
              { n: "2", title: "Takeout & Pickup", body: "Order ahead online or by phone, then pick up at the counter or curbside where offered. Most dishes travel best eaten within about 20 minutes." },
              { n: "3", title: "Catering & Large Orders", body: "Party trays and bundles feed 4 to 20+ people. Catering goes through ezCater; large-party reservations are separate and need 24 hours by phone." },
            ].map((s) => (
              <article key={s.title} className="rounded-xl border border-border bg-white p-5">
                <p className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white">
                  {s.n}
                </p>
                <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/tgi-fridays-ordering-guide" className="font-bold text-brand hover:underline">
              Read the full ordering guide →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-32 px-4 py-12 sm:px-6 lg:px-8">
        <Faq items={HOME_FAQ} />
        <p className="mt-4 text-center">
          <Link href="/faq" className="font-bold text-brand hover:underline">
            See all 21 frequently asked questions →
          </Link>
        </p>
      </section>
    </div>
  );
}
