import type { Dish, Nutrition } from "@/data/types";

/** 4-stat nutrition grid: Calories / Total fat / Sodium / Total carbs + protein. */
export default function NutritionGrid({ nutrition }: { nutrition: Nutrition }) {
  const stats = [
    { label: "Calories", value: `${nutrition.calories}`, unit: "kcal" },
    { label: "Total fat", value: `${nutrition.fatG}`, unit: "g" },
    {
      label: "Sodium",
      value: nutrition.sodiumMg != null ? `${nutrition.sodiumMg.toLocaleString()}` : "Not yet verified",
      unit: nutrition.sodiumMg != null ? "mg" : "",
    },
    { label: "Total carbs", value: `${nutrition.carbsG}`, unit: "g" },
  ];
  return (
    <section aria-label="Nutrition facts">
      <h2 className="text-xl font-bold text-ink">Nutrition Facts</h2>
      {nutrition.note && <p className="mt-1 text-sm text-muted">{nutrition.note}</p>}
      <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-white px-3 py-3 text-center">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{s.label}</dt>
            <dd className="mt-1 text-xl font-extrabold text-ink">
              {s.value}
              {s.unit && <span className="ml-1 text-sm font-semibold text-muted">{s.unit}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-body">
        Protein: <strong className="text-ink">{nutrition.proteinG} g</strong>
        {nutrition.note ? ` · ${nutrition.note}` : ""}
      </p>
      <p className="mt-1 text-xs text-muted">
        Figures are from the official TGI Fridays Nutrition &amp; Allergen Guide (17 February 2026). Values are
        approximate and can vary by location.
      </p>
    </section>
  );
}

/** Value-per-dollar stats — rendered only when price + calories both exist. */
export function ValueStats({
  stats,
  priceRank,
  priceRankOf,
  calorieRank,
  calorieRankOf,
  sectionMedian,
}: {
  stats: { kcalPerDollar: number; costPer100Cal: number; proteinPerDollar: number; kcalPerGramProtein: number };
  priceRank: number | null;
  priceRankOf: number;
  calorieRank: number | null;
  calorieRankOf: number;
  sectionMedian: number | null;
}) {
  return (
    <section aria-label="Value per dollar">
      <h2 className="text-xl font-bold text-ink">What You Get For The Price</h2>
      <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-white px-3 py-3 text-center">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Calories / $</dt>
          <dd className="mt-1 text-xl font-extrabold text-ink">{stats.kcalPerDollar.toFixed(0)}</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-3 text-center">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Cost / 100 cal</dt>
          <dd className="mt-1 text-xl font-extrabold text-ink">${stats.costPer100Cal.toFixed(2)}</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-3 text-center">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Protein / $</dt>
          <dd className="mt-1 text-xl font-extrabold text-ink">{stats.proteinPerDollar.toFixed(1)} g</dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-3 text-center">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Calories / g protein</dt>
          <dd className="mt-1 text-xl font-extrabold text-ink">{stats.kcalPerGramProtein.toFixed(0)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-body">
        {priceRank !== null && (
          <>
            {priceRank}
            {ordinalSuffix(priceRank)} most expensive of {priceRankOf} in this section
            {sectionMedian !== null && <> · section median ${sectionMedian.toFixed(2)}</>}
            {calorieRank !== null && <> · </>}
          </>
        )}
        {calorieRank !== null && (
          <>
            {calorieRank}
            {ordinalSuffix(calorieRank)} heaviest of {calorieRankOf} dishes with published nutrition
          </>
        )}
      </p>
    </section>
  );
}

function ordinalSuffix(n: number): string {
  if (n % 100 >= 11 && n % 100 <= 13) return "th";
  if (n % 10 === 1) return "st";
  if (n % 10 === 2) return "nd";
  if (n % 10 === 3) return "rd";
  return "th";
}

export { type Dish };
