import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, dishesByCategory, getDish } from "@/data/menu";
import type { Dish } from "@/data/types";
import { dishMinPrice, formatPrice } from "@/lib/format";
import { SITE } from "@/data/site";
import { Flame } from "@/components/FlameLogo";
import SectionBar from "@/components/SectionBar";
import DishCard from "@/components/DishCard";
import Faq from "@/components/Faq";
import JsonLd, {
  websiteJsonLd,
  organizationJsonLd,
  faqJsonLd,
  itemListJsonLd,
} from "@/components/JsonLd";

// Homepage content: user-supplied document (docs/homepage-content.txt),
// rendered in full with menu cards in the middle and internal linking.

export const metadata: Metadata = {
  title: "TGI Fridays Menu With Prices (2026): Food, Drinks & Specials",
  description:
    "What's actually on the TGI Fridays menu in 2026 and what it costs: example prices for burgers, pasta, steaks and kids' meals, plus specials, drinks, calories and allergens.",
  alternates: { canonical: `${SITE.baseUrl}/` },
  openGraph: {
    type: "website",
    siteName: SITE.brand,
    title: "TGI Fridays Menu With Prices (2026): Food, Drinks & Specials",
    description:
      "What's actually on the TGI Fridays menu in 2026 and what it costs: example prices for burgers, pasta, steaks and kids' meals, plus specials, drinks, calories and allergens.",
    url: `${SITE.baseUrl}/`,
    images: [
      {
        url: `${SITE.baseUrl}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "TGI Fridays menu with prices — food, drinks, specials and nutrition",
      },
    ],
  },
};

const HOME_FAQ = [
  { q: "Is there a TGI Fridays breakfast menu?", a: "Most U.S. locations open late morning and start with lunch, so do not count on a breakfast menu. Airport locations can differ — check the specific restaurant if you're traveling early." },
  { q: "What time does happy hour start?", a: "It depends on the restaurant. Times vary by restaurant, and some locations run it again late at night. Your location sets the hours, so call or check its page." },
  { q: "Do kids really eat free?", a: "On Tuesdays, at participating locations during the current promotion, a kids' meal is free with an adult entrée purchase. Promotions end and change, so confirm before you promise the children." },
  { q: "Can I get the Whiskey Glaze on the side?", a: "Ask your server — many kitchens will do it. It's a smart move the first time, and it also lets you control how much sugar and how many calories go on the plate. Remember it contains gluten." },
  { q: "What's the cheapest way to eat here?", a: "The $10 weekday lunch or the 3 For All deal from $11.99. Outside deal hours, a kids' meal isn't an option for adults, so look at sliders, soup, or a starter as your main. Plenty of people do exactly that." },
  { q: "Is the Beyond Meat burger actually vegan?", a: "The patty is plant-based, and the menu says the burger can be made without cheese for a vegan option. Ask about the bun, sauce, and shared grill if you're strict about it." },
  { q: "Why is the same dish cheaper at lunch?", a: "Some items carry a lunch price and a dinner price for the identical plate. If your schedule allows, eating the same meal before 3 pm on a weekday is one of the easiest savings on this menu." },
  { q: "Do delivery orders earn Rewards points?", a: "Orders through third-party apps don't. Order through the official site or app, or give your phone number when you dine in, and the points count." },
  { q: "Can I book a table for a big group?", a: "Many locations accept large-party reservations for eight or more. For bookings within 24 hours, call the restaurant directly." },
  { q: "How do I know if my local Fridays closed?", a: "Check the official locator. If your restaurant no longer appears, it has likely closed — the chain has shut many U.S. locations since 2024. Old listings on map apps and delivery sites can linger after a closure, so trust the locator over a saved pin." },
];

const HOT_ITEM_KEYS: [string, string][] = [
  ["apps", "mozzarella-sticks"],
  ["apps", "boneless-wings"],
  ["hot-off-the-grill", "fridaystm-big-ribs"],
  ["burgers-sandwiches", "fridaystm-signature-whiskey-glaze-burger"],
  ["apps", "fridaystm-signature-whiskey-glaze-sampler"],
  ["fridays-united", "loud-loaded-nachos-platter"],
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

const P = "text-base leading-relaxed text-body";
const H2C = "mt-10 text-3xl font-extrabold text-ink sm:text-4xl";
const H3C = "mt-8 text-2xl font-extrabold text-ink";

export default function Home() {
  const mostViewed = getDish("apps", "mozzarella-sticks");
  const hotItems = pickDishes(HOT_ITEM_KEYS);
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

      {/* Hero: doc H1 + intro */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">{"Last updated: December 12, 2026 · Prices are examples from one delivery listing — your restaurant's prices may differ."}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl">{"TGI Fridays Menu With Prices (2026): Food, Drinks, Specials & Nutrition"}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              {"If you searched for the TGI Fridays menu before heading out, you're probably asking one simple thing: what's actually on it now, and what will it cost me? Fair question. The chain is a lot smaller than it used to be, prices change from one restaurant to the next, and the official site won't show you a price until you pick a location."}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              {"So here's the short version first. On the TGI Fridays menu with prices below, most burgers land around $16 to $22. Pasta and chicken mains sit near $19 to $27. Steaks cost the most, and a "}
              <Link href="/hot-off-the-grill/12oz-new-york-strip" className="font-semibold text-brand hover:underline">{"12 oz New York Strip"}</Link>
              {" can run about $41 on a delivery menu. Kids' meals are the cheapest full plates, roughly $9 to $10."}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              {"Those numbers are examples from one Baltimore delivery listing reported in September 2026. We have not verified them as dine-in prices, so treat them as a guide, not a promise. Your restaurant may charge a bit less, especially if you eat in. Delivery apps often add their own markup on top."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#menu-cards"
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
              <a href="#quick-answer" className="text-brand hover:underline">Quick answer</a>
              <a href="#prices-by-category" className="text-brand hover:underline">Prices by category</a>
              <a href="#menu-cards" className="text-brand hover:underline">Menu cards</a>
              <a href="#specials" className="text-brand hover:underline">Specials &amp; deals</a>
              <a href="#faq" className="text-brand hover:underline">FAQs</a>
            </nav>
          </div>
          <div className="relative">
            <Image
              src="/images/hero/burger-hero.webp"
              alt="TGI Fridays menu — Signature Whiskey-Glaze Burger, a popular TGI Fridays menu item"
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

      <article className="mx-auto max-w-4xl px-4 pb-4 sm:px-6 lg:px-8">
        <h2 id="quick-answer" className={H2C + " scroll-mt-32"}>{"Quick Answer: What Most People Order"}</h2>
        <p className={P + " mt-4"}>
          {"Not sure where to start? These are the dishes that come up again and again, whether people order in the restaurant or through an app."}
        </p>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Item"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Good to know"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps" className="font-semibold text-brand hover:underline">{"Loaded Potato Skins"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$15.04"}</td>
                <td className="px-4 py-3 text-body">{"The starter Fridays is famous for. Made for sharing."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/mozzarella-sticks" className="font-semibold text-brand hover:underline">{"Mozzarella Sticks"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$14.21"}</td>
                <td className="px-4 py-3 text-body">{"Simple, crispy, and hard to go wrong with."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/cheeseburger" className="font-semibold text-brand hover:underline">{"Cheeseburger"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$16.93"}</td>
                <td className="px-4 py-3 text-body">{"The basic burger, with TGI Sauce."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/fridaystm-signature-whiskey-glaze-burger" className="font-semibold text-brand hover:underline">{"Signature Whiskey-Glaze Burger"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.42"}</td>
                <td className="px-4 py-3 text-body">{"Bacon, cheddar, and that sweet Whiskey-Glaze. 1,210 calories before any side."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/mains/cajun-shrimp-chicken-pasta" className="font-semibold text-brand hover:underline">{"Cajun Shrimp & Chicken Pasta"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$23.93"}</td>
                <td className="px-4 py-3 text-body">{"Spicy Cajun Alfredo. One of the most-liked items on delivery apps."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/whiskey-glazed-chicken" className="font-semibold text-brand hover:underline">{"Whiskey-Glazed Chicken"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$22.62"}</td>
                <td className="px-4 py-3 text-body">{"If you want the glaze without a burger bun."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/12oz-new-york-strip" className="font-semibold text-brand hover:underline">{"12 oz New York Strip"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$40.99"}</td>
                <td className="px-4 py-3 text-body">{"The priciest regular steak on the menu."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/salad-bowls/million-dollar-cobb" className="font-semibold text-brand hover:underline">{"Million Dollar Cobb Salad"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$18.36"}</td>
                <td className="px-4 py-3 text-body">{"Chicken, bacon, egg, avocado, blue cheese. Not a light salad, whatever the name suggests."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Brownie Obsession"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$11.84"}</td>
                <td className="px-4 py-3 text-body">{"The classic Fridays dessert. Order one for the table."}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"One thing worth knowing before you plan around any single price: TGI Fridays doesn't publish one national price list. Each restaurant sets its own. That's why you'll see the same burger at two different prices in two different cities, and why we keep saying \"example price\" in this guide."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Find Your TGI Fridays Menu"}</h2>
        <p className={P + " mt-4"}>
          {"People search \"menu TGI Fridays\" in a few different ways, and each one really means something slightly different. Some want prices. Some want calories. Some just want to know if their local restaurant is still open. Here's how to get each answer fast."}
        </p>
        <p className={P + " mt-4"}>
          {"Looking for a dish? Search the page for its name. "}
              <Link href="/hot-off-the-grill/whiskey-glazed-chicken" className="font-semibold text-brand hover:underline">{"Whiskey-Glazed Chicken"}</Link>
              {", "}
              <Link href="/apps" className="font-semibold text-brand hover:underline">{"Loaded Potato Skins"}</Link>
              {", wings, ribs — they're all covered below with example prices."}
        </p>
        <p className={P + " mt-4"}>
          {"Watching your budget? Jump to the price tables in each section, then check the specials. The $10 lunch and the "}
              <Link href="/meal-deals" className="font-semibold text-brand hover:underline">{"3 For All"}</Link>
              {" deal further down can bring a normal bill down a lot."}
        </p>
        <p className={P + " mt-4"}>
          {"Counting calories or avoiding an allergen? Skip straight to the nutrition and allergen sections. We pulled the numbers from the restaurant's own guide, dated February 17, 2026."}
        </p>
        <p className={P + " mt-4"}>
          {"Searching \"TGI Fridays menu near me\"? Do that on the official restaurant locator before anything else. This matters more than it used to. Fridays once had 601 U.S. restaurants at its peak in 2008. By late 2026, reports put the count at roughly 68 to 71. A lot of familiar locations have closed, so the one you remember may not be there anymore."}
        </p>
        <h2 id="prices-by-category" className={H2C + " scroll-mt-32"}>{"TGI Fridays Menu Prices by Category"}</h2>
        <p className={P + " mt-4"}>
          {"Here's the full picture, category by category. Prices are the Baltimore delivery examples mentioned above, not a national price list. Calories, where we list them, come from the official nutrition table."}
        </p>
        <h3 className={H3C}>{"Apps and Starters"}</h3>
        <p className={P + " mt-4"}>
          {"Fridays built its name on shareable starters, and for many tables it is still the best part of the menu. If you're with a group, two or three of these in the middle of the table beats everyone ordering their own main."}
        </p>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Starter"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/crispy-green-bean-fries" className="font-semibold text-brand hover:underline">{"Crispy Green Bean Fries"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$11.96"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/mozzarella-sticks" className="font-semibold text-brand hover:underline">{"Mozzarella Sticks"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$14.21"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps" className="font-semibold text-brand hover:underline">{"Loaded Potato Skins"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$15.04"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/pretzel-bites" className="font-semibold text-brand hover:underline">{"Pretzel Bites"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$15.63"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/pan-seared-pot-stickers" className="font-semibold text-brand hover:underline">{"Pan-Seared Pot Stickers"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$15.99"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/spinach-artichoke-dip" className="font-semibold text-brand hover:underline">{"Spinach Artichoke Dip"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$16.34"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Tostada Nachos"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.66"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Whiskey-Glazed Sesame Chicken Bites"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.07"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/classic-fridaystm-combo" className="font-semibold text-brand hover:underline">{"Classic FRIDAYS Combo"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$22.62"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/fridays-united/all-star-platter" className="font-semibold text-brand hover:underline">{"All-Star Platter"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$20.13"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/apps/fridaystm-signature-whiskey-glaze-sampler" className="font-semibold text-brand hover:underline">{"Signature Whiskey-Glaze Sampler"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$26.06"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"The All-Star Platter is worth a look on game days: six "}
              <Link href="/apps/boneless-wings" className="font-semibold text-brand hover:underline">{"boneless wings"}</Link>
              {", two cheeseburger sliders, and loaded fries in one order. The sampler costs more, but it lets a table try the whiskey glaze on a few different things at once."}
        </p>
        <h3 className={H3C}>{"Chicken Wings"}</h3>
        <p className={P + " mt-4"}>
          {"Wings come two ways here: traditional (bone-in) or boneless. Both are sold in three sizes — Starter with 8, Regular with 12, and Large with 16. Price depends on the size and sauce you pick, so there's no single wing price we can honestly print."}
        </p>
        <p className={P + " mt-4"}>
          {"Sauces usually include BBQ, Whiskey-Glaze, Nashville Hot, Frank's RedHot Buffalo, Garlic Parmesan, Dragon-Glaze, and Al Pastor. Not every restaurant stocks every sauce, so if you have your heart set on one, ask first."}
        </p>
        <p className={P + " mt-4"}>
          {"Quick tip if wings are the whole point of your visit: check the Monday deal in the specials section. It changes the math completely."}
        </p>
        <h3 className={H3C}>{"Burgers and Sandwiches"}</h3>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Burger or sandwich"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Cheeseburger Sliders"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$15.75"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/cheeseburger" className="font-semibold text-brand hover:underline">{"Cheeseburger"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$16.93"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/fridays-crispy-chicken-sandwich" className="font-semibold text-brand hover:underline">{"Crispy Chicken Sandwich"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$17.76"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/bacon-cheeseburger" className="font-semibold text-brand hover:underline">{"Bacon Cheeseburger"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$18.71"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/fridaystm-signature-whiskey-glaze-burger" className="font-semibold text-brand hover:underline">{"Signature Whiskey-Glaze Burger"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.42"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/fridaystm-signature-whiskey-glazed-chicken-sandwich" className="font-semibold text-brand hover:underline">{"Whiskey-Glazed Chicken Sandwich"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.42"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/bacon-ranch-chicken-sandwich" className="font-semibold text-brand hover:underline">{"Bacon Ranch Chicken Sandwich"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.42"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/truffle-mushroom-burger" className="font-semibold text-brand hover:underline">{"Truffle Mushroom Burger"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.78"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/texas-bbq-bacon-cheeseburger" className="font-semibold text-brand hover:underline">{"Texas BBQ Bacon Cheeseburger"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$20.01"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/the-frrib-sandwich" className="font-semibold text-brand hover:underline">{"The FRRIB Sandwich"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$21.20"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Beyond Meat Cheeseburger"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$21.91"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/burgers-sandwiches/philly-cheesesteak-sandwich" className="font-semibold text-brand hover:underline">{"Philly Cheesesteak"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$21.79"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"The "}
              <Link href="/burgers-sandwiches/fridaystm-signature-whiskey-glaze-burger" className="font-semibold text-brand hover:underline">{"Whiskey-Glaze Burger"}</Link>
              {" is the one to try if you've never been. It's a beef patty with bacon and cheddar under that sweet, sticky Whiskey-Glaze. Just know what you're signing up for: 1,210 calories for the burger alone, and Seasoned Fries add 230 more."}
        </p>
        <p className={P + " mt-4"}>
          {"Vegetarian? The Beyond Meat Cheeseburger uses a plant-based patty, and the menu notes it can be made without cheese if you want it vegan. Ask your server to confirm how it's cooked, since grills are shared."}
        </p>
        <h3 className={H3C}>{"Hot Off the Grill: Steaks, Ribs, and Salmon"}</h3>
        <p className={P + " mt-4"}>
          {"This is where the bill climbs. It's also where Fridays tries hardest to be a proper steakhouse, not just a burger place."}
        </p>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Grill item"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/whiskey-glazed-chicken" className="font-semibold text-brand hover:underline">{"Whiskey-Glazed Chicken"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$22.62"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/fridays-feast-pick-2" className="font-semibold text-brand hover:underline">{"Fridays Feast Pick 2"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$26.06"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/dragon-glazed-salmon" className="font-semibold text-brand hover:underline">{"Dragon-Glazed Salmon"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$27.95"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/salmon-filet" className="font-semibold text-brand hover:underline">{"Salmon Filet"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$27.95"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/fridays-feast-pick-3" className="font-semibold text-brand hover:underline">{"Fridays Feast Pick 3"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$29.85"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"The Classic"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$32.34"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/8oz-sirloin" className="font-semibold text-brand hover:underline">{"8 oz Sirloin"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$32.69"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/hot-off-the-grill/12oz-new-york-strip" className="font-semibold text-brand hover:underline">{"12 oz New York Strip"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$40.99"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"Can't pick one protein? That's exactly who the Fridays Feast is for. Pick 2 lets you combine two from chicken, shrimp, ribs, or sirloin, with sides. Pick 3 adds a third. For a lot of people this is better value than one big steak."}
        </p>
        <p className={P + " mt-4"}>
          {"Sauce choice matters more than you'd think. The 12 oz New York Strip is 970 calories with garlic butter, but 1,120 with Whiskey-Glaze. Same steak, 150 extra calories, just from what's poured on top."}
        </p>
        <p className={P + " mt-4"}>
          <Link href="/hot-off-the-grill/fridaystm-big-ribs" className="font-semibold text-brand hover:underline">{"Fridays Big Ribs"}</Link>
              {" are the slow-cooked option, usually with Whiskey-Glaze or Apple Butter BBQ. Rib prices move around by portion and location, so check your restaurant's menu for the current number."}
        </p>
        <h3 className={H3C}>{"Chicken, Seafood, and Pasta"}</h3>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Main dish"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/mains/bruschetta-chicken-pasta" className="font-semibold text-brand hover:underline">{"Bruschetta Chicken Pasta"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.07"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/mains/cajun-shrimp-chicken-pasta" className="font-semibold text-brand hover:underline">{"Cajun Shrimp & Chicken Pasta"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$23.93"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/mains/fish-chips" className="font-semibold text-brand hover:underline">{"Fish & Chips"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$23.45"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/mains/fried-shrimp" className="font-semibold text-brand hover:underline">{"Fried Shrimp"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$24.28"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/mains/sizzling-chicken-cheese" className="font-semibold text-brand hover:underline">{"Sizzling Chicken & Cheese"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$24.28"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Shrimp Scampi Pasta"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$26.30"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/mains/sizzling-chicken-shrimp" className="font-semibold text-brand hover:underline">{"Sizzling Chicken & Shrimp"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$26.65"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"The Cajun Shrimp & Chicken Pasta deserves its reputation. It's rich, a little spicy, and filling enough that most people don't finish it. The nutrition table lists it at 1,410 calories with the breadstick, with 81 grams of protein. Big plate, big numbers."}
        </p>
        <p className={P + " mt-4"}>
          {"The heaviest full plate in the whole nutrition guide is actually the "}
              <Link href="/meal-deals/blackened-chicken-alfredo" className="font-semibold text-brand hover:underline">{"Blackened Chicken Fettuccine Alfredo with Breadstick"}</Link>
              {": 1,740 calories and 4,180 mg of sodium. Delicious, probably. A light lunch, definitely not."}
        </p>
        <h3 className={H3C}>{"Salads, Soups, and Bowls"}</h3>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Salad, soup, or bowl"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/salad-bowls/white-cheddar-broccoli-soup" className="font-semibold text-brand hover:underline">{"White Cheddar Broccoli Soup"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$8.28"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/salad-bowls/chicken-bacon-ranch-salad" className="font-semibold text-brand hover:underline">{"Chicken Bacon Ranch Salad"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$18.12"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/salad-bowls/million-dollar-cobb" className="font-semibold text-brand hover:underline">{"Million Dollar Cobb"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$18.36"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/salad-bowls/thai-mango-salad" className="font-semibold text-brand hover:underline">{"Thai Mango Salad"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$18.36"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Aloha Chicken Bowl"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$18.36"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/meal-deals/chicken-caesar-salad" className="font-semibold text-brand hover:underline">{"Chicken Caesar Salad"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$19.42"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"A warning we wish more menus gave: salad does not automatically mean low calorie here. The Million Dollar Cobb has bacon, egg, avocado, and blue cheese. It's a full meal wearing a salad's name."}
        </p>
        <p className={P + " mt-4"}>
          {"If you genuinely want something lighter, the Thai Mango Salad and the Aloha Chicken Bowl are better starting points. The bowl lists at 630 calories with 26 grams of protein in the official table."}
        </p>
        <h3 className={H3C}>{"Sides and Extras"}</h3>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Side"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Jasmine Rice"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$3.66"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Seasoned Fries"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$3.78"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Mashed Potatoes"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$3.78"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/sides/basket-of-breadsticks" className="font-semibold text-brand hover:underline">{"Basket of Breadsticks"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$4.73"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Loaded Mashed Potatoes"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$5.08"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/sides/garlic-butter-broccoli-cheese" className="font-semibold text-brand hover:underline">{"Garlic-Butter Broccoli & Cheese"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$5.08"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Side of Broccoli"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$5.56"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Giant Onion Rings"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$5.68"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"4 Cheese Mac & Cheese"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$7.34"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"House or Caesar Side Salad"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$9.47"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"Sides look cheap, and they are. But they're also where a careful calorie count quietly falls apart. Fries, mac and cheese, loaded mash — each one can add several hundred calories to a plate that looked reasonable on its own."}
        </p>
        <h3 className={H3C}>{"Desserts"}</h3>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Dessert"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"New York Cheesecake"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$11.13"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/desserts/cinnamon-sugar-pretzel-bites" className="font-semibold text-brand hover:underline">{"Cinnamon Sugar Pretzel Bites"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$11.25"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Brownie Obsession"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$11.84"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Warm Vanilla Butter Cake"}</th>
                <td className="px-4 py-3 font-semibold text-brand">{"$11.84"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"Brownie Obsession is the famous one, and it's built for sharing. Dessert calories on this menu run from about 310 to 1,240 depending on what you pick, so splitting one is not a bad idea for your wallet or your waistline."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Wings, Ribs, and Cocktail Prices: Honest Anchors"}</h2>
        <p className={P + " mt-4"}>
          {"Wings, ribs, and cocktails do not have one fixed price we can print. Wings are priced by size and sauce, ribs by portion, and cocktails by location."}
        </p>
        <p className={P + " mt-4"}>
          {"What we can give you is anchors from the same example listing and current deals: the Kick Off Pack (12 wings with fries) was $20.13, the "}
              <Link href="/hot-off-the-grill/fridays-feast-pick-2" className="font-semibold text-brand hover:underline">{"Fridays Feast Pick 2"}</Link>
              {" — which can include ribs — was $26.06, and $5 "}
              <Link href="/tgi-fridays-happy-hour-menu-price" className="font-semibold text-brand hover:underline">{"happy hour"}</Link>
              {" covers selected cocktails, beers, wines, and bites at participating restaurants. Use those to budget, then confirm the exact price for your size, sauce, and location when you order."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Signature Favorites Worth Knowing"}</h2>
        <p className={P + " mt-4"}>
          {"Every chain has a few dishes that carry its name. At Fridays, it's really one sauce and a couple of starters."}
        </p>
        <p className={P + " mt-4"}>
          {"The Whiskey-Glaze. Sweet, a bit smoky, and used on almost everything: the burger, the chicken, wings, ribs, sliders, even sesame chicken bites. If you like sweet-and-savory, you'll probably love it. If you don't, order your sauce on the side the first time. One important detail for later: the glaze contains gluten."}
        </p>
        <p className={P + " mt-4"}>
          <Link href="/apps" className="font-semibold text-brand hover:underline">{"Loaded Potato Skins"}</Link>
              {". Crispy skins, melted cheese, bacon. They've been on this menu for decades, and there's a reason. Order them hot, eat them fast."}
        </p>
        <p className={P + " mt-4"}>
          {"Wings and ribs. Both are built around sauce choice. Two people can order \"the wings\" and end up with completely different meals depending on what they pick. That's the fun of it, honestly."}
        </p>
      </article>

      {/* Menu cards (kept from the previous homepage), in the middle of the content */}
      <section id="menu-cards" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">Browse the menu</p>
        <h2 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">TGI Fridays Menu Items &amp; Cards</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">
          {"Every dish in this guide, section by section. Tap View Details on any card for its price, calories and allergens, or open a section for the full category menu."}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="group relative block overflow-hidden rounded-xl border border-border"
            >
              <Image
                src={`/images/categories/${c.slug}.webp`}
                alt={`TGI Fridays menu — ${c.name} section`}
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
        <h3 className="mt-10 text-2xl font-extrabold text-ink">Top Hot Items</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hotItems.map((d) => (
            <DishCard key={`${d.category}/${d.slug}`} dish={d} />
          ))}
        </div>
        {CATEGORIES.map((c) => {
          const dishes = dishesByCategory(c.slug);
          const range = sectionRange(c.slug);
          return (
            <section key={c.slug} id={c.slug} className="scroll-mt-32 py-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-2xl font-extrabold text-ink sm:text-3xl">
                  <Link href={`/${c.slug}`} className="hover:text-brand">
                    {c.title}
                  </Link>
                </h3>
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
      </section>

      <article className="mx-auto max-w-4xl px-4 pb-4 sm:px-6 lg:px-8">
        <h2 id="specials" className={H2C + " scroll-mt-32"}>{"TGI Fridays Menu Specials and Deals"}</h2>
        <p className={P + " mt-4"}>
          {"This is the part most menu guides skip, and it's where you actually save money. Fridays runs several standing deals. The catch, as always: participating locations only, and offers change. These were reported as current in December 2026 (last checked December 12, 2026). Offers can end without notice, so confirm on the official promotions page before you go."}
        </p>
        <h3 className={H3C}>{"$10 Lunch, Weekdays Until 3 PM"}</h3>
        <p className={P + " mt-4"}>
          {"Ten lunch entrées for $10 each, Monday to Friday until 3 pm at most locations. The exact list of ten items can change, so look at your restaurant's lunch menu rather than assuming a favorite is included. Add a fountain drink at about $4.37 and you're at roughly $14.37 before tax. For a sit-down lunch, that's hard to beat."}
        </p>
        <p className={P + " mt-4"}>
          {"Some dishes also carry a lower lunch price and a higher dinner price for the exact same plate. The cheeseburger, bacon ranch chicken sandwich, and Caesar salad have all worked this way. Same food, different clock."}
        </p>
        <h3 className={H3C}>{"3 For All, From $11.99"}</h3>
        <p className={P + " mt-4"}>
          {"A full-size appetizer, an entrée, and a drink starting at $11.99. This launched in September 2026 and it is one of the best-value single-person deals on the menu right now. Read the fine print at your restaurant, because the starting price covers specific appetizer, entrée, and drink combinations, and not every menu item qualifies."}
        </p>
        <h3 className={H3C}>{"$5 Happy Hour"}</h3>
        <p className={P + " mt-4"}>
          {"Selected cocktails, beers, wines, and bites for $5. Times are set by each restaurant — many run it on weekday afternoons and again late at night. "}
              <Link href="/apps" className="font-semibold text-brand hover:underline">{"Loaded Potato Skins"}</Link>
              {" and whiskey-glazed chicken bites have both shown up on "}
              <Link href="/tgi-fridays-happy-hour-menu-price" className="font-semibold text-brand hover:underline">{"happy hour"}</Link>
              {" menus, which makes it a cheap way to try the signatures."}
        </p>
        <h3 className={H3C}>{"50-Cent Wings on Mondays"}</h3>
        <p className={P + " mt-4"}>
          {"From 5 pm to close on Mondays, wings run 50 cents each at participating restaurants, dine-in. Sauces have included Frank's RedHot Buffalo, Apple Butter BBQ, Nashville Hot, Dragon-Glaze, and Garlic Parmesan. If wings are your thing, Monday is your day. No contest."}
        </p>
        <h3 className={H3C}>{"Kids Eat Free on Tuesdays"}</h3>
        <p className={P + " mt-4"}>
          {"A free kids' meal with an adult entrée purchase on Tuesdays, during the current promotion period. For a family that would normally pay about $9 to $10 per child, that's real money back. More on kids' meals below."}
        </p>
        <h3 className={H3C}>{"Holiday and Limited-Time Offers"}</h3>
        <p className={P + " mt-4"}>
          {"Fridays runs seasonal pushes, like its holiday Elf Days: $5 in Elf Bucks when you spend $25, or $10 when you spend $50. Reports in December 2026 put that holiday offer through January 4, 2027, with redemption rules attached. After that date, treat this paragraph as expired until it is updated. The promotions page on the official site is the only place we'd trust for what's live this week."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"TGI Fridays Drink Menu"}</h2>
        <p className={P + " mt-4"}>
          {"Fridays started as a bar, and the "}
              <Link href="/drinks" className="font-semibold text-brand hover:underline">{"drink menu"}</Link>
              {" still shows it. You'll find the usual soft drinks, but the interesting stuff is the cocktails, margaritas, and frozen slushes."}
        </p>
        <p className={P + " mt-4"}>
          {"Cocktails and margaritas. Long Island Iced Tea is the famous one here — strong, sweet, and not to be underestimated. There are flavored margaritas, frozen daiquiris, and seasonal drinks that rotate through the year. The nutrition guide lists 24 cocktail and margarita rows, running about 90 to 390 calories each."}
        </p>
        <p className={P + " mt-4"}>
          {"Signature slushes. Frozen, fruity, and very sweet. A Signature Slush was $5.79 on the Baltimore delivery listing used for this guide, and the "}
              <Link href="/drinks/red-bull-passion-slush" className="font-semibold text-brand hover:underline">{"Red Bull Passion Slush"}</Link>
              {" was $8.05. On a hot day, we get the appeal."}
        </p>
        <p className={P + " mt-4"}>
          {"Non-alcoholic options. Strawberry Lemonade and Strawberry Passion Tea were both $5.79. A fountain drink was $4.37, iced tea about $4.14, and bottled water $4.62. Red Bull cans run higher, around $7.45. Feeding a group at home? Half-gallon jugs of iced tea and strawberry lemonade show up on delivery menus too, around $5.91 to $10.65."}
        </p>
        <p className={P + " mt-4"}>
          {"Beer and wine. Draft and bottled beer, ciders, seltzers, and wine by the glass. The nutrition table lists 65 rows in this section alone, which tells you how much choice there is. Selection depends heavily on the location and local rules."}
        </p>
        <p className={P + " mt-4"}>
          {"Alcohol is only served to guests of legal drinking age, and some restaurants — airport locations especially — run a shorter bar menu than a full neighborhood Fridays."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"TGI Fridays Kids Menu"}</h2>
        <p className={P + " mt-4"}>
          {"The "}
              <Link href="/kids-meals" className="font-semibold text-brand hover:underline">{"kids menu"}</Link>
              {" is for children 12 and younger. Each meal comes with a kid's side choice, which helps, because plain fries aren't the only option."}
        </p>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Kids' meal"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Example price"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/kids-meals/kid-s-cheddar-mac-cheese" className="font-semibold text-brand hover:underline">{"Kid's Cheddar Mac & Cheese"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$9.11"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/kids-meals/kid-s-pasta" className="font-semibold text-brand hover:underline">{"Kid's Pasta"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$9.11"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/kids-meals/kid-s-crispy-chicken-fingers" className="font-semibold text-brand hover:underline">{"Kid's Crispy Chicken Fingers"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$9.71"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/kids-meals/kid-s-fried-shrimp" className="font-semibold text-brand hover:underline">{"Kid's Fried Shrimp"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$9.71"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/kids-meals/kid-s-cheese-sliders" className="font-semibold text-brand hover:underline">{"Kid's Cheese Sliders"}</Link></th>
                <td className="px-4 py-3 font-semibold text-brand">{"$9.71"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"Sides and drinks for kids can include fries, fruit, vegetables, milk, or soft drinks, depending on the restaurant. The nutrition guide lists 24 kids' rows in total, from 0-calorie drinks up to about 670 calories for the biggest meals."}
        </p>
        <p className={P + " mt-4"}>
          {"Two money notes for parents. First, the Tuesday kids-eat-free deal above. Second, Fridays Rewards points can be redeemed for a free kids' meal at 75 points. If you eat here even a few times a year with children, that adds up."}
        </p>
        <p className={P + " mt-4"}>
          {"Kids' desserts change more than the mains do, so ask your server what is available that day."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Nutrition Facts and Calories: The Real Numbers"}</h2>
        <p className={P + " mt-4"}>
          {"Most menu pages wave at nutrition without giving you a single figure. Let's not do that. Everything below comes from the restaurant's own Nutrition and Allergen Information table, dated February 17, 2026."}
        </p>
        <p className={P + " mt-4"}>
          {"First, a reality check. Across 212 food rows in that table, the median is 460 calories. Sounds modest, right? But many rows are just pieces — a sauce, a dressing, a bun swap. A complete plate usually sits much higher, and then you add a side and a drink on top."}
        </p>
        <h3 className={H3C}>{"Lighter Full Plates"}</h3>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Plate"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Calories"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Sodium"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Protein"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Grilled Salmon with Garlic-Butter Broccoli"}</th>
                <td className="px-4 py-3 text-body">{"430"}</td>
                <td className="px-4 py-3 text-body">{"1,200 mg"}</td>
                <td className="px-4 py-3 text-body">{"40 g"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"6 oz Sirloin with Seasoned Fries"}</th>
                <td className="px-4 py-3 text-body">{"500"}</td>
                <td className="px-4 py-3 text-body">{"630 mg"}</td>
                <td className="px-4 py-3 text-body">{"33 g"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Thai Mango Salad with Pot Stickers"}</th>
                <td className="px-4 py-3 text-body">{"540"}</td>
                <td className="px-4 py-3 text-body">{"1,570 mg"}</td>
                <td className="px-4 py-3 text-body">{"12 g"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Aloha Chicken Bowl"}</th>
                <td className="px-4 py-3 text-body">{"630"}</td>
                <td className="px-4 py-3 text-body">{"990 mg"}</td>
                <td className="px-4 py-3 text-body">{"26 g"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Chicken Al Pastor Bowl"}</th>
                <td className="px-4 py-3 text-body">{"700"}</td>
                <td className="px-4 py-3 text-body">{"1,600 mg"}</td>
                <td className="px-4 py-3 text-body">{"29 g"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"Yes, the sirloin with fries really is 500 calories in the table. Portion size does a lot of work there. The salmon plate is the standout: 430 calories and 40 grams of protein is a genuinely sensible dinner."}
        </p>
        <h3 className={H3C}>{"Heavier Full Plates"}</h3>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"Plate"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Calories"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Sodium"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"Protein"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><Link href="/meal-deals/blackened-chicken-alfredo" className="font-semibold text-brand hover:underline">{"Blackened Chicken Fettuccine Alfredo with Breadstick"}</Link></th>
                <td className="px-4 py-3 text-body">{"1,740"}</td>
                <td className="px-4 py-3 text-body">{"4,180 mg"}</td>
                <td className="px-4 py-3 text-body">{"62 g"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Chicken Fingers, Whiskey-Glaze, 6 pc"}</th>
                <td className="px-4 py-3 text-body">{"1,460"}</td>
                <td className="px-4 py-3 text-body">{"2,630 mg"}</td>
                <td className="px-4 py-3 text-body">{"43 g"}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"Cajun Shrimp & Chicken Pasta with Breadstick"}</th>
                <td className="px-4 py-3 text-body">{"1,410"}</td>
                <td className="px-4 py-3 text-body">{"2,760 mg"}</td>
                <td className="px-4 py-3 text-body">{"81 g"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"Two more for reference: the "}
              <Link href="/burgers-sandwiches/fridaystm-signature-whiskey-glaze-burger" className="font-semibold text-brand hover:underline">{"Whiskey-Glaze Burger"}</Link>
              {" is 1,210 calories before any side, and the "}
              <Link href="/hot-off-the-grill/12oz-new-york-strip" className="font-semibold text-brand hover:underline">{"12 oz New York Strip"}</Link>
              {" with Whiskey-Glaze is 1,120 calories."}
        </p>
        <p className={P + " mt-4"}>
          {"Sodium is the number people overlook. The highest value in the entire table is 6,210 mg, for Loaded Tots. For context, that's close to three days' worth of the usual 2,300 mg daily limit, in one starter. Cheese, bacon, and sauces stack up fast."}
        </p>
        <h3 className={H3C}>{"How to Read the Nutrition Guide"}</h3>
        <p className={P + " mt-4"}>
          {"A few habits will save you from bad surprises:"}
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li className={P}>
            {"Find the exact row. Mozzarella sticks are listed by count and by sauce. Chicken fingers by count and glaze. The wrong row gives you the wrong number."}
          </li>
          <li className={P}>
            {"Add the pieces yourself. Wings, burgers, and kids' meals are often printed without sauce, side, or drink. The burger is 1,210; with fries it's about 1,440."}
          </li>
          <li className={P}>
            {"Watch the sauce. As the steak example shows, a glaze can add 150 calories without changing the dish."}
          </li>
          <li className={P}>
            {"Check serving size before comparing. A starter meant for four people will always look terrible next to a single salad. That doesn't mean you ate all of it. Well. Hopefully."}
          </li>
        </ul>
        <p className={P + " mt-4"}>
          {"The guide also lists total fat, saturated fat, cholesterol, carbs, fiber, sugar, and protein for each item. A 2,000-calorie day is the standard reference, but your needs may be higher or lower."}
        </p>
        <h3 className={H3C}>{"Building a More Balanced Meal Here"}</h3>
        <p className={P + " mt-4"}>
          {"It can be done, it just takes a little intent. Grilled chicken, steak, or salmon for protein. A vegetable side or side salad instead of fries, at least sometimes. Sauce on the side, so you control how much goes on. Water or unsweet tea instead of a slush, which can carry as much sugar as a dessert."}
        </p>
        <p className={P + " mt-4"}>
          {"And share the starter. That's not diet advice, that's just how this menu was designed to be eaten."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Allergen Menu and Gluten-Sensitive Options"}</h2>
        <p className={P + " mt-4"}>
          {"If you have a food allergy, this section matters more than the prices. The official TGI Fridays "}
              <Link href="/tgi-fridays-allergen-menu" className="font-semibold text-brand hover:underline">{"allergen menu"}</Link>
              {" marks nine allergens for each item: egg, fish, milk, peanut, sesame, shellfish, soy, tree nut, and wheat."}
        </p>
        <p className={P + " mt-4"}>
          {"One thing to understand clearly: a blank in the table does not mean \"safe.\" It means the table prints no mark for that row. Recipes describe ingredients, not kitchens. Fridays states plainly that its kitchens use shared cooking and preparation areas, and it cannot guarantee any item is free of an allergen. Fried items in particular tend to carry almost every mark at once."}
        </p>
        <p className={P + " mt-4"}>
          {"So the routine is simple. Check the guide before you go. Tell your server about the allergy before you order, not after the food arrives. Ask about shared fryers and prep surfaces if your allergy is severe."}
        </p>
        <h3 className={H3C}>{"TGI Fridays Gluten Free Menu? Read This First"}</h3>
        <p className={P + " mt-4"}>
          {"People search for a gluten free menu, but that's not quite what Fridays offers. What it has is gluten-sensitive items, marked GS on the menu. Examples have included the "}
              <Link href="/hot-off-the-grill/12oz-new-york-strip" className="font-semibold text-brand hover:underline">{"12 oz New York Strip"}</Link>
              {", "}
              <Link href="/hot-off-the-grill/8oz-sirloin" className="font-semibold text-brand hover:underline">{"8 oz Sirloin"}</Link>
              {", salmon filet, grilled chicken, "}
              <Link href="/burgers-sandwiches/truffle-mushroom-burger" className="font-semibold text-brand hover:underline">{"Truffle Mushroom Burger"}</Link>
              {", Beyond Meat "}
              <Link href="/burgers-sandwiches/cheeseburger" className="font-semibold text-brand hover:underline">{"Cheeseburger"}</Link>
              {", and "}
              <Link href="/meal-deals/chicken-caesar-salad" className="font-semibold text-brand hover:underline">{"Chicken Caesar Salad"}</Link>
              {"."}
        </p>
        <p className={P + " mt-4"}>
          {"You can also order a burger without the bun — the restaurant calls that \"green-style.\" But two warnings. First, gluten-sensitive is not the same as gluten-free, because of the shared kitchen. Second, the famous Whiskey-Glaze contains gluten. If you're avoiding gluten, the signature sauce is off the table, and nobody wants to learn that after ordering."}
        </p>
        <h3 className={H3C}>{"Dairy-Free and Other Diets"}</h3>
        <p className={P + " mt-4"}>
          {"Cheese, butter, and creamy sauces hide in a lot of this menu. Some dishes can be adjusted — cheese left off, a different side swapped in — but a change doesn't guarantee a dairy-free plate. The Beyond Meat burger without cheese is the clearest vegan path. For anything stricter, the allergen guide plus a conversation with your server is the way to go."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"How Much Does TGI Fridays Cost, Really?"}</h2>
        <p className={P + " mt-4"}>
          {"Menu prices are one thing. The actual bill is another. Here's what a few common visits look like using the example prices in this guide, before tax and tip."}
        </p>
        <p className={P + " mt-4"}>
          {"Lunch for one, using the deal. A $10 lunch entrée plus a $4.37 fountain drink comes to about $14.37. Order the same kind of meal at dinner and you could easily pay $20 or more."}
        </p>
        <p className={P + " mt-4"}>
          {"Dinner for two. A "}
              <Link href="/burgers-sandwiches/fridaystm-signature-whiskey-glaze-burger" className="font-semibold text-brand hover:underline">{"Whiskey-Glaze Burger"}</Link>
              {" at $19.42, "}
              <Link href="/mains/cajun-shrimp-chicken-pasta" className="font-semibold text-brand hover:underline">{"Cajun Shrimp & Chicken Pasta"}</Link>
              {" at $23.93, and two fountain drinks at $4.37 each: about $52.09. Add "}
              <Link href="/apps/mozzarella-sticks" className="font-semibold text-brand hover:underline">{"Mozzarella Sticks"}</Link>
              {" to share and you're near $66.30. Tax and a tip take it from there."}
        </p>
        <p className={P + " mt-4"}>
          {"Family of four. A "}
              <Link href="/burgers-sandwiches/cheeseburger" className="font-semibold text-brand hover:underline">{"Cheeseburger"}</Link>
              {" at $16.93, "}
              <Link href="/hot-off-the-grill/whiskey-glazed-chicken" className="font-semibold text-brand hover:underline">{"Whiskey-Glazed Chicken"}</Link>
              {" at $22.62, Kid's Chicken Fingers at $9.71, Kid's Mac & Cheese at $9.11, and two adult drinks: about $67.11 before the kids' drinks, tax, and tip. Go on a Tuesday during the kids-eat-free promotion and you could save roughly $18.82 on the two kids' meals alone."}
        </p>
        <p className={P + " mt-4"}>
          {"Game day at home. Gameday Packs were listed at $20.13 for the Kick Off Pack, $36.72 for the Huddle Pack, and $39.09 for the Touchdown Pack. For a group, that's usually cheaper than ordering wings, sliders, and fries separately."}
        </p>
        <p className={P + " mt-4"}>
          {"Why do prices vary so much? Location, mostly. Rent and wages differ by city, each restaurant sets its own menu prices, and delivery platforms add markups and fees. A dine-in burger and a delivered burger are often two different prices for the same food. If the difference matters to you, order pickup directly and skip the app."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"TGI Fridays Menu by City"}</h2>
        <p className={P + " mt-4"}>
          {"A lot of people don't search for the general menu. They search for their restaurant: the TGI Fridays Southfield menu, the TGI Fridays Orlando menu, and so on. That makes sense, because prices and even the dishes themselves can differ by location."}
        </p>
        <p className={P + " mt-4"}>
          {"One honest note before the table: we do not publish a separate verified price list for each city below, because Fridays prices differ by restaurant and some locations have closed. Anyone who prints one price for all of these cities is guessing."}
        </p>
        <p className={P + " mt-4"}>
          {"Here's our advice for every city below, and it starts with a step most guides skip. Confirm the restaurant is still open. With the chain down to roughly 70 U.S. locations in late 2026, a menu page for a closed restaurant is worse than useless — it'll send you on a drive for nothing. The official locator is the source to trust."}
        </p>
        <p className={P + " mt-4"}>
          {"Once you've confirmed your restaurant, select it on the official ordering site. That's the only way to see its real prices, its "}
              <Link href="/tgi-fridays-happy-hour-menu-price" className="font-semibold text-brand hover:underline">{"happy hour"}</Link>
              {" times, and whether it takes delivery, curbside, or pickup only."}
        </p>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
                <th scope="col" className="px-4 py-3 font-bold">{"City menu people search for"}</th>
                <th scope="col" className="px-4 py-3 font-bold">{"What to check first"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Southfield menu"}</th>
                <td className="px-4 py-3 text-body">{"Confirm the location is still listed, then check lunch and happy hour times."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Dover menu"}</th>
                <td className="px-4 py-3 text-body">{"Check whether online ordering is offered or if it's dine-in and phone orders only."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Frederick menu"}</th>
                <td className="px-4 py-3 text-body">{"Compare its burger and steak prices with the examples above."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Waldorf menu"}</th>
                <td className="px-4 py-3 text-body">{"Ask which current specials that restaurant is running."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Orlando menu"}</th>
                <td className="px-4 py-3 text-body">{"Orlando was still taking online orders in November 2026. Tourist-area prices can run higher, so check before you go."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Chicago menu"}</th>
                <td className="px-4 py-3 text-body">{"Chicago was also open for online orders in November 2026. Check parking and hours if you're heading downtown."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Conway menu"}</th>
                <td className="px-4 py-3 text-body">{"Conway, Arkansas was open for online orders in November 2026. Gameday Packs are worth checking there."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Atlanta menu"}</th>
                <td className="px-4 py-3 text-body">{"Confirm which Atlanta-area location is still open before you travel."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Fort Smith menu"}</th>
                <td className="px-4 py-3 text-body">{"Verify hours, especially on Sundays, before planning a family visit."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Garner menu"}</th>
                <td className="px-4 py-3 text-body">{"Check kids-eat-free Tuesday participation if you're going with children."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Hanover menu"}</th>
                <td className="px-4 py-3 text-body">{"Look at delivery options and fees for your address."}</td>
              </tr>
              <tr className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{"TGI Fridays Stoughton menu"}</th>
                <td className="px-4 py-3 text-body">{"Confirm this location is still listed before you travel; Massachusetts locations have closed in recent years."}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={P + " mt-4"}>
          {"If your city isn't listed, the process is the same. Locator first, then that restaurant's own menu. Any site that prints one price and claims it works for every Fridays in America is guessing."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Platters, Party Trays, and Catering"}</h2>
        <p className={P + " mt-4"}>
          {"Feeding more than four people changes the order. Individual entrées get expensive fast, and honestly, nobody at a party wants to wait for twelve separate plates."}
        </p>
        <p className={P + " mt-4"}>
          {"The Gameday Packs are the easy answer: the Kick Off Pack with 12 wings and fries, plus the larger Huddle and Touchdown packs. The "}
              <Link href="/fridays-united/all-star-platter" className="font-semibold text-brand hover:underline">{"All-Star Platter"}</Link>
              {" covers a small group. The "}
              <Link href="/apps/classic-fridaystm-combo" className="font-semibold text-brand hover:underline">{"Classic FRIDAYS Combo"}</Link>
              {" and the Whiskey-Glaze Sampler work when people want a bit of everything."}
        </p>
        <p className={P + " mt-4"}>
          {"Family platters are built for groups of about four to six, mixing wings, "}
              <Link href="/apps" className="font-semibold text-brand hover:underline">{"appetizers"}</Link>
              {", entrées, and sides. For office lunches and bigger events, Fridays offers "}
              <Link href="/platters-trays" className="font-semibold text-brand hover:underline">{"catering"}</Link>
              {" at eligible locations, ordered online or through the restaurant. Lead times vary, so call ahead for large orders rather than assuming same-day works."}
        </p>
        <p className={P + " mt-4"}>
          {"Planning a birthday or team dinner? Many restaurants take large-party reservations for groups of eight or more. Within 24 hours, contact the restaurant directly instead of relying on an online form."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"How to Order"}</h2>
        <p className={P + " mt-4"}>
          {"Online or app. Pick your restaurant on the official site or in the TGI Fridays app, build your order, and choose pickup or delivery. Selecting the restaurant first is the whole trick — it's what makes the prices real."}
        </p>
        <p className={P + " mt-4"}>
          {"Delivery. Most participating locations deliver, either directly or through apps like DoorDash, Uber Eats, and Grubhub. Check the fee and the menu prices before you confirm. App prices are often higher than the restaurant's own, and third-party delivery orders don't earn Rewards points."}
        </p>
        <p className={P + " mt-4"}>
          {"Pickup and curbside. Order ahead, pick a time, and collect it yourself. Some locations offer curbside, where staff bring the food to your car. Advance orders are accepted at participating restaurants, which is handy for office lunches."}
        </p>
        <p className={P + " mt-4"}>
          {"Dine-in. Still the best way to get the full bar menu and the "}
              <Link href="/tgi-fridays-happy-hour-menu-price" className="font-semibold text-brand hover:underline">{"happy hour"}</Link>
              {" deals. Most locations open late morning for lunch and run through dinner, later on Friday and Saturday nights. Holiday hours shift, so check your restaurant's listing before a special trip."}
        </p>
        <p className={P + " mt-4"}>
          {"Something wrong with an order, or a question the restaurant can't answer? Guest Relations is 1-800-374-3297, and there's a contact form on the official site."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Fridays Rewards and Gift Cards"}</h2>
        <p className={P + " mt-4"}>
          {"Fridays Rewards is free to join, and the math is simple: 1 point for every qualifying $1 spent. Sign in when you order online, or give your server the phone number on your account when you dine in."}
        </p>
        <p className={P + " mt-4"}>
          {"At 75 points you can choose a free non-alcoholic drink, appetizer, kids' meal, or dessert. At 150 points, a free entrée. Members also get offers like free chips and salsa or $3 off an appetizer on eligible dine-in visits, a free appetizer with a first qualifying entrée, and a birthday surprise. If you go even four or five times a year, skipping this is leaving food on the table. Literally."}
        </p>
        <p className={P + " mt-4"}>
          {"Gift cards come in physical and electronic versions, from $5 to $500. Per the official FAQ, they don't expire and carry no fees. They're valid at participating U.S. restaurants, not internationally, so check the balance and your location before you rely on one for a big group bill."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"Download the TGI Fridays Menu PDF"}</h2>
        <p className={P + " mt-4"}>
          {"Searching for a TGI Fridays menu PDF usually means one of three documents, and it helps to know which one you actually need."}
        </p>
        <p className={P + " mt-4"}>
          {"The large-print menu lists items by name in an easy-to-read format. It doesn't include prices, because pricing is set per restaurant. Good for browsing dishes, useless for budgeting."}
        </p>
        <p className={P + " mt-4"}>
          {"The nutrition PDF is the February 2026 guide behind the calorie numbers in this article: fat, sodium, carbs, protein, sugar, the works, category by category."}
        </p>
        <p className={P + " mt-4"}>
          {"The allergen PDF marks the nine allergens item by item. If someone in your group has an allergy, this is the document to read before you leave home, not at the table."}
        </p>
        <p className={P + " mt-4"}>
          {"Whatever you download, check the date on it. An old PDF can list dishes that are gone and nutrition figures that have changed. If a saved copy disagrees with your restaurant's current menu, the restaurant wins."}
        </p>
        <h2 className={H2C + " scroll-mt-32"}>{"About TGI Fridays: Still Open?"}</h2>
        <p className={P + " mt-4"}>
          {"Alan Stillman opened the first TGI Fridays in Manhattan in 1965. The red-and-white stripes, the friendly bar, the slogan \"In Here, It's Always Friday\" — it helped invent the American bar-and-grill format that a dozen chains later copied."}
        </p>
        <p className={P + " mt-4"}>
          {"The recent story is rougher. The U.S. count peaked around 601 in 2008. The corporate restaurant company filed for bankruptcy in late 2024, closures followed, and by late 2026 only about 68 to 71 U.S. restaurants remained, now franchise-owned. Internationally the brand is much bigger, with roughly 400 restaurants in almost 40 countries."}
        </p>
        <p className={P + " mt-4"}>
          {"So yes, TGI Fridays is still open. There are just far fewer of them, which is why checking the locator before you drive is now step one, not an afterthought. The good news: the menu at the surviving restaurants still looks like Fridays. Whiskey glaze, potato skins, wings, big pasta, brownie at the end."}
        </p>
        <p className={P + " mt-4"}>
          {"What makes it different from the place next door? Mostly that sauce, and a menu built for groups where nobody has to agree. One person wants a steak, another wants sliders and a slush, the kids want mac and cheese. Fridays handles that table better than most."}
        </p>
        <h2 id="faq" className={H2C + " scroll-mt-32"}>{"TGI Fridays Menu FAQs"}</h2>
        <div className="mt-4">
          <Faq items={HOME_FAQ} headingLevel={3} />
        </div>
        <p className={P + " mt-8"}>
          {"For the restaurant's own photos, seasonal offers and opening news, follow the official "}
          <a
            href="https://www.instagram.com/tgifridays/"
            target="_blank"
            rel="noopener"
            className="font-semibold text-brand hover:underline"
          >
            {"TGI Fridays Instagram page (@tgifridays)"}
          </a>
          {" — and for more detail on individual dishes, deals and ordering, browse our "}
          <Link href="/blog" className="font-semibold text-brand hover:underline">
            {"menu guides blog"}
          </Link>
          {"."}
        </p>
      </article>
    </div>
  );
}
