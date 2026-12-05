import Link from "next/link";
import { CATEGORIES } from "@/data/menu";

/** Sticky white bar with the 12 menu-section anchors. Links to homepage sections. */
export default function SectionBar() {
  return (
    <div className="sticky top-16 z-40 border-b border-border bg-white">
      <nav aria-label="Menu sections" className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex min-w-max items-center gap-1 py-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/#${c.slug}`}
                className="whitespace-nowrap rounded px-3 py-2 text-sm font-semibold text-ink hover:bg-surface hover:text-brand"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
