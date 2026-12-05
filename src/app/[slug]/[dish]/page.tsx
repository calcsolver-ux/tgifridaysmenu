import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DISHES,
  dishesByCategory,
  getCategory,
  getDish,
} from "@/data/menu";
import { CATEGORY_CONTENT } from "@/data/categories";
import type { Dish } from "@/data/types";
import {
  dishMinPrice,
  dishPriceLabel,
  formatPrice,
  median,
  priceRank,
  calorieRank,
  valueStats,
} from "@/lib/format";
import { fitTitle, fitDescription } from "@/lib/seo";
import { SITE } from "@/data/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceNote from "@/components/PriceNote";
import DishImage from "@/components/DishImage";
import DishCard from "@/components/DishCard";
import NutritionGrid, { ValueStats } from "@/components/NutritionGrid";
import AllergenChips from "@/components/AllergenChips";
import Faq from "@/components/Faq";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return DISHES.map((d) => ({ slug: d.category, dish: d.slug }));
}

/** Dish title in 50–60 chars: try the full pattern, then shorter variants. */
function dishTitle(name: string): string {
  const candidates = [
    `${name} Price & Calories | TGI Fridays Menu`,
    `${name} Price & Calories`,
    `${name} Price | TGI Fridays Menu`,
    `${name} Price`,
  ];
  return candidates.find((c) => c.length >= 50 && c.length <= 60) ?? fitTitle(candidates[0]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; dish: string }>;
}): Promise<Metadata> {
  const { slug: category, dish: slug } = await params;
  const dish = getDish(category, slug);
  if (!dish) return { title: "Page not found" };
  const title = dishTitle(dish.name);
  const price = dishPriceLabel(dish);
  const cal = dish.nutrition?.calories;
  // Meta description must land in 130–150 chars: pick the longest tail that fits.
  const core =
    price && cal
      ? `${dish.name} costs ${price} and has ${cal} calories`
      : price
        ? `${dish.name} costs ${price}`
        : `${dish.name} — price varies by location`;
  const longTail =
    ". See the full price, nutrition facts, allergens and serving size for this TGI Fridays dish.";
  const shortTail = ". See full price, nutrition, allergens and serving size.";
  let description = core + longTail;
  if (description.length > 150) description = core + shortTail;
  if (description.length > 150) description = `${description.slice(0, 147).trimEnd()}...`;
  if (description.length < 130) {
    description =
      core +
      ". See full price, allergens and serving details — nutrition not published. Prices last checked November 2026.";
  }
  if (description.length > 150) description = `${description.slice(0, 147).trimEnd()}...`;
  description = fitDescription(description);
  return {
    title,
    description,
    alternates: { canonical: `${SITE.baseUrl}/${category}/${slug}` },
  };
}

function dishFaqs(dish: Dish, section: Dish[]): { q: string; a: string }[] {
  const faqs: { q: string; a: string }[] = [];
  const price = dishPriceLabel(dish);
  faqs.push({
    q: `How much is ${dish.name} at TGI Fridays?`,
    a: price
      ? `${dish.name} costs ${price}${dish.prices.length > 1 ? " depending on size" : ""}. Prices were last checked in ${SITE.priceChecked} and vary by location — delivery apps usually charge more.`
      : `There is no fixed price on file for ${dish.name} — it varies by location. Check the in-restaurant menu or ask your server.`,
  });
  faqs.push({
    q: `How many calories are in ${dish.name}?`,
    a: dish.nutrition
      ? `${dish.name} has ${dish.nutrition.calories} calories${dish.nutrition.note ? ` (${dish.nutrition.note})` : ""}, with ${dish.nutrition.proteinG} g protein, ${dish.nutrition.carbsG} g carbs and ${dish.nutrition.fatG} g fat.`
      : `No published nutrition information is available for ${dish.name} in the official guide, so we do not show a calorie figure rather than guessing one.`,
  });
  faqs.push({
    q: `Does ${dish.name} contain any common allergens?`,
    a:
      dish.allergens.length > 0
        ? dish.allergenSource === "official"
          ? `Yes — the official allergen guide lists: ${dish.allergens.join(", ")}. Kitchens share fryers and prep surfaces, so cross-contact is possible; tell your server about any allergy.`
          : `Our estimate (not a guarantee) is that it may contain: ${dish.allergens.join(", ")}. Please confirm with the restaurant before ordering with an allergy.`
        : `No allergens are listed for ${dish.name}. That does not mean it is allergen-free — shared fryers and prep areas mean cross-contact is possible, so ask your server.`,
  });
  if (dish.serving) {
    faqs.push({
      q: `Is ${dish.name} enough for one person?`,
      a: `${dish.name} is ${dish.serving.toLowerCase()}.`,
    });
  }
  const stats = valueStats(dish);
  if (stats) {
    faqs.push({
      q: `Is ${dish.name} good value?`,
      a: `At ${stats.kcalPerDollar.toFixed(0)} calories per dollar and ${stats.proteinPerDollar.toFixed(1)} g of protein per dollar, it sits in the middle of its section. Compare it with the lighter option below before you decide.`,
    });
  }
  faqs.push({
    q: `Can I order ${dish.name} online?`,
    a: `Yes, at most locations — order through the official TGI Fridays site or app, or a delivery app. Prices and availability vary by location; see our ordering guide for the steps.`,
  });
  return faqs.slice(0, 6);
}

export default async function DishPage({
  params,
}: {
  params: Promise<{ slug: string; dish: string }>;
}) {
  const { slug: category, dish: slug } = await params;
  const dish = getDish(category, slug);
  if (!dish) notFound();
  const cat = getCategory(category);
  const section = dishesByCategory(category);
  const content = CATEGORY_CONTENT[category];
  const price = dishPriceLabel(dish);
  const stats = valueStats(dish);
  const priced = section.map(dishMinPrice).filter((p): p is number => p !== null);
  const sectionMedian = median(priced);
  const pricedCount = priced.length;
  const nutritionCount = section.filter((d) => d.nutrition).length;

  // Alternative: a cheaper / lighter dish from the same section.
  const alternative = section
    .filter((d) => d.slug !== dish.slug && d.nutrition && dish.nutrition && d.nutrition.calories < dish.nutrition.calories)
    .sort((a, b) => (a.nutrition?.calories ?? 0) - (b.nutrition?.calories ?? 0))[0];

  // Paired With: two dishes with data from other categories (deterministic).
  const paired = DISHES.filter(
    (d) => d.category !== category && d.prices.length > 0 && !d.todo,
  ).filter((_, i) => i % 7 === (DISHES.indexOf(dish) % 7)).slice(0, 2);

  const relatedGuides = (content?.relatedGuides ?? []).slice(0, 3);
  const hasData = dish.prices.length > 0 || dish.nutrition !== undefined;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: "Menu", item: `${SITE.baseUrl}/#menu` },
          { name: cat?.name ?? category, item: `${SITE.baseUrl}/${category}` },
          { name: dish.name, item: `${SITE.baseUrl}/${category}/${slug}` },
        ])}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Menu", href: "/#menu" },
          { label: cat?.name ?? category, href: `/${category}` },
          { label: dish.name },
        ]}
      />

      <div className="mt-6 overflow-hidden rounded-xl border border-border">
        <DishImage slug={dish.slug} name={dish.name} variant="page" priority />
      </div>

      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">
        {dish.name} {dish.nutrition ? "Price & Nutrition" : "Price & Details"}
      </h1>

      <p className="mt-3 text-3xl font-extrabold text-brand">
        {price ?? "Price varies by location"}
        {dish.todo && price ? (
          <span className="ml-2 align-middle text-sm font-semibold text-muted">· to verify</span>
        ) : null}
      </p>
      {!price && (
        <p className="mt-2 text-sm text-muted">
          No reliable current price is on file for this dish — pricing varies by location, so check the in-restaurant
          menu.
        </p>
      )}
      {dish.priceNote && price && <p className="mt-1 text-sm text-muted">{dish.priceNote}</p>}
      {dish.priceRangeNote && <p className="mt-1 text-sm text-muted">{dish.priceRangeNote}</p>}

      {dish.todo && (
        <div className="mt-4 rounded-lg border border-brand/30 bg-brand-soft px-4 py-3 text-sm leading-relaxed text-body">
          <strong className="text-brand">Data pending:</strong> {dish.todo} We show what is verified and leave the
          rest blank rather than guessing.
        </div>
      )}

      <p className="mt-5 text-base leading-relaxed text-body">{dish.description}</p>

      {dish.prices.length > 1 && (
        <section className="mt-8">
          <h2 className="text-xl font-bold text-ink">Sizes &amp; Prices</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="bg-surface">
                  <th className="px-3 py-2 text-sm font-bold text-ink">Size</th>
                  <th className="px-3 py-2 text-right text-sm font-bold text-ink">Price</th>
                </tr>
              </thead>
              <tbody>
                {dish.prices.map((s, i) => (
                  <tr key={s.label} className={i % 2 === 1 ? "bg-surface/60" : "bg-white"}>
                    <td className="px-3 py-2 text-body">{s.label}</td>
                    <td className="px-3 py-2 text-right font-bold text-brand">
                      {s.price !== null ? formatPrice(s.price) : "Varies"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {hasData && (
        <section className="mt-8">
          <h2 className="text-xl font-bold text-ink">On The Plate</h2>
          <p className="mt-2 text-base leading-relaxed text-body">
            {dish.description}
            {dish.serving ? ` ${dish.serving}.` : ""}
          </p>
        </section>
      )}

      <div className="mt-8 space-y-8">
        {dish.nutrition ? (
          <NutritionGrid nutrition={dish.nutrition} />
        ) : (
          <section aria-label="Nutrition facts">
            <h2 className="text-xl font-bold text-ink">Nutrition Facts</h2>
            <p className="mt-2 text-base text-body">
              No published nutrition information for this item in the official guide — so none is shown here.
            </p>
          </section>
        )}

        <AllergenChips allergens={dish.allergens} source={dish.allergenSource} />

        {stats && (
          <ValueStats
            stats={stats}
            priceRank={priceRank(dish, section)}
            priceRankOf={pricedCount}
            calorieRank={calorieRank(dish, section)}
            calorieRankOf={nutritionCount}
            sectionMedian={sectionMedian}
          />
        )}

        {dish.serving && (
          <section aria-label="Portion">
            <h2 className="text-xl font-bold text-ink">How Far The Portion Goes</h2>
            <p className="mt-2 text-base leading-relaxed text-body">{dish.serving}.</p>
          </section>
        )}

        {alternative && (
          <section aria-label="Alternative">
            <h2 className="text-xl font-bold text-ink">If This One Isn&rsquo;t Right</h2>
            <p className="mt-2 text-base leading-relaxed text-body">
              <Link href={`/${alternative.category}/${alternative.slug}`} className="font-semibold text-brand hover:underline">
                {alternative.name}
              </Link>{" "}
              is the closest lighter option in {cat?.name ?? "this section"} —{" "}
              {alternative.nutrition?.calories} calories,{" "}
              {dish.nutrition ? `${dish.nutrition.calories - (alternative.nutrition?.calories ?? 0)} fewer` : ""}.
            </p>
          </section>
        )}

        {paired.length > 0 && (
          <section aria-label="Paired with">
            <h2 className="text-xl font-bold text-ink">Paired With</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {paired.map((d) => (
                <DishCard key={d.slug} dish={d} />
              ))}
            </div>
          </section>
        )}

        <div>
          <Faq items={dishFaqs(dish, section)} headingLevel={3} />
        </div>

        <div className="rounded-xl bg-night px-5 py-5 text-white">
          <h2 className="text-lg font-bold">Calculate This Meal&rsquo;s Nutrition</h2>
          <p className="mt-1 text-sm text-white/80">
            Add {dish.name} to the meal builder and see the full meal&rsquo;s calories, protein, carbs, fat and sodium.
          </p>
          <Link
            href={`/tgi-fridays-nutrition-calculator?add=${dish.category}/${dish.slug}`}
            className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Open the calculator →
          </Link>
        </div>

        {relatedGuides.length > 0 && (
          <section aria-label="Read more">
            <h2 className="text-xl font-bold text-ink">Read More</h2>
            <ul className="mt-3 space-y-2">
              {relatedGuides.map((g) => (
                <li key={g}>
                  <Link href={`/${g}`} className="font-semibold text-brand hover:underline">
                    {g.replace(/-/g, " ")} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <PriceNote />
      </div>
    </div>
  );
}
