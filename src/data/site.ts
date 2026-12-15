// Site-wide constants. Domain confirmed by the user on 2026-12-15:
// tgifridaysmenu.co (blogs are served from the cms.tgifridaysmenu.co
// subdomain — see src/lib/cms.ts and README "Blog / CMS setup").

export const SITE = {
  /** Brand name shown in titles, header and schema. */
  brand: "TGI Fridays Menu Guide",
  brandShort: "Fridays Menu Guide",
  /** Production domain (no protocol, no www). */
  domain: "tgifridaysmenu.co",
  /** Canonical base URL used for sitemap, canonicals, OG and schema. */
  baseUrl: "https://tgifridaysmenu.co",
  /** Prices were last checked by the source in this month. Update only on a real re-check. */
  priceChecked: "November 2026",
  /** Official TGI Fridays Guest Relations number (public). */
  guestRelationsPhone: "1-800-374-3297",
  /** Our own contact email on the site domain. */
  contactEmail: "contact@tgifridaysmenu.co",
  /** Our own trademark/brand contact email on the site domain. */
  trademarkEmail: "trademark@tgifridaysmenu.co",
  /** Price-check month used in "last checked" labels. */
  priceCheckedShort: "Nov 2026",
} as const;

export const DISCLAIMER_SHORT =
  "Independent guide. This site is not affiliated with, endorsed by or operated by TGI Fridays. We do not take orders or reservations.";

export const PRICE_NOTE =
  "Prices on this page were last checked in November 2026 against published restaurant and delivery menus. TGI Fridays locations are mostly franchise-owned and set their own prices, so what you pay can differ.";
