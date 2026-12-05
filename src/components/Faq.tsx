export default function Faq({
  items,
  headingLevel = 2,
}: {
  items: { q: string; a: string }[];
  headingLevel?: 2 | 3;
}) {
  if (items.length === 0) return null;
  return (
    <section aria-label="Frequently asked questions">
      {headingLevel === 2 ? (
        <h2 className="text-2xl font-extrabold text-ink">Frequently Asked Questions</h2>
      ) : (
        <h3 className="text-xl font-bold text-ink">Frequently Asked Questions</h3>
      )}
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <details key={item.q} className="rounded-lg border border-border bg-white px-4 py-3">
            <summary className="cursor-pointer text-base font-semibold text-ink marker:text-brand">
              {item.q}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-body">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
