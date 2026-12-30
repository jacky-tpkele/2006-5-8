import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import CategoryPage, { generateMetadata } from "@/app/[locale]/products/category/[slug]/page";
import { ManufacturerPage } from "@/app/[locale]/_manufacturer/ManufacturerPage";
import { mcbManufacturer } from "@/app/[locale]/_manufacturer/data-mcb";
import { manufacturerMetadata } from "@/app/[locale]/_manufacturer/schema";
import { getCategoryContent } from "@/lib/i18n";

Object.assign(globalThis, { React });
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("@/components/CategoryCover", () => ({ CategoryCover: () => null, categoryCoverProduct: () => null }));
jest.mock("@/components/CategoryProductGrid", () => ({ CategoryProductGrid: () => null }));
jest.mock("@/components/CategorySeoContent", () => ({ CategorySeoContent: () => null }));
jest.mock("@/components/MarketBrief", () => ({ MarketBrief: () => null }));
jest.mock("@/components/technical-guide/GuidePhoto", () => () => null);
jest.mock("@/app/[locale]/_manufacturer/manufacturer.css", () => ({}));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ initialMessage }: { initialMessage?: string }) => initialMessage ?? null,
}));

const tool = 'href="/tools/electrical-rfq?item=mcb"';
const directoryProps = (locale: string) => ({
  params: Promise.resolve({ locale, slug: "mcb" }),
  searchParams: Promise.resolve({}),
});

it("separates Russian MCB selection from wholesale ordering and links the two paths", async () => {
  const catalogue = await generateMetadata(directoryProps("ru"));
  const bulk = manufacturerMetadata(mcbManufacturer, "ru");
  expect(catalogue.alternates?.canonical).toBe("/ru/products/category/mcb");
  expect(catalogue.title).toContain("Каталог MCB");
  expect(catalogue.description).toContain("DIN-рейку");
  expect(bulk.title).toContain("оптом от производителя");
  expect(bulk.description).toContain("образцов");
  const category = renderToStaticMarkup(await CategoryPage(directoryProps("ru")));
  const factory = renderToStaticMarkup(await ManufacturerPage({ locale: "ru", data: mcbManufacturer }));
  expect(category).toContain('href="/mcb-manufacturer"');
  expect(category).toContain("Страна и город поставки");
  expect(factory).toContain('href="/products/category/mcb"');
  expect(factory).toContain("Пример заявки");
  expect(factory).toContain("<td>AC MCB 1P</td>");
  expect(factory).toContain("<td>DC MCB 2P</td>");
  for (const html of [category, factory]) expect(html).toContain(tool);
});

it("keeps the existing English directory and wholesale page intact", async () => {
  const category = renderToStaticMarkup(await CategoryPage(directoryProps("en")));
  const factory = renderToStaticMarkup(await ManufacturerPage({ locale: "en", data: mcbManufacturer }));
  expect(category).toContain(getCategoryContent("MCB", "en").hero);
  expect(factory).toContain(mcbManufacturer.heroTitle);
  expect(category + factory).not.toContain(tool);
  expect(factory).not.toContain("mcb-order-example");
});
