import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";
import { fitDescription } from "@/lib/seo";

export const metadata: Metadata = {
  title: "TGI Fridays Nutrition Calculator: Build Your Meal 2026",
  description: fitDescription(
    "Add dishes to build your TGI Fridays meal and see calories, protein, carbs, fat and sodium update live. Free, no sign-up needed.",
  ),
  alternates: { canonical: `${SITE.baseUrl}/tgi-fridays-nutrition-calculator/` },
};

export default function NutritionCalculatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: "Nutrition Calculator", item: `${SITE.baseUrl}/tgi-fridays-nutrition-calculator/` },
        ])}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Nutrition Calculator" }]} />
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">
        TGI Fridays Nutrition Calculator: Build Your Meal
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-body">
        Add dishes to build your meal and watch calories, protein, carbs, fat and sodium update live. Figures come
        from the official TGI Fridays Nutrition &amp; Allergen Guide (17 February 2026). Alcoholic drinks are not
        included.
      </p>
      <div className="mt-8">
        <Calculator />
      </div>
    </div>
  );
}
