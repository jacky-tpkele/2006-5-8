import { describe, expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ProductDetailPage from "@/app/[locale]/products/[slug]/page";
import AcMcbPage from "@/app/[locale]/products/ac-mcb/page";
import RcboPage from "@/app/[locale]/products/rcbo-australia-new-zealand/page";
import { EnclosureSeriesPage } from "@/components/distribution-boxes/EnclosurePages";
import { enclosureSeries } from "@/data/enclosures";
import { site } from "@/data/site";

jest.mock("next-intl", () => ({ useLocale: () => "en" }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next/image", () => () => null);
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));
jest.mock("@/components/distribution-boxes/boxes.module.css", () => ({}));
jest.mock("@/app/[locale]/products/ac-mcb/BeyondSection", () => ({ BeyondSection: () => null }));
Object.assign(globalThis, { React });

function schemas(html: string) {
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const data = scripts.map(([, json]) => JSON.parse(json));
  expect(JSON.stringify(data)).not.toMatch(/"Product"|"AggregateOffer"|"offers"|"review"|"aggregateRating"|InStock/);
  return data;
}

describe.each(["en", "ru"])("Quote-only catalog pages (%s)", (locale) => {
  const base = site.url + (locale === "ru" ? "/ru" : "");

  it.each(["ac-mcb-1p", "dc-mcb-2p", "1pn-rcbo"])("keeps the %s specifications and localized breadcrumb", async (slug) => {
    const html = renderToStaticMarkup(await ProductDetailPage({ params: Promise.resolve({ locale, slug }) }));
    const [page, breadcrumb] = schemas(html);
    expect(page).toMatchObject({
      "@type": "ItemPage", url: `${base}/products/${slug}`, name: expect.any(String),
      image: expect.arrayContaining([expect.stringMatching(/^https:\/\//)]), description: expect.any(String),
    });
    expect(html).toContain("<table");
    expect(html).toContain('id="model-documents"');
    expect(html).toContain(locale === "ru" ? "Что проверить до заказа" : "What to check before ordering");
    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
    const paths = breadcrumb.itemListElement.map((item: { item: string }) => item.item);
    expect(paths[0]).toBe(locale === "ru" ? base : base + "/");
    expect(paths[1]).toBe(base + "/products");
    expect(paths.at(-1)).toBe(page.url);
    if (slug.includes("mcb")) {
      const family = slug.slice(0, -3);
      expect(paths[3]).toBe(`${base}/products/${family}`);
      expect(html).not.toContain(`/products/category/mcb/${family}`);
    }
  });

  it("marks options and enclosure series as collections rather than offers", async () => {
    const props = { params: Promise.resolve({ locale }) };
    const collections = [
      { slug: "ac-mcb", component: await AcMcbPage(props) },
      { slug: "rcbo-australia-new-zealand", component: await RcboPage(props) },
      ...enclosureSeries.map((series) => ({
        slug: series.slug, component: <EnclosureSeriesPage series={series} locale={locale} />,
      })),
    ];
    for (const { slug, component } of collections) {
      const html = renderToStaticMarkup(component);
      const [page] = schemas(html);
      expect(page).toMatchObject({ "@type": "CollectionPage", url: `${base}/products/${slug}` });
      expect(page.image ?? "").not.toContain("placeholder");
      if (slug.startsWith("enclosure-")) expect(html).toContain("<table");
    }
  });
});
