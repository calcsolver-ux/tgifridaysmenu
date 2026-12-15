import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer, { DisclaimerBanner } from "@/components/Footer";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  verification: {
    google: "EsmROM2oA6n0Ia69YWX4ADMMX3YBZEhx124xcPdIqZE",
  },
  title: "TGI Fridays Menu With Prices 2026 | Full Menu Guide",
  description:
    "Browse the full TGI Fridays menu with 2026 prices, calories and allergens for every dish. Build your meal with our free nutrition calculator.",
  openGraph: {
    type: "website",
    siteName: SITE.brand,
    title: "TGI Fridays Menu With Prices 2026 | Full Menu Guide",
    description:
      "Browse the full TGI Fridays menu with 2026 prices, calories and allergens for every dish. Build your meal with our free nutrition calculator.",
    url: SITE.baseUrl,
    images: [
      {
        url: `${SITE.baseUrl}/images/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "TGI Fridays Menu Guide — Menu with prices",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TGI Fridays Menu With Prices 2026 | Full Menu Guide",
    description:
      "Browse the full TGI Fridays menu with 2026 prices, calories and allergens for every dish. Build your meal with our free nutrition calculator.",
    images: [`${SITE.baseUrl}/images/og-default.jpg`],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-paper font-sans text-body">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <DisclaimerBanner />
        <Footer />
      </body>
    </html>
  );
}
