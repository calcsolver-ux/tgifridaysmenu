"use client";

import { useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, DISHES, WING_SAUCES, getDish } from "@/data/menu";
import type { Allergen, Dish } from "@/data/types";
import { formatPrice } from "@/lib/format";
import AllergenChips from "@/components/AllergenChips";
import Faq from "@/components/Faq";

const DRESSINGS = [
  { slug: "ranch", name: "Ranch", calories: 130, sodiumMg: 300 },
  { slug: "blue-cheese", name: "Blue Cheese", calories: 200, sodiumMg: 310 },
] as const;

type DressingSlug = (typeof DRESSINGS)[number]["slug"] | null;

interface Line {
  id: string;
  dish: Dish;
  qty: number;
  /** Wings only: piece count. */
  pieces?: number;
  /** Wings only: sauce slug. */
  sauceSlug?: string;
  dressing: DressingSlug;
}

function isWings(dish: Dish): boolean {
  return dish.slug === "boneless-wings" || dish.slug === "traditional-wings";
}

function lineCalories(line: Line): number {
  const base = line.dish.nutrition?.calories ?? 0;
  if (isWings(line.dish)) {
    const pieces = line.pieces ?? 8;
    const sauce = WING_SAUCES.find((s) => s.slug === line.sauceSlug);
    const dressing = DRESSINGS.find((d) => d.slug === line.dressing);
    return ((base + (sauce?.caloriesPer8pc ?? 0)) * pieces) / 8 + (dressing?.calories ?? 0);
  }
  return base * line.qty;
}

function lineSodium(line: Line): number | null {
  const base = line.dish.nutrition?.sodiumMg;
  if (base == null && !isWings(line.dish)) return null;
  if (isWings(line.dish)) {
    const pieces = line.pieces ?? 8;
    const sauce = WING_SAUCES.find((s) => s.slug === line.sauceSlug);
    const dressing = DRESSINGS.find((d) => d.slug === line.dressing);
    const sauceSodium = sauce?.slug === "buffalo" ? 1840 : 0;
    return (((base ?? 0) + sauceSodium) * pieces) / 8 + (dressing?.sodiumMg ?? 0);
  }
  return (base ?? 0) * line.qty;
}

const LOWEST_PLATES = [
  { dish: "White Cheddar Broccoli Soup", cal: 280 },
  { dish: "House Salad w/o dressing + breadstick", cal: 300 },
  { dish: "Thai Mango Salad", cal: 540 },
  { dish: "Caesar Salad", cal: 540 },
  { dish: "Aloha Chicken Bowl", cal: 630 },
  { dish: "French Onion Soup", cal: 660 },
];

const MOST_PROTEIN = [
  { dish: "12oz NY Strip, garlic-butter", per100: "8.0 g" },
  { dish: "Whiskey-Glaze strip", per100: "6.9 g" },
  { dish: "8oz Sirloin, garlic-butter", per100: "6.5 g" },
  { dish: "Sizzling Chicken & Shrimp", per100: "6.4 g" },
  { dish: "Dragon-Glazed Salmon", per100: "6.3 g" },
  { dish: "8oz Sirloin, whiskey-glaze", per100: "6.1 g" },
];

const CALC_FAQ = [
  {
    q: "Where do the numbers come from?",
    a: "From the official TGI Fridays Nutrition & Allergen Guide dated 17 February 2026. Items marked with a dash in the guide count as zero here and are flagged as having no published data.",
  },
  {
    q: "Why do wings need a sauce line?",
    a: "Wings are listed by size and sauce separately in the guide. Add the wings line for your piece count, then the matching sauce line for the same count — the totals only make sense together.",
  },
  {
    q: "Are these totals exact?",
    a: "No. Totals are estimates from published data, not exact values. Portions and recipes vary by location, and dressings and sauces are counted only when you add them.",
  },
  {
    q: "What do the % Daily Values use?",
    a: "The FDA 2,000-calorie daily reference. Use the toggle to compare your meal against 1,600, 2,000 or 2,500 calories a day.",
  },
  {
    q: "Can I use this for allergy decisions?",
    a: "No. The allergen flags are a starting point only — shared fryers and prep areas mean cross-contact is possible. Always raise allergies with your server.",
  },
];

function CalculatorInner() {
  const searchParams = useSearchParams();
  // Deep link: ?add=<category>/<slug> pre-adds a dish (initial state, no effect).
  const [lines, setLines] = useState<Line[]>(() => {
    const add = searchParams.get("add");
    if (!add) return [];
    const [cat, slug] = add.split("/");
    const dish = cat && slug ? getDish(cat, slug) : undefined;
    return dish
      ? [{ id: `${dish.slug}-deeplink`, dish, qty: 1, pieces: 8, sauceSlug: "buffalo", dressing: null }]
      : [];
  });
  const [tab, setTab] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [target, setTarget] = useState<number>(2000);
  const [pendingSauce, setPendingSauce] = useState<Record<string, string>>({});
  const [pendingPieces, setPendingPieces] = useState<Record<string, number>>({});

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISHES.filter((d) => {
      if (tab !== "all" && d.category !== tab) return false;
      if (q && !d.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [tab, query]);

  function addDish(dish: Dish) {
    setLines((prev) => [
      ...prev,
      {
        id: `${dish.slug}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        dish,
        qty: 1,
        pieces: isWings(dish) ? (pendingPieces[dish.slug] ?? 8) : undefined,
        sauceSlug: isWings(dish) ? (pendingSauce[dish.slug] ?? "buffalo") : undefined,
        dressing: null,
      },
    ]);
  }

  function removeLine(id: string) {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }

  function changeQty(id: string, delta: number) {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, qty: Math.max(1, l.qty + delta) } : l)),
    );
  }

  const totals = useMemo(() => {
    let cal = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    let sodium = 0;
    let sodiumKnown = true;
    const allergens = new Set<string>();
    for (const l of lines) {
      cal += lineCalories(l);
      const n = l.dish.nutrition;
      if (n) {
        const mult = isWings(l.dish) ? (l.pieces ?? 8) / 8 : l.qty;
        protein += n.proteinG * mult;
        carbs += n.carbsG * mult;
        fat += n.fatG * mult;
      }
      const s = lineSodium(l);
      if (s === null) sodiumKnown = false;
      else sodium += s;
      l.dish.allergens.forEach((a) => allergens.add(a));
    }
    return { cal: Math.round(cal), protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat), sodium: Math.round(sodium), sodiumKnown, allergens: [...allergens] };
  }, [lines]);

  const pct = Math.min(100, Math.round((totals.cal / target) * 100));

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Builder */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="dish-search" className="sr-only">
              Search dishes
            </label>
            <input
              id="dish-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes by name…"
              className="min-h-11 flex-1 rounded-lg border border-border bg-white px-3 py-2 text-base text-ink placeholder:text-placeholder focus:border-brand focus:outline-none"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Menu sections">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "all"}
              onClick={() => setTab("all")}
              className={`rounded-full px-3 py-2 text-sm font-semibold ${tab === "all" ? "bg-brand text-white" : "bg-white text-ink border border-border"}`}
            >
              All
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                role="tab"
                aria-selected={tab === c.slug}
                onClick={() => setTab(c.slug)}
                className={`rounded-full px-3 py-2 text-sm font-semibold ${tab === c.slug ? "bg-brand text-white" : "bg-white text-ink border border-border"}`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <ul className="mt-4 space-y-2">
            {visible.map((d) => {
              const wings = isWings(d);
              return (
                <li key={`${d.category}/${d.slug}`} className="rounded-lg border border-border bg-white px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">
                        <Link href={`/${d.category}/${d.slug}`} className="hover:text-brand">
                          {d.name}
                        </Link>
                      </p>
                      <p className="text-sm text-muted">
                        {d.nutrition ? `${d.nutrition.calories} cal` : "No published data"}
                        {d.prices.length > 0 && d.prices[0].price !== null
                          ? ` · ${formatPrice(d.prices[0].price as number)}`
                          : ""}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Link
                        href={`/${d.category}/${d.slug}`}
                        className="inline-flex min-h-11 items-center rounded-lg bg-night px-4 py-2 text-sm font-bold text-white hover:bg-brand"
                      >
                        Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => addDish(d)}
                        className="inline-flex min-h-11 items-center rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-dark"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  {wings && (
                    <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-border pt-3">
                      <label className="text-sm font-semibold text-ink">
                        Pieces{" "}
                        <select
                          value={pendingPieces[d.slug] ?? 8}
                          onChange={(e) => setPendingPieces((p) => ({ ...p, [d.slug]: Number(e.target.value) }))}
                          className="ml-1 rounded border border-border bg-white px-2 py-1"
                        >
                          {[8, 12, 16].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="text-sm font-semibold text-ink">
                        Sauce{" "}
                        <select
                          value={pendingSauce[d.slug] ?? "buffalo"}
                          onChange={(e) => setPendingSauce((p) => ({ ...p, [d.slug]: e.target.value }))}
                          className="ml-1 rounded border border-border bg-white px-2 py-1"
                        >
                          {WING_SAUCES.map((s) => (
                            <option key={s.slug} value={s.slug}>
                              {s.name} (+{s.caloriesPer8pc} cal / 8pc)
                            </option>
                          ))}
                        </select>
                      </label>
                      <span className="text-xs text-muted">
                        Wings need a matching sauce line for the same piece count.
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
            {visible.length === 0 && (
              <li className="rounded-lg border border-border bg-white px-4 py-6 text-center text-muted">
                No dishes match that search.
              </li>
            )}
          </ul>
        </div>

        {/* Nutrition panel */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-lg font-bold text-ink">Nutrition Facts</h2>
            {lines.length === 0 ? (
              <p className="mt-2 text-sm text-muted">
                Your meal is empty. Add dishes from the list — totals update live.
              </p>
            ) : (
              <>
                <ul className="mt-3 space-y-2">
                  {lines.map((l) => (
                    <li key={l.id} className="flex items-start justify-between gap-2 text-sm">
                      <span className="min-w-0">
                        <span className="font-semibold text-ink">{l.dish.name}</span>
                        {isWings(l.dish) && (
                          <span className="block text-xs text-muted">
                            {l.pieces}pc · {WING_SAUCES.find((s) => s.slug === l.sauceSlug)?.name ?? "No sauce"}
                            {l.dressing ? ` · ${DRESSINGS.find((d) => d.slug === l.dressing)?.name}` : ""}
                          </span>
                        )}
                        {!isWings(l.dish) && l.qty > 1 && (
                          <span className="block text-xs text-muted">× {l.qty}</span>
                        )}
                        {!l.dish.nutrition && (
                          <span className="block text-xs text-muted">No published data — counts as 0</span>
                        )}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="font-bold text-ink">{Math.round(lineCalories(l))} cal</span>
                        {!isWings(l.dish) && (
                          <>
                            <button
                              type="button"
                              aria-label={`Add another serving of ${l.dish.name}`}
                              onClick={() => changeQty(l.id, 1)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-border text-base font-bold hover:bg-surface"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${l.dish.name}`}
                              onClick={() => removeLine(l.id)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-border text-base font-bold hover:bg-surface"
                            >
                              ×
                            </button>
                          </>
                        )}
                        {isWings(l.dish) && (
                          <>
                            <label className="sr-only" htmlFor={`dressing-${l.id}`}>
                              Dressing for {l.dish.name}
                            </label>
                            <select
                              id={`dressing-${l.id}`}
                              value={l.dressing ?? ""}
                              onChange={(e) =>
                                setLines((prev) =>
                                  prev.map((x) =>
                                    x.id === l.id
                                      ? { ...x, dressing: (e.target.value || null) as DressingSlug }
                                      : x,
                                  ),
                                )
                              }
                              className="rounded border border-border bg-white px-1 py-1 text-xs"
                            >
                              <option value="">No dressing</option>
                              {DRESSINGS.map((d) => (
                                <option key={d.slug} value={d.slug}>
                                  {d.name} +{d.calories} cal
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              aria-label={`Remove ${l.dish.name}`}
                              onClick={() => removeLine(l.id)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-border text-base font-bold hover:bg-surface"
                            >
                              ×
                            </button>
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 space-y-1 border-t border-border pt-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="font-bold text-ink">Calories</dt>
                    <dd className="font-extrabold text-ink">{totals.cal}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Protein</dt>
                    <dd className="font-semibold text-ink">{totals.protein} g</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Carbs</dt>
                    <dd className="font-semibold text-ink">{totals.carbs} g</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Fat</dt>
                    <dd className="font-semibold text-ink">{totals.fat} g</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">Sodium</dt>
                    <dd className="font-semibold text-ink">
                      {totals.sodiumKnown ? `${totals.sodium.toLocaleString()} mg` : "Partial data — some items have no published sodium"}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-ink">Daily target</span>
                    <span className="flex gap-1">
                      {[1600, 2000, 2500].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTarget(t)}
                          aria-pressed={target === t}
                          className={`rounded-full px-2 py-1 text-xs font-bold ${target === t ? "bg-brand text-white" : "border border-border bg-white text-ink"}`}
                        >
                          {t.toLocaleString()}
                        </button>
                      ))}
                    </span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-surface" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Meal calories as a percentage of daily target">
                    <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {totals.cal} of {target.toLocaleString()} calories ({pct}%)
                  </p>
                </div>
                {totals.allergens.length > 0 && (
                  <div className="mt-4 border-t border-border pt-3">
                    <AllergenChips allergens={totals.allergens as Allergen[]} source="mixed" />
                    <p className="mt-2 text-xs text-muted">
                      Flags are a starting point only — raise allergies with your server.
                    </p>
                  </div>
                )}
                <p className="mt-4 text-xs text-muted">
                  Totals are estimates from published data, not exact values.
                </p>
                <button
                  type="button"
                  onClick={() => setLines([])}
                  className="mt-3 inline-flex min-h-11 items-center rounded-lg border border-border bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-surface"
                >
                  Clear meal
                </button>
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Content sections below the tool */}
      <div className="mt-12 max-w-3xl space-y-10">
        <section>
          <h2 className="text-2xl font-extrabold text-ink">How to use the meal builder</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-relaxed text-body">
            <li>Pick a section tab or search for a dish by name.</li>
            <li>Tap Add to put it in your meal — use + to add a second serving.</li>
            <li>For wings, choose the piece count and a sauce for the same count.</li>
            <li>Watch the Nutrition Facts panel update live as you build.</li>
            <li>Switch the daily target (1,600 / 2,000 / 2,500) to see your meal as a share of the day.</li>
          </ol>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold text-ink">Where the numbers come from</h2>
          <p className="mt-3 text-base leading-relaxed text-body">
            Every figure comes from the official TGI Fridays Nutrition &amp; Allergen Guide dated 17 February 2026.
            Items the guide lists with a dash count as zero here and are flagged as having no published data.
            Alcoholic drinks are not included in the builder.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold text-ink">Lowest calorie plates</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="bg-surface">
                  <th className="px-3 py-2 text-sm font-bold text-ink">Plate</th>
                  <th className="px-3 py-2 text-right text-sm font-bold text-ink">Calories</th>
                </tr>
              </thead>
              <tbody>
                {LOWEST_PLATES.map((r, i) => (
                  <tr key={r.dish} className={i % 2 === 1 ? "bg-surface/60" : "bg-white"}>
                    <td className="px-3 py-2 text-body">{r.dish}</td>
                    <td className="px-3 py-2 text-right font-bold text-ink">{r.cal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold text-ink">Most protein for the calories</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="bg-surface">
                  <th className="px-3 py-2 text-sm font-bold text-ink">Dish</th>
                  <th className="px-3 py-2 text-right text-sm font-bold text-ink">Protein / 100 cal</th>
                </tr>
              </thead>
              <tbody>
                {MOST_PROTEIN.map((r, i) => (
                  <tr key={r.dish} className={i % 2 === 1 ? "bg-surface/60" : "bg-white"}>
                    <td className="px-3 py-2 text-body">{r.dish}</td>
                    <td className="px-3 py-2 text-right font-bold text-ink">{r.per100}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold text-ink">Easy ways to trim a meal</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-relaxed text-body">
            <li>Choose garlic-butter over whiskey-glaze — the glaze adds sugar and calories.</li>
            <li>Swap fries for broccoli as a side.</li>
            <li>Ask for dressing and sauce on the side instead of on the dish.</li>
            <li>Share starters across the table instead of ordering one each.</li>
            <li>Pick a zero-calorie drink over a slush or sweetened tea.</li>
          </ul>
        </section>
        <Faq items={CALC_FAQ} />
      </div>
    </div>
  );
}

export default function Calculator() {
  return (
    <Suspense fallback={<p className="py-10 text-center text-muted">Loading the meal builder…</p>}>
      <CalculatorInner />
    </Suspense>
  );
}
