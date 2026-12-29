import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import FAQPage, { generateMetadata } from "@/app/[locale]/resources/faq/page";

Object.assign(globalThis, { React });
jest.mock("next-intl/server", () => ({ setRequestLocale: jest.fn() }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next/link", () => "a");
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));
jest.mock("@/app/[locale]/resources/faq/faq.css", () => ({}));
jest.mock("@/components/resources/NextStep.css", () => ({}));

it.each(["en", "ru"])("FAQ answers and certification status match public structured data (%s)", async locale => {
  const props = { params: Promise.resolve({ locale }) };
  const meta = await generateMetadata(props);
  const html = renderToStaticMarkup(await FAQPage(props));
  const ru = locale === "ru";
  const canonical = ru ? "/ru/resources/faq" : "/resources/faq";
  expect(meta.alternates).toMatchObject({
    canonical,
    languages: { en: "/resources/faq", ru: "/ru/resources/faq", "x-default": "/resources/faq" },
  });
  expect(meta.openGraph).toMatchObject({ url: canonical });
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)![1]);
  expect(json).toMatchObject({ "@type": "FAQPage", inLanguage: locale });
  const items = html.match(/<details[^>]*>[\s\S]*?<\/details>/g) ?? [];
  expect(items).toHaveLength(21);
  expect(json.mainEntity).toHaveLength(items.length);
  for (const [index, item] of items.entries()) {
    const { name, acceptedAnswer } = json.mainEntity[index];
    expect(item).toContain(renderToStaticMarkup(<span className="q-text">{name}</span>));
    expect(item).toContain(renderToStaticMarkup(<p>{acceptedAnswer.text}</p>));
    if (ru) {
      expect(name).toMatch(/[а-я]/i);
      expect(acceptedAnswer.text).toMatch(/[а-я]/i);
    }
  }
  expect(html).not.toMatch(/UL (489|1449)|Our products are certified to/);
  expect(items.join("")).toContain(ru ? "нет сертификации UL" : "do not carry UL certification");
  expect(html.match(/href="[^"]*buyer-support#upload"/g)).toHaveLength(1);
  if (ru) expect(html).not.toMatch(/href="\/(?!ru\/)/);
});
