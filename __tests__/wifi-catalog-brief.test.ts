import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Catalog from "@/app/[locale]/products/category/[slug]/[sub]/page";

Object.assign(globalThis, { React });
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("@/components/CatalogueImage", () => ({ CatalogueImage: () => null }));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ product, intent, initialSubject, initialMessage }: Record<string, string>) =>
    React.createElement("button", { "data-intent": intent, "data-product": product, title: initialSubject }, initialMessage),
}));

async function renderCatalog(locale: string, slug: string, sub: string) {
  return renderToStaticMarkup(await Catalog({ params: Promise.resolve({ locale, slug, sub }) }));
}

it.each(["en", "ru"])("prefills a Wi-Fi sample request without changing the manufacturer link (%s)", async locale => {
  const html = await renderCatalog(locale, "mcb", "smart-circuit-breaker");
  const section = html.split('id="manufacturer-questions"')[1]?.split("</section>")[0];
  expect(section).toContain('data-intent="technical"');
  expect(section).toContain('data-product="Smart Wi-Fi MCB"');
  expect(section).toContain('href="/tools/wifi-breaker-oem-checklist"');
  expect(section).toContain('href="/guides/wifi-circuit-breaker-buying-guide#sample-request"');
  expect(html).not.toContain('id="replacement"');
  expect(html).not.toContain('href="/resources/buyer-support#upload"');
  const terms = locale === "ru"
    ? ["Функции и образцы", "DIN-рейке", "напряжение сети", "Количество образцов", "перечень функций", "шлюз", "кВт·ч"]
    : ["Wi-Fi breaker features", "DIN rail width", "supply voltage", "Sample quantity", "feature list", "gateway", "kWh"];
  for (const term of terms) expect(section).toContain(term);
});

it.each(["en", "ru"])("keeps both SPD replacement requests and their upload links (%s)", async locale => {
  for (const sub of ["ac-spd", "dc-spd"]) {
    const html = await renderCatalog(locale, "spd", sub);
    const section = html.split('id="replacement"')[1]?.split("</section>")[0];
    expect(section).toContain('data-intent="technical"');
    expect(section).toContain(locale === "ru" ? "Маркировка картриджа" : "Cartridge reference");
    expect(section).toContain('href="/resources/buyer-support#upload"');
    expect(html).not.toContain('id="manufacturer-questions"');
    expect(html).not.toContain('href="/tools/wifi-breaker-oem-checklist"');
  }
});
