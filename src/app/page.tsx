import Link from "next/link";
import { CATEGORIES, DISHES, dishesByCategory, getDish } from "@/data/menu";
import { dishMinPrice, formatPrice } from "@/lib/format";
import { SITE } from "@/data/site";
import { Flame } from "@/components/FlameLogo";
import SectionBar from "@/components/SectionBar";
import PriceNote from "@/components/PriceNote";
import DishCard from "@/components/DishCard";
import Faq from "@/components/Faq";
import JsonLd, { websiteJsonLd, organizationJsonLd } from "@/components/JsonLd";

const HOME_FAQ = [
  {
    q: "What is on the TGI Fridays menu?",
    a: "The menu covers sharing platters, appetizers, flame-grilled steaks and ribs, mains, burgers and sandwiches, salads, meal deals, kids meals, desserts, drinks, sides and party trays — 109 dishes in total on this guide, each with its price, calories and allergens where published.",
  },
  {
    q: "Are the prices on this site the same at every restaurant?",
    a: "No. Most TGI Fridays restaurants are franchise-owned and set their own prices, and delivery apps usually add a markup. The prices here are dine-in figures last checked in November 2026 — treat them as a guide and confirm at your local restaurant.",
  },
  {
    q: "Does TGI Fridays have a kids menu?",
    a: "Yes. The kids menu includes cheese sliders, crispy chicken fingers, cheddar mac & cheese, pasta, fried shrimp and a Cup of Dirt dessert, mostly priced between $3.29 and $7.89. See the full kids menu page for portions and allergens.",
  },
  {
    q: "What is the cheapest way to eat at TGI Fridays?",
    a: "Meal deals and sharing platters usually give the best value per person. The $5 happy hour (selected cocktails, dine-in only) and 50-cent wings on Mondays after 5 PM are the best-known deals — but both vary by location, so call ahead.",
  },
  {
    q: "Can I build my meal and check the calories first?",
    a: "Yes — use our free nutrition calculator to add dishes and see calories, protein, carbs, fat and sodium update live, with allergen flags for your meal.",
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
    href: "/tgi-fridays-family-meals",
    label: "See family meals",
  },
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

export default function Home() {
  const mostViewed = getDish("apps", "mozzarella-sticks");
  const totalDishes = DISHES.length;

  return (
    <div>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={organizationJsonLd()} />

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
              Every dish on the TGI Fridays menu with 2026 prices, calories and allergens — checked against published
              restaurant and delivery menus. Find what to order, what it costs, and what is in it before you go.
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
            <div className="flex aspect-[4/5] max-h-[510px] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-surface px-6 text-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Flame className="h-9 w-9" />
              </span>
              <p className="text-lg font-bold text-ink">Signature Whiskey-Glaze Burger</p>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                A glossy burger photo goes here. Our own food photography is being prepared — every dish photo on this
                site will be an original, never a copied picture.
              </p>
            </div>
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

      {/* Dish sections */}
      <div id="menu" className="mx-auto max-w-7xl scroll-mt-32 px-4 sm:px-6 lg:px-8">
        {CATEGORIES.map((c) => {
          const dishes = dishesByCategory(c.slug);
          const range = sectionRange(c.slug);
          return (
            <section key={c.slug} id={c.slug} className="scroll-mt-32 py-10">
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
          );
        })}
      </div>

      {/* Experience */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
            <Link href="/what-does-tgi-fridays-mean" className="font-semibold text-brand hover:underline">
              What does TGI Fridays mean?
            </Link>
            {" · "}
            <Link href="/who-owns-tgi-fridays" className="font-semibold text-brand hover:underline">
              Who owns TGI Fridays?
            </Link>
          </p>
        </div>
      </section>

      {/* Deals */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Save money</p>
        <h2 className="mt-1 text-3xl font-extrabold text-ink">Special Deals &amp; Savings</h2>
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
      </section>

      {/* Find near you + support + connect */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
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
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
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
