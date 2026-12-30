import { expect, it, jest } from "@jest/globals";
import { mcbManufacturer as data } from "@/app/[locale]/_manufacturer/data-mcb";
import translations from "@/app/[locale]/_manufacturer/content.ru.json";
import { purchaseReferences } from "@/app/[locale]/_manufacturer/purchase-reference";
import { buildManufacturerJsonLd, manufacturerMetadata } from "@/app/[locale]/_manufacturer/schema";
import { findProduct, site } from "@/data/site";

jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));

it.each(["en", "ru"] as const)("MCB purchasing page preserves order paths and search identity (%s)", locale => {
  const url = site.url + (locale === "ru" ? "/ru" : "") + "/mcb-manufacturer";
  const meta = manufacturerMetadata(data, locale);
  expect(meta.alternates?.canonical).toBe(url);
  expect(meta.alternates?.languages?.[locale]).toBe(url);
  expect(meta.description).toContain(locale === "ru" ? "минимальную партию" : "minimums per model");
  const [page, faq] = buildManufacturerJsonLd(data, locale)["@graph"];
  expect(page).toMatchObject({ url, name: meta.title, description: meta.description });
  const expected = locale === "ru" ? translations["mcb-manufacturer"].faq : data.faq;
  expect(expected).toHaveLength(data.faq.length);
  expect(expected.every(({ q, a }) => /[А-Яа-я]/.test(q) && /[А-Яа-я]/.test(a))).toBe(locale === "ru");
  expect(faq).toMatchObject({
    "@type": "FAQPage",
    mainEntity: expect.arrayContaining(expected.map(({ q, a }) => expect.objectContaining({
      name: q, acceptedAnswer: { "@type": "Answer", text: a },
    }))),
  });
  const references = purchaseReferences[data.slug];
  expect(references.guide[0]).toBe("/guides/ac-mcb-selection-guide#c-curve-quote");
  expect(references.secondGuide?.[0]).toBe("/guides/dc-mcb-selection-guide#battery-breaker-rfq");
  expect(references.buyerQuestions[locale].map(item => item.href)).toEqual([
    "/products/category/mcb/smart-circuit-breaker", "/products/dc-mcb",
  ]);
  const template = data.quoteTemplate![locale];
  expect(template).toContain(locale === "ru" ? "По каждой позиции" : "One line per item");
  expect(template).toContain(locale === "ru" ? "образцов" : "sample");
  expect(template).toContain("OEM");
});

it("links all eight pole configurations to distinct products and asks for terms by item", () => {
  const urls = data.series.map(item => item.href);
  for (const current of ["ac", "dc"]) {
    for (let poles = 1; poles <= 4; poles++) {
      const slug = `${current}-mcb-${poles}p`;
      expect(findProduct(slug)?.slug).toBe(slug);
      expect(urls).toContain(`/products/${slug}`);
    }
  }
  const text = data.faq.map(item => item.q + " " + item.a).join(" ");
  expect(text).toContain("AC MCB supplier prices for a C curve breaker");
  expect(text).toContain("minimum order quantity for each model");
  expect(text).toContain("mixed cartons");
  expect(text).toContain("repeat order");
});
