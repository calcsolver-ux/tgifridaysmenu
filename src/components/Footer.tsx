import Link from "next/link";
import { CATEGORIES } from "@/data/menu";
import { SITE, DISCLAIMER_SHORT } from "@/data/site";
import { LogoMark } from "./FlameLogo";

const LEGAL_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Our Team", href: "/our-team" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-condition" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "How We Source Prices", href: "/how-we-source-prices" },
];

const OFFICIAL_LINKS = [
  { label: "Official website", href: "https://www.tgifridays.com" },
  { label: "Facebook", href: "https://www.facebook.com/TGIFridays" },
  { label: "Instagram", href: "https://www.instagram.com/tgifridays" },
  { label: "X", href: "https://x.com/TGIFridays" },
];

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <LogoMark />
            <span className="text-lg font-extrabold tracking-tight">
              <span className="text-white">TGI Fridays</span>{" "}
              <span className="text-brand">Menu Guide</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{DISCLAIMER_SHORT}</p>
          <Link
            href="/tgi-fridays-nutrition-calculator"
            className="mt-4 inline-block text-sm font-semibold text-brand-soft underline-offset-2 hover:underline"
          >
            TGI Fridays Nutrition Calculator
          </Link>
        </div>

        <nav aria-label="TGI Fridays own channels">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white/90">
            TGI Fridays&rsquo; own channels
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-white/50">
            These links go to TGI Fridays itself, not to this site. We run no social accounts.
          </p>
          <ul className="mt-3 space-y-2">
            {OFFICIAL_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="text-sm text-white/80 hover:text-white hover:underline"
                >
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Menu">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white/90">Menu</h2>
          <ul className="mt-3 space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="text-sm text-white/80 hover:text-white hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white/90">Legal</h2>
          <ul className="mt-3 space-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-white/80 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-white/60 sm:px-6 lg:px-8">
          © 2026 {SITE.domain} — Independent informational site — not affiliated with TGI Fridays.
        </p>
      </div>
    </footer>
  );
}

/** Disclaimer banner shown above the footer on every page. */
export function DisclaimerBanner() {
  return (
    <div className="bg-night text-white">
      <p className="mx-auto max-w-7xl px-4 py-4 text-center text-sm sm:px-6 lg:px-8">{DISCLAIMER_SHORT}</p>
    </div>
  );
}
