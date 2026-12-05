"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES } from "@/data/menu";
import { SITE } from "@/data/site";
import { LogoMark } from "./FlameLogo";

const NAV_LINKS = [
  { label: "Nutrition Calculator", href: "/tgi-fridays-nutrition-calculator" },
  { label: "Order Guide", href: "/tgi-fridays-ordering-guide" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faq" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-night text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-bold focus:text-night"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Home">
          <LogoMark />
          <span className="text-lg font-extrabold leading-none tracking-tight">
            <span className="text-white">TGI Fridays</span>{" "}
            <span className="text-brand">Menu Guide</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded px-3 py-2 text-[15px] font-semibold hover:text-brand-soft ${
              pathname === "/" ? "text-brand-soft" : ""
            }`}
          >
            Home
          </Link>
          <div className="relative">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((v) => !v)}
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                  setMenuOpen(false);
                }
              }}
              className="flex items-center gap-1 rounded px-3 py-2 text-[15px] font-semibold hover:text-brand-soft"
            >
              Menu
              <span aria-hidden="true" className={`text-xs transition-transform ${menuOpen ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>
            {menuOpen && (
              <div
                className="absolute right-0 top-full mt-1 w-64 rounded-lg border border-border bg-white py-2 text-ink shadow-lg"
                onMouseLeave={() => setMenuOpen(false)}
              >
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 text-sm font-medium hover:bg-surface hover:text-brand"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded px-3 py-2 text-[15px] font-semibold hover:text-brand-soft ${
                pathname === l.href ? "text-brand-soft" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span aria-hidden="true" className="text-xl leading-none">
            {mobileOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <nav aria-label="Mobile" className="border-t border-white/10 bg-night px-4 pb-6 pt-2 lg:hidden">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block rounded px-3 py-3 text-base font-semibold hover:bg-white/10"
          >
            Home
          </Link>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded px-3 py-3 text-base font-semibold hover:bg-white/10"
            >
              {l.label}
            </Link>
          ))}
          <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-wider text-white/50">
            Menu sections
          </p>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              onClick={() => setMobileOpen(false)}
              className="block rounded px-3 py-2 text-sm font-medium text-white/85 hover:bg-white/10"
            >
              {c.name}
            </Link>
          ))}
          <p className="px-3 pt-4 text-xs text-white/50">{SITE.brand} — independent guide.</p>
        </nav>
      )}
      <div className="h-[2px] bg-brand" aria-hidden="true" />
    </header>
  );
}
