import type { Dish } from "@/data/types";

/** Format a USD price, e.g. 8.99 -> "$8.99". */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

/** Primary display price for a dish card: first price, a range, or null. */
export function dishPriceLabel(dish: Dish): string | null {
  const priced = dish.prices.filter((p) => p.price !== null);
  if (priced.length === 0) return null;
  if (priced.length === 1) return formatPrice(priced[0].price as number);
  const values = priced.map((p) => p.price as number);
  return `${formatPrice(Math.min(...values))}–${formatPrice(Math.max(...values))}`;
}

/** Median of a list of numbers (null when empty). */
export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

/** Lowest listed price of a dish (null when no price on file). */
export function dishMinPrice(dish: Dish): number | null {
  const priced = dish.prices
    .map((p) => p.price)
    .filter((p): p is number => p !== null);
  return priced.length ? Math.min(...priced) : null;
}

/** Rank of a dish's min price within its section (1 = most expensive). */
export function priceRank(dish: Dish, section: Dish[]): number | null {
  const price = dishMinPrice(dish);
  if (price === null) return null;
  const priced = section
    .map(dishMinPrice)
    .filter((p): p is number => p !== null)
    .sort((a, b) => b - a);
  return priced.indexOf(price) + 1;
}

/** Rank of a dish's calories within its section (1 = heaviest). */
export function calorieRank(dish: Dish, section: Dish[]): number | null {
  const cal = dish.nutrition?.calories;
  if (cal == null) return null;
  const cals = section
    .map((d) => d.nutrition?.calories)
    .filter((c): c is number => c != null)
    .sort((a, b) => b - a);
  return cals.indexOf(cal) + 1;
}

export interface ValueStats {
  kcalPerDollar: number;
  costPer100Cal: number;
  proteinPerDollar: number;
  kcalPerGramProtein: number;
}

/** Value-per-dollar stats, computed from data — only when price + calories exist. */
export function valueStats(dish: Dish): ValueStats | null {
  const price = dishMinPrice(dish);
  const nut = dish.nutrition;
  if (price === null || !nut || nut.calories <= 0) return null;
  return {
    kcalPerDollar: nut.calories / price,
    costPer100Cal: (price / nut.calories) * 100,
    proteinPerDollar: nut.proteinG / price,
    kcalPerGramProtein: nut.proteinG > 0 ? nut.calories / nut.proteinG : 0,
  };
}

/** Human-readable dish name from a slug (fallback when data is missing). */
export function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}
