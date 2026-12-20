import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { CategorySeoContent } from "@/components/CategorySeoContent";
import NotFound from "@/app/[locale]/not-found";
import SubCategoryPage from "@/app/[locale]/products/category/[slug]/[sub]/page";
import { getSubCategories } from "@/lib/i18n";
import { productSeriesPath } from "@/lib/series-path";

// Check the paths supplied to next-intl before it applies the active language.
jest.mock("@/i18n/navigation", () => ({ Link: "a", useRouter: () => ({}), usePathname: () => "/" }));
jest.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));
jest.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));
jest.mock("@/components/CatalogueImage", () => ({ CatalogueImage: () => null }));
Object.assign(globalThis, { React });

it.each(["en", "ru"])("links category and sibling cards directly to both MCB series (%s)", async locale => {
  const subs = getSubCategories(locale).filter(s => s.parent === "MCB")
    .map(({ slug, label }) => ({ slug, label, count: 1, image: "" }));
  const category = renderToStaticMarkup(
    <CategoryProductGrid category="MCB" categorySlug="mcb" hasSubs subs={subs} products={[]} seriesOptions={[]} />,
  );
  const siblings = renderToStaticMarkup(await SubCategoryPage({
    params: Promise.resolve({ locale, slug: "mcb", sub: "smart-circuit-breaker" }),
  }));
  for (const html of [category, siblings]) {
    expect(html).toContain('href="/products/ac-mcb"');
    expect(html).toContain('href="/products/dc-mcb"');
    expect(html).not.toMatch(/href="\/products\/category\/mcb\/(ac|dc)-mcb"/);
  }
  expect(category).toContain('href="/products/category/mcb/smart-circuit-breaker"');
});

it("preserves distinct catalog destinations for both SPD families", () => {
  for (const series of ["ac-spd", "dc-spd"]) {
    expect(productSeriesPath("spd", series)).toBe(`/products/category/spd/${series}`);
  }
});

it("avoids MCB redirects in category reading and error recovery", () => {
  for (const slug of ["energy-meter", "voltage-protector", "spd"]) {
    const html = renderToStaticMarkup(<CategorySeoContent slug={slug} />);
    expect(html).toContain('href="/products/ac-mcb"');
    expect(html).not.toMatch(/href="\/products\/category\/mcb\/(ac|dc)-mcb"/);
  }
  expect(renderToStaticMarkup(<NotFound />)).toContain('href="/products/dc-mcb"');
});
