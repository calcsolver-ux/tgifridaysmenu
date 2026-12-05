import Image from "next/image";
import { Flame } from "./FlameLogo";

/**
 * Dish photo. Real photos do not exist yet (see public/images/MISSING.md),
 * so every dish renders the styled placeholder: surface background, flame
 * glyph and dish name — never a broken image, never a competitor photo.
 * When a real photo is added to /public/images/dishes/<slug>.webp, add the
 * slug to AVAILABLE_PHOTOS and this component switches to next/image.
 */
export const AVAILABLE_PHOTOS: ReadonlySet<string> = new Set<string>([
  "12oz-new-york-strip",
  "4-cheese-mac-cheese-party-tray",
  "6oz-center-cut-sirloin",
  "8oz-sirloin",
  "all-star-platter",
  "bacon-cheeseburger",
  "bacon-ranch-chicken-sandwich",
  "bacon-ranch-chicken-sandwich-meal",
  "basket-of-breadsticks",
  "blackened-chicken-alfredo",
  "boneless-wing-basket",
  "boneless-wings",
  "boneless-wings-platter",
  "bones-bundle",
  "bruschetta-chicken-pasta",
  "caesar-side-salad",
  "cajun-shrimp-chicken-pasta",
  "captain-s-platter",
  "cheeseburger",
  "cheeseburger-meal",
  "chicken-bacon-ranch-salad",
  "chicken-caesar-salad",
  "chicken-finger-bites",
  "cinnamon-sugar-pretzel-bites",
  "classic-fridaystm-combo",
  "crispy-chicken-fingers",
  "crispy-green-bean-fries",
  "dasani-bottled-water",
  "dessert-platter",
  "dragon-glazed-salmon",
  "fish-chips",
  "fountain-drink",
  "french-onion-soup",
  "freshly-brewed-gold-peak-sweet-black-iced-tea",
  "freshly-brewed-gold-peak-unsweet-black-iced-tea",
  "freshly-brewed-sweet-iced-tea-1-2-gallon-jug",
  "freshly-brewed-unsweet-iced-tea-1-2-gallon-jug",
  "fridays-crispy-chicken-sandwich",
  "fridays-feast-pick-2",
  "fridays-feast-pick-3",
  "fridaystm-bbq-ribs-party-tray",
  "fridaystm-big-ribs",
  "fridaystm-cajun-shrimp-chicken-pasta-party-tray",
  "fridaystm-classic-app-platter",
  "fridaystm-crispy-chicken-fingers-party-tray",
  "fridaystm-fried-shrimp-party-tray",
  "fridaystm-garlic-bread-sticks-party-tray",
  "fridaystm-hickory-seasoned-grilled-chicken-party-tray",
  "fridaystm-house-salad-with-chicken-party-tray",
  "fridaystm-million-dollar-cobb-party-tray",
  "fridaystm-pan-seared-pot-stickers-party-tray",
  "fridaystm-signature-whiskey-glaze-burger",
  "fridaystm-signature-whiskey-glaze-sampler",
  "fridaystm-signature-whiskey-glazed-chicken-sandwich",
  "fridaystm-whiskey-glaze-sesame-chicken-strips-platter",
  "fried-shrimp",
  "fries-party-tray",
  "garlic-broccoli-party-tray",
  "garlic-butter-broccoli-cheese",
  "goal-line-platter",
  "gooey-butter-cake",
  "grilled-chicken-ribs-bundle",
  "grilled-salmon",
  "house-side-salad",
  "jasmine-rice-party-tray",
  "kid-s-cheddar-mac-cheese",
  "kid-s-cheese-sliders",
  "kid-s-crispy-chicken-fingers",
  "kid-s-cup-of-dirt",
  "kid-s-fried-shrimp",
  "kid-s-pasta",
  "korean-rib-bites",
  "loaded-potato-skins-platter",
  "loaded-mash-potatoes-party-tray",
  "loud-loaded-nachos-platter",
  "mashed-potatoes-party-tray",
  "mega-onion-rings",
  "million-dollar-cobb",
  "mozzarella-sticks",
  "mozzarella-sticks-platter",
  "pan-seared-pot-stickers",
  "philly-cheesesteak-sandwich",
  "plain-broccoli",
  "pretzel-bites",
  "red-bull-passion-slush",
  "salmon-filet",
  "side-of-sauce",
  "signature-slushes",
  "sizzling-chicken-cheese",
  "sizzling-chicken-shrimp",
  "slaw-party-tray",
  "slider-bites",
  "spinach-artichoke-dip",
  "strawberry-lemonade-12-gallon-jug",
  "texas-bbq-bacon-cheeseburger",
  "thai-mango-salad",
  "the-bones-platter",
  "the-classic",
  "the-frrib-sandwich",
  "traditional-wings",
  "traditional-wings-platter",
  "truffle-mushroom-burger",
  "whiskey-glaze-bbq-ribs-platter",
  "whiskey-glazed-chicken",
  "white-cheddar-broccoli-soup",
  "wing-bites",
  "wings-combo-platter",
]);

export function dishPhotoExists(slug: string): boolean {
  return AVAILABLE_PHOTOS.has(slug);
}

/** Category intro photos: /images/categories/<slug>.webp (1200x800). */
export const AVAILABLE_CATEGORY_PHOTOS: ReadonlySet<string> = new Set<string>([
  "apps",
  "burgers-sandwiches",
  "desserts",
  "drinks",
  "fridays-united",
  "hot-off-the-grill",
  "kids-meals",
  "mains",
  "meal-deals",
  "platters-trays",
  "salad-bowls",
  "sides",
]);

/** Blog post heroes: /images/blog/<slug>.webp (1600x900). */
export const AVAILABLE_BLOG_PHOTOS: ReadonlySet<string> = new Set<string>([
  "does-tgi-fridays-have-a-kids-menu",
  "lowest-calorie-meals-at-tgi-fridays",
  "tgi-fridays-boneless-wings",
  "tgi-fridays-catering-menu",
  "tgi-fridays-family-meals",
  "tgi-fridays-happy-hour-times-deals",
  "tgi-fridays-loaded-potato-skins",
  "tgi-fridays-mozzarella-sticks",
  "tgi-fridays-vegetarian-menu",
  "tgi-fridays-whiskey-glazed-ribs",
  "what-does-tgi-fridays-mean",
  "what-happened-to-tgi-fridays",
  "who-owns-tgi-fridays",
]);

export function CategoryImage({
  slug,
  name,
  fallbackSlug,
}: {
  slug: string;
  name: string;
  fallbackSlug: string;
}) {
  if (AVAILABLE_CATEGORY_PHOTOS.has(slug)) {
    return (
      <Image
        src={`/images/categories/${slug}.webp`}
        alt={name}
        width={1200}
        height={800}
        sizes="(max-width: 1024px) 100vw, 400px"
        className="aspect-[3/2] w-full object-cover"
      />
    );
  }
  return <DishImage slug={fallbackSlug} name={name} variant="card" />;
}

export function BlogImage({ slug, name }: { slug: string; name: string }) {
  if (!AVAILABLE_BLOG_PHOTOS.has(slug)) return null;
  return (
    <Image
      src={`/images/blog/${slug}.webp`}
      alt={name}
      width={1600}
      height={900}
      sizes="(max-width: 768px) 100vw, 768px"
      className="aspect-[16/9] w-full rounded-xl object-cover"
    />
  );
}

interface DishImageProps {
  slug: string;
  name: string;
  /** "card" = 16:10 homepage card, "page" = 3:2 dish page, "thumb" = small thumbnail. */
  variant?: "card" | "page" | "thumb";
  priority?: boolean;
  className?: string;
}

const ASPECT = {
  card: "aspect-[16/10]",
  page: "aspect-[3/2]",
  thumb: "aspect-[3/2]",
} as const;

export default function DishImage({ slug, name, variant = "card", priority = false, className = "" }: DishImageProps) {
  if (dishPhotoExists(slug)) {
    return (
      <Image
        src={`/images/dishes/${slug}.webp`}
        alt={name}
        width={1056}
        height={704}
        priority={priority}
        sizes={
          variant === "page"
            ? "768px"
            : variant === "thumb"
              ? "160px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        }
        className={`${ASPECT[variant]} w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${name} — photo coming soon`}
      className={`${ASPECT[variant]} flex w-full flex-col items-center justify-center gap-2 bg-surface px-4 text-center ${className}`}
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Flame className="h-7 w-7" />
      </span>
      <span className="text-sm font-semibold text-muted">{name}</span>
      <span className="text-xs text-muted/70">Photo coming soon</span>
    </div>
  );
}
