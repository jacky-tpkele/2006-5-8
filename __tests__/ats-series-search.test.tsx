import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AtsDirectory, { generateMetadata } from "@/app/[locale]/products/ats/page";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { productMenu, site } from "@/data/site";
import { getCategoryContent, getProducts } from "@/lib/i18n";

Object.assign(globalThis, { React });
jest.mock("@/i18n/navigation", () => ({ Link: "a", useRouter: () => ({}), usePathname: () => "/" }));
jest.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));
jest.mock("next-intl", () => ({ useTranslations: () => (key: string, values?: { count?: number }) => key + (values?.count ?? "") }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("@/components/CategoryCover", () => ({ CategoryCover: () => null }));
jest.mock("@/components/CatalogueImage", () => ({ CatalogueImage: () => null }));
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));
jest.mock("@/components/distribution-boxes/ApplicationLinks", () => ({ ApplicationLinks: () => null }));

const families = ["ATS-ST", "ATS-W2R", "STQ1", "STQ2"];

it.each(["en", "ru"])("ATS directory gives direct model links and distinct search copy (%s)", async locale => {
  const props = { params: Promise.resolve({ locale }) };
  const canonical = site.url + (locale === "ru" ? "/ru" : "") + "/products/ats";
  const meta = await generateMetadata(props);
  const html = renderToStaticMarkup(await AtsDirectory(props));
  const category = getCategoryContent("ATS", locale);
  expect(meta.title).not.toBe(category.seoTitle);
  expect(meta.description).not.toBe(category.seoDescription);
  expect(meta.alternates?.canonical).toBe(canonical);
  expect(meta.openGraph).toMatchObject({ title: meta.title, description: meta.description, url: canonical });
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)![1]);
  expect(schema).toMatchObject({ name: meta.title, description: meta.description, url: canonical, inLanguage: locale });
  const shortcuts = html.split('<ul class="spec-list">')[1].split("</ul>")[0];
  const models = getProducts(locale).filter(p => p.parentCategory === "ATS");
  expect(shortcuts.match(/<a /g)).toHaveLength(models.length);
  for (const model of models) {
    expect(shortcuts).toContain(`href="/products/${model.slug}"`);
    expect(shortcuts).toContain(`aria-label="${model.shortName}"`);
  }
});

it.each(["en", "ru"])("ATS filters accept menu and directory URLs, including translated records (%s)", locale => {
  const products = getProducts(locale).filter(p => p.parentCategory === "ATS");
  const seriesOptions = productMenu.find(group => group.label === "ATS")!.children!;
  for (const family of families) {
    const expected = products.filter(p => p.shortName.startsWith(family + "-"));
    expect(expected).toHaveLength(family === "ATS-ST" ? 2 : 3);
    const url = seriesOptions.find(option => option.label === family)!.href;
    const menuValue = new URL(url, site.url).searchParams.get("series")!;
    for (const initialSeries of [menuValue, family.toLowerCase(), "Серия " + family]) {
      const html = renderToStaticMarkup(
        <CategoryProductGrid category="ATS" categorySlug="ats" products={products}
          seriesOptions={seriesOptions} initialSeries={initialSeries} />,
      );
      expect(html).toContain(`class="series-chip active">${family}</button>`);
      expect(html).toContain("productsAvailable" + expected.length);
      expect(html.match(/<article /g)).toHaveLength(expected.length);
      for (const model of expected) expect(html).toContain(`href="/products/${model.slug}"`);
    }
  }
});
