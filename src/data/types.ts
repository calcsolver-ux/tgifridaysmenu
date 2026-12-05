// Shared data types for the menu-guide site.
// Rules (spec 07 §2): null price = unknown, never 0. Missing nutrition = absent
// field, never zeroes (except a genuinely 0-calorie item, with a source note).

export type AllergenSource = "official" | "estimated" | "none";

export type Allergen =
  | "Egg"
  | "Milk"
  | "Wheat"
  | "Soy"
  | "Peanut"
  | "Tree Nuts"
  | "Fish"
  | "Shellfish"
  | "Sesame"
  | "Alcohol"
  | "Gluten/Wheat"
  | "Dairy";

export interface Nutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  /** TO-VERIFY for most dishes — omit until captured. */
  sodiumMg?: number;
  /** e.g. "with breadstick", "8pc plain", "small tray", "butter option". */
  note?: string;
}

export interface DishSize {
  label: string;
  /** null = price unknown for this size. */
  price: number | null;
  nutrition?: Nutrition;
}

export interface Dish {
  slug: string;
  name: string;
  /** Category slug, e.g. "apps". */
  category: string;
  /** Original wording, 40-60 words. Never copied from the competitor. */
  description: string;
  /** Empty array = "Price varies by location" (unless priceNote says otherwise). */
  prices: DishSize[];
  /** Short note shown instead of / beside the price, e.g. "$14.99-$20", "varies by location". */
  priceNote?: string;
  /** Absent = no published nutrition data. */
  nutrition?: Nutrition;
  allergens: Allergen[];
  allergenSource: AllergenSource;
  /** e.g. "Feeds 1", "Starter for 2-3 to share", "Group of 4-6". */
  serving?: string;
  /** Local image path, e.g. /images/dishes/mozzarella-sticks.webp (placeholder until real photo exists). */
  image: string;
  /** Gap marker, e.g. "price unverified", "data pending re-crawl". */
  todo?: string;
  /** Shown when the dish-page price differs from a guide-post price (location variance). */
  priceRangeNote?: string;
}

export interface CategoryMeta {
  slug: string;
  name: string;
  /** H1 title for the category page. */
  title: string;
}

export interface CategorySection {
  heading: string;
  body: string;
}

export interface CategoryContent {
  slug: string;
  /** Original intro, ~80-120 words. */
  intro: string;
  /** Exactly 4 H2 sections. */
  sections: CategorySection[];
  /** Exactly 5 FAQs. */
  faqs: { q: string; a: string }[];
  tip: { heading: string; body: string };
  /** Optional: which guide/blog posts relate to this category (slugs). */
  relatedGuides?: string[];
}

export interface PostSection {
  heading?: string;
  body?: string;
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
}

export interface Post {
  slug: string;
  title: string;
  datePublished: string; // YYYY-MM-DD
  dateModified: string; // YYYY-MM-DD
  excerpt: string;
  sections: PostSection[];
  faqs: { q: string; a: string }[];
  /** Dish slugs (category/dish) or category slugs this post discusses. */
  relatedLinks?: { label: string; href: string }[];
}

export interface LegalPage {
  slug: string;
  title: string;
  intro?: string;
  sections: { heading: string; body?: string; list?: string[]; table?: { headers: string[]; rows: string[][] } }[];
}
