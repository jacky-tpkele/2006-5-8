import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, jest } from "@jest/globals";
import RcboPage, { generateMetadata } from "@/app/[locale]/products/rcbo-australia-new-zealand/page";

jest.mock("next-intl", () => ({ useLocale: () => "en" }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next/image", () => () => null);
jest.mock("@/app/[locale]/products/ac-mcb/BeyondSection", () => ({ BeyondSection: () => null }));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ intent, initialMessage }: { intent: string; initialMessage?: string }) =>
    <button data-intent={intent}>{initialMessage}</button>,
}));
Object.assign(globalThis, { React });

it.each(["en", "ru"])("keeps %s RCBO comparison, document and quotation requests separate", async locale => {
  const page = { params: Promise.resolve({ locale }) };
  const html = renderToStaticMarkup(await RcboPage(page));
  const metadata = await generateMetadata(page);
  const ru = locale === "ru";
  expect(html.match(/<h1\b/g)).toHaveLength(1);
  expect(html).toContain('href="/products/1pn-rcbo"');
  expect(html).toContain('id="type-a-documents"');
  expect(html).toContain('href="/blog/rcbo-australia-new-zealand-selection-guide#type-a"');
  expect(html).toContain(ru ? "номер протокола" : "test report number");
  expect(html).toContain(ru ? "Характеристика срабатывания" : "Tripping Curve");
  expect(html).toContain("10mA, 30mA, 50mA, 100mA");
  expect(html.match(/data-intent="quote"[^>]*>[^<]*TPK L6-40/g)).toHaveLength(2);
  expect(html).toContain(ru ? "для образцов и партии" : "sample and bulk prices");
  expect(metadata.description).toContain("TPK L6-40");
  expect(html + JSON.stringify(metadata)).not.toMatch(/AS\/NZS 3000|CE marking|RoHS compliant|RCM RCBO|safe for inverters|mandatory for socket/i);
});
