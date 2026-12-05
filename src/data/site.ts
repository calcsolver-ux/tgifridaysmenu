// Site-wide constants. Domain / brand / contact are TODO until the user
// confirms them — placeholders only, never the competitor's details.

export const SITE = {
  /** Placeholder brand until the user confirms the real brand name. */
  brand: "TGI Fridays Menu Guide",
  brandShort: "Fridays Menu Guide",
  /** Placeholder domain — replace everywhere once confirmed. */
  domain: "example.com",
  baseUrl: "https://example.com",
  /** Prices were last checked by the source in this month. Update only on a real re-check. */
  priceChecked: "November 2026",
  /** Official TGI Fridays Guest Relations number (public). */
  guestRelationsPhone: "1-800-374-3297",
  /** TODO: user to provide our own contact email. */
  contactEmail: "contact@example.com",
  /** TODO: user to provide our own trademark/brand contact email. */
  trademarkEmail: "trademark@example.com",
  /** Price-check month used in "last checked" labels. */
  priceCheckedShort: "Nov 2026",
} as const;

export const DISCLAIMER_SHORT =
  "Independent guide. This site is not affiliated with, endorsed by or operated by TGI Fridays. We do not take orders or reservations.";

export const PRICE_NOTE =
  "Prices on this page were last checked in November 2026 against published restaurant and delivery menus. TGI Fridays locations are mostly franchise-owned and set their own prices, so what you pay can differ.";
