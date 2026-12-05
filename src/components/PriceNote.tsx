import Link from "next/link";
import { PRICE_NOTE } from "@/data/site";

/** Price-check note shown under the hero / section bar on price pages. */
export default function PriceNote() {
  return (
    <div className="rounded-lg border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-body">
      {PRICE_NOTE}{" "}
      <Link href="/how-we-source-prices" className="font-semibold text-brand hover:underline">
        How we source prices
      </Link>
    </div>
  );
}
