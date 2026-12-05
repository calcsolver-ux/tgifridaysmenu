import type { Allergen, AllergenSource } from "@/data/types";

/** Allergen chips. Official = neutral; estimated = red tint + "not a guarantee" note. */
export default function AllergenChips({
  allergens,
  source,
}: {
  allergens: Allergen[];
  source: AllergenSource | "mixed";
}) {
  if (allergens.length === 0) return null;
  const isEstimated = source === "estimated";
  const isMixed = source === "mixed";
  return (
    <section aria-label="Allergens">
      <h2 className="text-xl font-bold text-ink">
        {isMixed ? "Allergens in this meal" : isEstimated ? "Allergens estimated" : "Official allergen data"}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {allergens.map((a) => (
          <li
            key={a}
            className={`rounded-full px-3 py-1 text-[13px] font-semibold ${
              a === "Alcohol"
                ? "bg-night text-white"
                : isEstimated
                  ? "bg-brand-soft text-brand"
                  : "border border-border bg-surface text-ink"
            }`}
          >
            {a}
          </li>
        ))}
      </ul>
      {isMixed ? (
        <p className="mt-2 text-sm text-body">
          Allergens present across the added items (official data and estimates mixed). Kitchens share fryers and
          prep surfaces, so cross-contact is possible; tell your server about any allergy.
        </p>
      ) : isEstimated ? (
        <p className="mt-2 text-sm text-body">
          Estimated from the ingredients — not a guarantee. Please check with the restaurant before ordering with an
          allergy.
        </p>
      ) : (
        <p className="mt-2 text-sm text-body">
          From the official TGI Fridays Nutrition &amp; Allergen Guide. Kitchens share fryers, grills and prep
          surfaces, so cross-contact with allergens outside this list is still possible.
        </p>
      )}
    </section>
  );
}
