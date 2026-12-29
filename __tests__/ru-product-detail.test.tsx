import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ProductDetailPage from "@/app/[locale]/products/[slug]/page";
import { getProducts } from "@/lib/i18n";
import { categoryLabel } from "@/lib/category-label";

jest.mock("next-intl", () => ({ useLocale: () => "ru" }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next/image", () => () => null);
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ intent, product, initialMessage }: Record<string, string>) => (
    <button data-intent={intent} data-product={product}>{initialMessage}</button>
  ),
}));
Object.assign(globalThis, { React });

async function render(slug: string, locale = "ru") {
  return renderToStaticMarkup(await ProductDetailPage({ params: Promise.resolve({ locale, slug }) }));
}

it("localizes Russian catalogue breadcrumbs, FAQ and quote actions on every model", async () => {
  for (const product of getProducts("ru")) {
    const html = await render(product.slug);
    const family = categoryLabel(product.parentCategory, true);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    expect(schemas[1].itemListElement[2].name).toBe(family);
    expect(html).toContain(`>${family}</a>`);
    expect(html).toContain(`class="eyebrow">${family}`);
    expect(html).not.toMatch(/Frequently Asked Questions|Technical Diagrams|Smart Circuit Breaker|18mm RCBO/);
    expect(html).toContain("Частые вопросы");
    expect(html).toContain(`data-intent="quote" data-product="${product.name}"`);
    expect(product.description).toMatch(/[а-яё]/i);
    for (const item of schemas[2].mainEntity) {
      expect(item.name).toMatch(/[а-яё]/i);
      expect(item.acceptedAnswer.text).toMatch(/[а-яё]/i);
    }
  }
});

it("keeps quote prompts and original English labels separate", async () => {
  const ru = await render("pn2-va2");
  expect(ru).toContain(">Реле напряжения</a>");
  expect(ru).toContain("Страна и город поставки");
  expect(ru).not.toContain("Voltage Protector");
  const en = await render("pn2-va2", "en");
  expect(en).toContain(">Voltage Protector</a>");
  expect(en).toContain("Frequently Asked Questions");
  expect(en).not.toContain("Страна и город поставки");
});

it.each([
  ["1pn-rcbo", "Дифференциальные автоматы", "TPK L6-40"],
  ["dc-mccb", "Подбор модели", "PVM3-250H"],
  ["dds-series-energy-meter", "Сравнение функций", "DDS662"],
  ["qy2p-display-meter", "Сравнение моделей", "QY2P-UIDY"],
  ["ddr-din-rail-meter", "Габариты и электрические параметры", "L+N / 3L+3N"],
])("preserves the catalogue references in %s tables", async (slug, label, ref) => {
  const html = await render(slug);
  expect(html).toContain(label);
  expect(html).toContain(ref);
  expect(html).not.toMatch(/>Product Model<|>Feature Comparison<|>Model Comparison<|>Display Category<|>Safe Installation Clearance</);
});
