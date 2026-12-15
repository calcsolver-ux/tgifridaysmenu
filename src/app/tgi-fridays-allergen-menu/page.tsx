import type { Metadata } from "next";
import Link from "next/link";
import { DISHES, dishesByCategory } from "@/data/menu";
import { dishPriceLabel, formatPrice } from "@/lib/format";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceNote from "@/components/PriceNote";
import Faq from "@/components/Faq";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";
import { SectionTable } from "@/components/ContentBlocks";
import { fitDescription } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "TGI Fridays Allergen Menu With Prices 2026 | Menu Guide",
  description: fitDescription(
    "Every TGI Fridays dish with its price and allergens from the official February 2026 guide. Nine allergen categories, dairy-free and gluten-sensitive options explained.",
  ),
  alternates: { canonical: `${SITE.baseUrl}/tgi-fridays-allergen-menu/` },
};

const ALLERGEN_DEFS: { name: string; definition: string }[] = [
  { name: "Egg", definition: "Eggs and foods made with egg, including some breadings, sauces and dressings." },
  { name: "Milk", definition: "Milk and dairy — cheese, butter, cream and sauces made with them." },
  { name: "Wheat", definition: "Wheat in buns, breading, pasta, croutons and some sauces." },
  { name: "Soy", definition: "Soy in oils, marinades, sauces and some breadings." },
  { name: "Peanut", definition: "Peanuts and peanut-containing sauces or desserts." },
  { name: "Tree Nuts", definition: "Tree nuts such as pecans, almonds and walnuts, mostly in desserts." },
  { name: "Fish", definition: "Fish and fish-derived ingredients, including some sauces and dressings." },
  { name: "Shellfish", definition: "Shrimp and other shellfish, including fried shrimp dishes." },
  { name: "Sesame", definition: "Sesame in buns, oils, seeds and some sauces." },
];

const ALLERGEN_FAQ = [
  {
    q: "How many allergens does the TGI Fridays guide cover?",
    a: "Nine: egg, milk, wheat, soy, peanut, tree nuts, fish, shellfish and sesame. Every table on this page uses those nine categories.",
  },
  {
    q: "Does TGI Fridays have an allergen menu?",
    a: "Yes — the restaurant publishes a Nutrition & Allergen Guide (17 February 2026). This page turns it into a dish-by-dish menu with prices.",
  },
  {
    q: "Do prices vary by location?",
    a: "Yes. Most restaurants are franchise-owned and set their own prices, and delivery apps usually add a markup. Treat every price here as a dine-in guide.",
  },
  {
    q: "What if I have a peanut allergy?",
    a: "Tell your server before ordering and ask for the current allergen chart. Peanut appears mainly in desserts and some sauces — and shared prep areas mean cross-contact is possible even where a dish lists no peanut.",
  },
  {
    q: "Are there gluten-sensitive options?",
    a: "Yes — dishes marked GS in the guide, and burgers can be ordered lettuce-wrapped (green-style). Nothing is certified gluten-free, and cross-contact is possible.",
  },
  {
    q: "Does the Brownie Obsession contain nuts?",
    a: "Yes — the Brownie Obsession contains peanut and tree nuts. It costs $9.29 on the allergen menu.",
  },
  {
    q: "Can I ask for a dish to be changed?",
    a: "Yes — most dishes can be modified, for example sauce on the side or a different side. Ask your server; some changes cost extra.",
  },
  {
    q: "Where can I find the latest nutrition information?",
    a: "On the official TGI Fridays site and in the published Nutrition & Allergen Guide. This page is updated when a new guide is published.",
  },
];

function priceAllergenRows(categorySlug: string) {
  return dishesByCategory(categorySlug)
    .filter((d) => d.prices.length > 0 || d.allergens.length > 0)
    .map((d) => [
      <Link key="name" href={`/${d.category}/${d.slug}`} className="font-semibold text-brand hover:underline">
        {d.name}
      </Link>,
      dishPriceLabel(d) ?? "Varies",
      d.allergens.length > 0 ? d.allergens.join(", ") : "—",
      d.allergenSource === "official" ? "Official" : d.allergenSource === "estimated" ? "Estimated*" : "—",
      <Link
        key="details"
        href={`/${d.category}/${d.slug}`}
        className="inline-flex min-h-9 items-center rounded-lg bg-night px-3 py-1.5 text-xs font-bold text-white hover:bg-brand"
      >
        Details
      </Link>,
    ]);
}

export default function AllergenMenuPage() {
  const appetizers = priceAllergenRows("apps");
  const burgers = priceAllergenRows("burgers-sandwiches");
  const desserts = priceAllergenRows("desserts");
  const allWithData = DISHES.filter((d) => d.allergens.length > 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: "Allergen Menu", item: `${SITE.baseUrl}/tgi-fridays-allergen-menu/` },
        ])}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Allergen Menu" }]} />
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">
        TGI Fridays Allergen Menu With Prices [2026]
      </h1>
      <div className="mt-4">
        <PriceNote />
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Quick Overview</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          This page lists TGI Fridays dishes with their prices and the allergens from the official Nutrition &amp;
          Allergen Guide (17 February 2026). A blank cell does <strong>not</strong> mean a dish is safe for you —
          it means no allergen is listed for it in the guide. Nothing here is a guarantee: kitchens share fryers,
          grills and prep surfaces.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Allergen Menu With Prices</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          {allWithData.length} dishes on this guide carry an allergen listing. Rows marked Official come from the
          guide; rows marked Estimated* are our inference from the ingredients — clearly not a guarantee.
        </p>
        {appetizers.length > 0 && (
          <>
            <h3 className="mt-6 text-xl font-bold text-ink">Popular Appetizers and Their Allergens</h3>
            <SectionTable
              table={{ headers: ["Dish", "Price", "Allergens", "Source", "Details"], rows: appetizers }}
            />
          </>
        )}
        {burgers.length > 0 && (
          <>
            <h3 className="mt-6 text-xl font-bold text-ink">Burgers and Sandwiches</h3>
            <SectionTable table={{ headers: ["Dish", "Price", "Allergens", "Source", "Details"], rows: burgers }} />
          </>
        )}
        {desserts.length > 0 && (
          <>
            <h3 className="mt-6 text-xl font-bold text-ink">Desserts</h3>
            <SectionTable table={{ headers: ["Dish", "Price", "Allergens", "Source", "Details"], rows: desserts }} />
          </>
        )}
        <p className="mt-3 text-sm text-muted">
          Dessert prices from the allergen guide: Brownie Obsession $9.29, Cinnamon Sugar Pretzel Bites $8.69, NY
          Cheesecake $8.89. The Brownie Obsession contains peanut and tree nuts.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Dairy-Free Menu</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          Few dishes are dairy-free as served — cheese, butter and cream appear across appetizers, mains and sides.
          The plainest starting points are plain grilled proteins and plain steamed vegetables with no sauce; ask for
          sauces and butter on the side and confirm with your server, because dairy hides in marinades and dressings.
          The Beyond Meat patty and gluten-free vegan bun carry no allergens in the nine-category matrix, but the
          finished burger is not automatically dairy-free once cheese and sauce are added.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Gluten-Sensitive and Wheat Information</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          Dishes marked GS in the official guide are prepared with gluten-sensitive guests in mind, and burgers can
          be ordered lettuce-wrapped (green-style) instead of on a bun. Wheat still appears in breading, buns,
          pasta, croutons and some sauces, and nothing is certified gluten-free — shared fryers and prep areas mean
          cross-contact is possible. If you are coeliac, tell the restaurant before ordering.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Understanding the Allergen Chart</h2>
        <SectionTable
          table={{
            headers: ["Allergen", "What it covers"],
            rows: ALLERGEN_DEFS.map((a) => [a.name, a.definition]),
          }}
        />
        <p className="mt-3 text-base leading-relaxed text-body">
          A dish can list several allergens at once — fried items, for example, often list egg, milk, wheat, soy,
          fish, sesame and shellfish together because of shared breading and fryers.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Does TGI Fridays Guarantee Allergen-Free Food?</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          No. The restaurant does not guarantee allergen-free food. Shared fryers, grills and prep areas are used
          across the menu, so trace amounts of any allergen can reach any dish. Do not use this site — or the menu —
          as your only check if you have a severe allergy.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">How to Check Allergen Information Before Ordering</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-relaxed text-body">
          <li>Check the dish on this page first and note its allergens.</li>
          <li>Open the dish page for the full allergen list and source.</li>
          <li>Call the restaurant ahead and ask for the current allergen chart.</li>
          <li>Tell your server about the allergy when you arrive — before you order.</li>
          <li>Ask how the dish is prepared (fryer, grill, sauce) for your dish.</li>
          <li>Ask for sauces and dressings on the side where possible.</li>
          <li>Confirm the dish again when it arrives at the table.</li>
        </ol>
      </section>

      <div className="mt-10">
        <Faq items={ALLERGEN_FAQ} />
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-ink">Final Thoughts</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          Allergen information helps you narrow the menu down — it does not replace a conversation with the
          restaurant. When in doubt, pick the plainest dish, ask for sauces on the side, and confirm with your
          server. Prices on this page are dine-in figures last checked in November 2026 and vary by location.
        </p>
        <p className="mt-4 text-base">
          <Link href="/tgi-fridays-nutrition-calculator" className="font-semibold text-brand hover:underline">
            Build your meal in the nutrition calculator →
          </Link>
          {" · "}
          <Link href="/faq" className="font-semibold text-brand hover:underline">
            Frequently asked questions
          </Link>
        </p>
        <p className="mt-2 text-sm text-muted">
          Example prices: Loaded Potato Skins {formatPrice(11.99)}, Mozzarella Sticks {formatPrice(11.29)}, Loaded
          Tots {formatPrice(12.19)}, Bacon Cheeseburger {formatPrice(14.99)}, Brownie Obsession {formatPrice(9.29)}.
        </p>
      </section>
    </div>
  );
}
