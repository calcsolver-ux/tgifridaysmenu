import Link from "next/link";
import type { Dish } from "@/data/types";
import { dishPriceLabel } from "@/lib/format";
import { getCategory } from "@/data/menu";
import DishImage from "./DishImage";

/** Homepage grid card: image top, eyebrow, name, description, price, View Details. */
export default function DishCard({ dish }: { dish: Dish }) {
  const price = dishPriceLabel(dish);
  const category = getCategory(dish.category);
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-white">
      <Link href={`/${dish.category}/${dish.slug}`} aria-label={dish.name} className="block">
        <DishImage slug={dish.slug} name={dish.name} variant="card" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand">{category?.name ?? dish.category}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug text-ink">
          <Link href={`/${dish.category}/${dish.slug}`} className="hover:text-brand">
            {dish.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm leading-relaxed text-body">{dish.description}</p>
        <p className="mt-3 text-lg font-extrabold text-brand">
          {price ?? "Price varies by location"}
          {dish.todo && price ? (
            <span className="ml-2 align-middle text-xs font-semibold text-muted">· to verify</span>
          ) : null}
        </p>
        <Link
          href={`/${dish.category}/${dish.slug}`}
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-night px-4 py-2 text-sm font-bold text-white hover:bg-brand"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

/** Category-page horizontal card: thumbnail left, text right. */
export function DishCardHorizontal({ dish }: { dish: Dish }) {
  const price = dishPriceLabel(dish);
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-border bg-white p-4 sm:flex-row">
      <Link
        href={`/${dish.category}/${dish.slug}`}
        aria-label={dish.name}
        className="block w-full shrink-0 sm:w-36"
      >
        <DishImage slug={dish.slug} name={dish.name} variant="thumb" className="rounded-lg" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-lg font-bold leading-snug text-ink">
          <Link href={`/${dish.category}/${dish.slug}`} className="hover:text-brand">
            {dish.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-body">{dish.description}</p>
        <p className="mt-2 text-base font-extrabold text-brand">
          {price ? (
            <>
              {price}
              {dish.todo ? <span className="ml-2 text-xs font-semibold text-muted">· to verify</span> : null}
            </>
          ) : (
            <span className="text-sm font-semibold text-muted">Price: Varies by location</span>
          )}
        </p>
        <div className="mt-3">
          <Link
            href={`/${dish.category}/${dish.slug}`}
            className="inline-flex min-h-11 items-center rounded-lg bg-night px-4 py-2 text-sm font-bold text-white hover:bg-brand"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
