import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="text-5xl font-extrabold text-ink">Page not found</h1>
      <p className="mt-4 text-base leading-relaxed text-body">
        This page does not exist on our menu guide. It may have moved, or the address may be mistyped.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-lg bg-brand px-5 py-3 text-base font-bold text-white hover:bg-brand-dark"
        >
          Back to the menu →
        </Link>
        <Link
          href="/blog"
          className="inline-flex min-h-12 items-center rounded-lg border border-border bg-white px-5 py-3 text-base font-bold text-ink hover:bg-surface"
        >
          Browse the guides
        </Link>
      </div>
    </div>
  );
}
