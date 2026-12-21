import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import DcSeries from "@/app/[locale]/products/dc-mcb/page";
import { findProduct } from "@/data/site";

Object.assign(globalThis, { React });
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("@/components/CatalogueImage", () => ({ CatalogueImage: () => null }));
jest.mock("@/components/distribution-boxes/ApplicationLinks", () => ({ ApplicationLinks: () => null }));
jest.mock("@/app/[locale]/products/ac-mcb/CompanySection", () => ({ CompanySection: () => null }));
jest.mock("@/app/[locale]/products/ac-mcb/BeyondSection", () => ({ BeyondSection: () => null }));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ intent, product, triggerAriaLabel, initialMessage }: Record<string, string>) => (
    <button data-intent={intent} data-product={product} aria-label={triggerAriaLabel}>{initialMessage}</button>
  ),
}));

it.each(["en", "ru"])("DC MCB series and model quotes preserve the buyer’s requested scope (%s)", async locale => {
  const ru = locale === "ru";
  const page = await DcSeries({ params: Promise.resolve({ locale }) });
  const html = renderToStaticMarkup(page);
  for (const href of [
    "#dc-models", "/products/dc-mccb",
    "/guides/dc-mcb-selection-guide#dc-mcb-vs-mccb",
    "/guides/dc-mcb-selection-guide#battery-breaker-rfq",
  ]) expect(html).toContain(`href="${href}"`);

  const quotes = html.match(/<button data-intent="quote"[^>]*>[^<]*<\/button>/g) ?? [];
  const generic = quotes.filter(button => button.includes('data-product="DC MCB"'));
  expect(generic).toHaveLength(2);
  expect(generic[0]).toBe(generic[1]);
  expect(generic[0]).toContain(ru ? "модель или число полюсов" : "model or pole count");
  expect(generic[0]).not.toMatch(/DC MCB [1-4]P/);

  for (let poles = 1; poles <= 4; poles++) {
    const slug = `dc-mcb-${poles}p`;
    const model = findProduct(slug)!.name;
    expect(html).toContain(`href="/products/${slug}"`);
    const quote = quotes.find(button => button.includes(`data-product="${model}"`));
    expect(quote).toContain(ru ? "Количество для выбранной модели" : "Quantity for the selected model");
    // The form allows changing the model. Its editable message must not retain a stale part number.
    expect(quote?.split(">")[1]).not.toContain(model);
    expect(quote).toContain(`· ${poles}P DC MCB`);
    expect(html).toContain(`data-intent="datasheet" data-product="${model}"`);
  }

  for (const quote of quotes) {
    expect(quote).toContain(ru ? "номер чертежа" : "drawing reference");
    expect(quote).toContain(ru ? "Максимальное напряжение DC" : "Maximum DC voltage");
    expect(quote).toContain(ru ? "код заказа" : "order code");
    expect(quote).toContain(ru ? "схему подключения" : "wiring diagram");
    expect(quote).not.toMatch(/\b\d+\s*(?:V|A|kA|А|В|кА)\b/);
  }
});
