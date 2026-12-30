/** @jest-environment jsdom */

import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, jest } from "@jest/globals";
import * as hub from "@/app/[locale]/products/distribution-boxes/page";
import * as ac from "@/app/[locale]/products/ac-distribution-box/page";
import * as ats from "@/app/[locale]/products/ats-panel/page";
import BuyerTradeSupport from "@/app/[locale]/resources/buyer-support/components/BuyerTradeSupport";
import { uploadLabels } from "@/lib/catalog-upload";
import { site } from "@/data/site";

jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next/image", () => () => null);
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl", () => ({
  useLocale: () => "ru",
  useTranslations: (section?: string) => (key: string, params?: { product: string }) => {
    const path = section ? section + "." + key : key;
    const value: string = path.split(".").reduce((obj, field) => obj[field], require("../messages/ru.json"));
    return params ? value.replace("{product}", params.product) : value;
  },
}));

it.each([
  { route: hub, slug: "distribution-boxes", title: "распределительных щитов на заказ", product: "Распределительные щиты", prompt: "Тип и количество щитов" },
  { route: ac, slug: "ac-distribution-box", title: "Щит для инвертора", product: "Щит переменного тока", prompt: "Модель и количество инверторов" },
  { route: ats, slug: "ats-panel", title: "Щит АВР на два ввода", product: "Щит АВР", prompt: "Резервный источник и напряжение" },
])("keeps the RU search result, quotation and drawing upload aligned for $slug", async ({ route, slug, title, product, prompt }) => {
  const request = jest.fn();
  Object.assign(globalThis, {
    React, IS_REACT_ACT_ENVIRONMENT: true, fetch: request,
    IntersectionObserver: class { observe() {} disconnect() {} },
  });
  const props = { params: Promise.resolve({ locale: "ru" }) };
  const meta = await route.generateMetadata(props);
  expect(meta.title).toContain(title);
  expect(meta.alternates?.canonical).toBe("/ru/products/" + slug);
  expect(meta.openGraph).toMatchObject({ title: meta.title, description: meta.description });
  const node = document.createElement("div");
  document.body.appendChild(node);
  const root = createRoot(node);
  try {
    const page = await route.default(props);
    act(() => root.render(page));
    const schema = JSON.parse(node.querySelector('script[type="application/ld+json"]')!.textContent!);
    const crumbs = (schema.breadcrumb ?? schema).itemListElement;
    expect(crumbs.at(-1).item).toBe(site.url + meta.alternates?.canonical);
    const quotes = [...node.querySelectorAll("button")].filter(b => b.textContent === "Запросить расчёт щита");
    expect(quotes).toHaveLength(route === hub ? 1 : 2);
    if (route === ac) {
      expect(node.querySelector('a[href="/tools/electrical-rfq?item=ac-panel"]')).not.toBeNull();
      expect(node.querySelector("h1")?.textContent).toContain("Щит для инвертора в сборе");
      expect(meta.description).toContain("стоимость корпуса, аппаратов и сборки");
    }
    for (const button of quotes) {
      act(() => button.click());
      const form = new FormData(document.querySelector<HTMLFormElement>('[role="dialog"] form')!);
      expect(form.get("product")).toBe(product);
      expect(form.get("subject")).toContain(product);
      expect(form.get("message")).toContain(prompt);
      if (route === ac) {
        expect(form.get("message")).toContain("в сборе с внутренней разводкой");
        expect(form.get("message")).toContain("Страна и город поставки");
      }
      act(() => document.querySelector<HTMLButtonElement>(".inquiry-modal-close")!.click());
    }
    const href = node.querySelector('a[href*="#upload-"]')!.getAttribute("href");
    expect(href).toBe("/resources/buyer-support#upload-" + slug);
    window.history.replaceState(null, "", "/ru" + href);
    act(() => root.render(<BuyerTradeSupport uploadLabels={uploadLabels("ru")} />));
    expect(node.querySelector("#upload-" + slug)?.closest("section")?.id).toBe("upload");
    expect(node.querySelector<HTMLInputElement>('[name="product"]')?.value).toBe(product);
    expect(request).not.toHaveBeenCalled();
  } finally {
    act(() => root.unmount());
    node.remove();
  }
});
