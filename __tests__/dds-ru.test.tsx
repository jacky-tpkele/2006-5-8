import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ProductPage, { generateMetadata } from "@/app/[locale]/products/[slug]/page";
import CategoryPage from "@/app/[locale]/products/category/[slug]/page";
import { ddsRu } from "@/data/dds-ru";
import { russianModelBrief } from "@/data/ru-model-brief";
import { buildRequest, preset, productLines, quoteSheet } from "@/app/[locale]/tools/electrical-rfq/brief";
import { getProductGallery } from "@/data/site";
import { getCategoryContent, getProduct } from "@/lib/i18n";

Object.assign(globalThis, { React });
jest.mock("next-intl", () => ({ useLocale: () => "ru" }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next/image", () => () => null);
jest.mock("@/components/CategoryCover", () => ({ CategoryCover: () => null, categoryCoverProduct: () => null }));
jest.mock("@/components/CategoryProductGrid", () => ({ CategoryProductGrid: () => null }));
jest.mock("@/components/CategorySeoContent", () => ({ CategorySeoContent: () => null }));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ intent, initialMessage }: Record<string, string>) =>
    <button data-intent={intent}>{initialMessage}</button>,
}));

const props = (locale: string, slug = ddsRu.slug) => ({ params: Promise.resolve({ locale, slug }) });
const rfq = 'href="/tools/electrical-rfq?item=meter"';

it.each(["ats-st-2p", "ats-w2r-2p", "stq1-3p"])("keeps %s in the catalogue, quote, matching document request and worksheet", async slug => {
  const model = slug.toUpperCase();
  const brief = russianModelBrief(slug)!;
  const category = renderToStaticMarkup(await CategoryPage({ ...props("ru", "ats"), searchParams: Promise.resolve({}) }));
  expect(category).toContain('href="' + brief.rfq.href + '"');
  expect(category).toContain('href="/products/' + slug + '"');
  const html = renderToStaticMarkup(await ProductPage(props("ru", slug)));
  expect(html).toContain('href="' + brief.rfq.href + '"');
  expect(html).toContain('data-intent="quote">' + brief.quote);
  expect(html).toContain('data-intent="datasheet">' + brief.datasheetRequest);
  expect(brief.datasheetRequest).toContain(model);
  expect(brief.quote).toContain(model);
  for (const { q } of brief.faq) expect(html).toContain(q);
  const meta = await generateMetadata(props("ru", slug));
  expect(meta.title).toContain(model);
  expect(meta.alternates?.canonical).toEqual("/ru/products/" + slug);
  const draft = preset(new URL(brief.rfq.href, "https://www.tpkele.com").searchParams);
  expect(productLines(true).find(line => line.id === draft.item)).toMatchObject({ product: "ATS", href: "/products/" + slug });
  expect(buildRequest(draft, true)).toContain(model);
  expect(quoteSheet(draft, true)).toContain(model);
  expect(renderToStaticMarkup(await ProductPage(props("en", slug)))).not.toContain(brief.rfq.href);
  expect(getProductGallery(getProduct(slug, "ru")!)).toEqual(getProductGallery(getProduct(slug, "en")!));
});

it("keeps the original DDS gallery and the three-model feature table behind Russian wording", () => {
  const ru = getProduct(ddsRu.slug, "ru")!;
  const en = getProduct(ddsRu.slug, "en")!;
  expect(getProductGallery(ru)).toEqual(getProductGallery(en));
  expect(getProductGallery(ru)).toHaveLength(4);
  expect(ru.specMatrices).toEqual(en.specMatrices);
  const features = ru.specMatrices![0];
  expect(features.headers.slice(1, 4)).toEqual(["DDS662", "DDS667", "DDS668"]);
  expect(features.rows.find(r => r[0] === "Power Factor")?.slice(1, 4)).toEqual(["—", "—", "✓"]);
  expect(ru.description).toContain("коэффициент мощности");
  expect(ru.description).not.toMatch(/универсальн/i);
  expect(getCategoryContent("Energy Meter", "ru").buyerPersona).toContain("коэффициент мощности");
});

it("links the Russian meter category to the DDS comparison and parts list", async () => {
  const directory = (locale: string) => CategoryPage({ ...props(locale, "energy-meter"), searchParams: Promise.resolve({}) });
  const category = renderToStaticMarkup(await directory("ru"));
  expect(category).toContain('href="/products/dds-series-energy-meter"');
  expect(category).toContain("Сравнить DDS662, DDS667 и DDS668");
  expect(category).toContain(rfq);
  expect(renderToStaticMarkup(await directory("en"))).not.toContain(rfq);
});

it("matches the DDS quote and document requests to the visible answers and the Russian search snippet", async () => {
  const meta = await generateMetadata(props("ru"));
  expect(meta.title).toBe(ddsRu.meta.title);
  expect(meta.description).toContain("схему подключения");
  expect(meta.alternates?.canonical).toBe("/ru/products/dds-series-energy-meter");
  const html = renderToStaticMarkup(await ProductPage(props("ru")));
  expect(html).toContain(rfq);
  expect(html).toContain('data-intent="quote">' + ddsRu.quote);
  expect(html).toContain('data-intent="datasheet">' + ddsRu.datasheetRequest);
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(m => JSON.parse(m[1])).find(x => x["@type"] === "FAQPage");
  expect(schema.mainEntity).toHaveLength(ddsRu.faq.length);
  for (const { q, a } of ddsRu.faq) {
    expect(html).toContain("<summary>" + q + "</summary><p>" + a + "</p>");
    expect(schema.mainEntity).toContainEqual({
      "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
    });
  }
});

it("limits the DDS-specific questions to this Russian model family", async () => {
  const en = renderToStaticMarkup(await ProductPage(props("en")));
  const other = renderToStaticMarkup(await ProductPage(props("ru", "qy2p-display-meter")));
  expect(en).not.toContain(rfq);
  expect(en).toContain("DDS Series Digital Energy Meter");
  for (const html of [en, other]) {
    expect(html).not.toContain(ddsRu.faq[0].q);
    expect(html).not.toContain(ddsRu.quote);
  }
});
