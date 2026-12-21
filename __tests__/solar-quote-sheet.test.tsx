import { expect, it, jest } from "@jest/globals";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import SolarPage from "@/app/[locale]/solar-dc-protection/page";

jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: ({ intent }: { intent: string }) => <button>{intent}</button> }));
jest.mock("next/image", () => () => null);
Object.assign(globalThis, { React });

it.each(["en", "ru"])("offers the %s sheet first and keeps the comparison next to the existing RFQ", async (locale) => {
  const html = renderToStaticMarkup(await SolarPage({ params: Promise.resolve({ locale }) }));
  const files = html.match(/\/resources\/tpkele-solar-quote-comparison-\w+\.csv/g);
  expect(files).toEqual([locale, locale === "en" ? "ru" : "en"].map(lang => `/resources/tpkele-solar-quote-comparison-${lang}.csv`));
  expect(html.match(/<a [^>]*download=/g)).toHaveLength(2);
  expect(html).toContain(locale === "ru" ? "Только корпус" : "Empty enclosure only");
  expect(html).toContain('href="/guides/pv-combiner-box-guide#combiner-box-rfq"');
  for (const id of ["quote-comparison", "solar-inquiry"]) {
    expect(html).toContain(`href="#${id}"`);
    expect(html.split(`id="${id}"`)).toHaveLength(2);
  }
  expect(html.split('id="solar-inquiry"')[1]).toContain("<button>quote</button>");
});

it.each(["en", "ru"])("provides a UTF-8 %s sheet with blank offer cells and a public source", (locale) => {
  const file = readFileSync(join(process.cwd(), "public", "resources", `tpkele-solar-quote-comparison-${locale}.csv`), "utf8");
  expect(file.charCodeAt(0)).toBe(0xfeff);
  expect(file).not.toContain("\ufffd");
  const rows = file.slice(1).trimEnd().split(/\r?\n/).map(line => line.split(","));
  expect(rows[0].slice(3)).toEqual(locale === "ru" ? ["Поставщик A", "Поставщик B"] : ["Supplier A", "Supplier B"]);
  expect(rows.at(-1)?.slice(0, 3)).toEqual(["TPKELE", expect.any(String), "https://www.tpkele.com/solar-dc-protection#quote-comparison"]);
  for (const row of rows) {
    expect(row).toHaveLength(5);
    for (const cell of row) expect(cell).not.toMatch(/^\s*[=+@-]/);
  }
  for (const row of rows.slice(1, -1)) expect(row.slice(2)).toEqual(["", "", ""]);
  for (const item of ["DC MCB", "DC MCCB", "DC SPD", locale === "ru" ? "Щит объединения строк PV" : "PV combiner box"]) {
    const fields = rows.filter(row => row[0] === item).map(row => row[1]);
    expect(fields).toEqual(expect.arrayContaining(locale === "ru" ? ["Код заказа", "Цена за единицу"] : ["Order code", "Unit price"]));
  }
});
