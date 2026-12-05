import Image from "next/image";
import { Flame } from "./FlameLogo";

/**
 * Dish photo. Real photos do not exist yet (see public/images/MISSING.md),
 * so every dish renders the styled placeholder: surface background, flame
 * glyph and dish name — never a broken image, never a competitor photo.
 * When a real photo is added to /public/images/dishes/<slug>.webp, add the
 * slug to AVAILABLE_PHOTOS and this component switches to next/image.
 */
export const AVAILABLE_PHOTOS: ReadonlySet<string> = new Set<string>([]);

export function dishPhotoExists(slug: string): boolean {
  return AVAILABLE_PHOTOS.has(slug);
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
