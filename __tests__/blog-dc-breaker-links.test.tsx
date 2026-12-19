import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GuideProductLinks } from "@/components/GuideProductLinks";
import { buyerGuides } from "@/data/buyer-guides";
import { getGuideBySlug } from "@/data/guides";
import { findProduct } from "@/data/site";

jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));
Object.assign(globalThis, { React });

const article = "complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips";
const guide = "/guides/dc-mcb-selection-guide";

it.each(["en", "ru"])("offers the comparison, both model paths and battery checklist once in %s", locale => {
  const html = renderToStaticMarkup(<GuideProductLinks slug={article} locale={locale} />);
  const hrefs = Array.from(html.matchAll(/href="([^"]+)"/g), match => match[1]);
  expect(hrefs.sort()).toEqual([
    guide + "#dc-mcb-vs-mccb", "/products/dc-mccb", "/products/dc-mcb", guide + "#battery-breaker-rfq",
  ].sort());
  expect(html).toContain(locale === "en" ? "Compare DC MCB vs MCCB" : "Сравнить DC MCB и MCCB (EN)");
  expect(html).toContain(locale === "en" ? "PVM3 DC MCCB" : "DC MCCB серии PVM3");
  expect(findProduct("dc-mccb")?.series).toBe("PVM3");
  expect(getGuideBySlug("dc-mcb-selection-guide")?.sections.map(s => s.id)).toEqual(
    expect.arrayContaining(["dc-mcb-vs-mccb", "battery-breaker-rfq"]),
  );
});

it("keeps the extra comparison links off all other buyer articles, including the solar DC MCB article", () => {
  for (const slug of Object.keys(buyerGuides).filter(slug => slug !== article)) {
    const html = renderToStaticMarkup(<GuideProductLinks slug={slug} locale="en" />);
    expect(html).not.toContain("#dc-mcb-vs-mccb");
    expect(html).not.toContain("/products/dc-mccb");
    expect(html).toContain("selection and pricing");
  }
});
