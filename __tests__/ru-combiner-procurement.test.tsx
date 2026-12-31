/** @jest-environment jsdom */
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, jest } from "@jest/globals";
import Page, { generateMetadata } from "@/app/[locale]/products/combiner-box/page";
import { getCategoryContent } from "@/lib/i18n";
import { site, type Product } from "@/data/site";
import { uploadLabels } from "@/lib/catalog-upload";

jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next-intl/routing", () => ({ defineRouting: (x: unknown) => x }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next-intl", () => ({
  useLocale: () => "ru",
  useTranslations: (section?: string) => (key: string, params?: { product: string }) => {
    const path = section ? section + "." + key : key;
    const value: string = path.split(".").reduce((obj, field) => obj[field], require("../messages/ru.json"));
    return params ? value.replace("{product}", params.product) : value;
  },
}));
jest.mock("@/components/CategoryCover", () => ({
  CategoryCover: ({ product }: { product: Product }) => <span data-cover={product.image} />,
}));
jest.mock("@/components/CategoryProductGrid", () => ({
  CategoryProductGrid: ({ products }: { products: Product[] }) =>
    <span data-series={products.map(item => item.slug).join(",")} />,
}));

it.each(["ru", "en"])("keeps %s combiner pricing, language links and original product order aligned", async (locale) => {
  const request = jest.fn();
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true, fetch: request });
  const props = { params: Promise.resolve({ locale }) };
  const meta = await generateMetadata(props);
  const node = document.createElement("div");
  document.body.appendChild(node);
  const root = createRoot(node);
  try {
    const page = await Page(props);
    act(() => root.render(page));
    const schema = JSON.parse(node.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(schema.url).toBe(site.url + meta.alternates?.canonical);
    expect(schema.breadcrumb.itemListElement.at(-1).item).toBe(schema.url);
    expect(meta.openGraph).toMatchObject({ description: schema.description });
    expect(node.querySelector("[data-cover]")?.getAttribute("data-cover")).toBe("/assets/products/gallery/plastic-box-series-1.webp");
    expect(node.querySelector("[data-series]")?.getAttribute("data-series")).toBe("plastic-box-series,metal-box-series");
    const paths = [...node.querySelectorAll("a")].map(a => a.getAttribute("href"));
    expect(paths).toContain("/products/distribution-boxes/configurator?type=dc");
    const sheet = "/tools/electrical-rfq?item=pv-box";
    if (locale === "en") {
      expect(paths).not.toContain(sheet);
      expect(meta.description).toBe(getCategoryContent("Combiner Box", "en").seoDescription);
      expect(node.textContent).toContain("View all distribution boxes");
      return;
    }
    expect(schema.url).toBe(site.url + "/ru/products/combiner-box");
    expect(meta.title).toContain("DC комбайнер-бокс для солнечных панелей");
    expect(node.textContent).toContain("На фото показаны пустые корпуса");
    expect(node.textContent).toContain("Для чего нужен DC комбайнер-бокс");
    expect(paths).toEqual(expect.arrayContaining([
      sheet, "/products/enclosures", "/resources/buyer-support#upload-combiner-box-manufacturer",
      "/guides/pv-combiner-box-guide#combiner-box-rfq",
    ]));
    expect(uploadLabels("ru")["combiner-box-manufacturer"]).toContain("Щит объединения");
    const button = [...node.querySelectorAll("button")].find(item => item.textContent === "Запросить цену")!;
    act(() => button.click());
    const form = new FormData(document.querySelector<HTMLFormElement>('[role="dialog"] form')!);
    expect(form.get("product")).toBe("Щиты объединения строк PV");
    expect(form.get("message")).toContain("пустой корпус, комплект аппаратов или щит в сборе");
    expect(form.get("message")).toContain("Страна и город поставки");
    expect(request).not.toHaveBeenCalled();
  } finally {
    act(() => root.unmount());
    node.remove();
  }
});
