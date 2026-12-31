/** @jest-environment jsdom */
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, jest } from "@jest/globals";
import Builder from "@/app/[locale]/tools/electrical-rfq/Builder";
import { generateMetadata } from "@/app/[locale]/tools/electrical-rfq/page";
import { buildRequest, examples, path, preset, productLines, quoteSheet } from "@/app/[locale]/tools/electrical-rfq/brief";

jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ setRequestLocale: () => {} }));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ initialMessage, initialSubject, product }: {
    initialMessage: string; initialSubject: string; product: string;
  }) => React.createElement("output", { "data-product": product, "aria-label": initialSubject }, initialMessage),
}));

it.each(["en", "ru"])("gives the %s tool its own canonical and discoverable alternate", async locale => {
  const meta = await generateMetadata({ params: Promise.resolve({ locale }) });
  expect(meta.alternates?.canonical).toEqual("https://www.tpkele.com" + (locale === "ru" ? "/ru" : "") + path);
  expect(meta.alternates?.languages).toMatchObject({ ru: "/ru" + path, en: path });
  expect(meta.description).toContain(locale === "ru" ? "Казахстана" : "Kazakhstan");
});

it("only accepts known deep-link values and never imports arbitrary text or quantities", () => {
  expect(preset(new URLSearchParams("item=__proto__&market=constructor&spec=hello&quantity=999"))).toEqual({
    country: "other", item: "mcb", quantity: "", place: "", spec: "",
  });
});

it.each([true, false])("prepares all product lines for the three markets without ordering the example amounts (ru=%s)", ru => {
  expect(new Set(productLines(ru).map(line => line.id)).size).toBe(11);
  expect(productLines(ru)).toHaveLength(11);
  for (const example of examples(ru)) {
    for (const line of productLines(ru)) {
      const start = preset(new URLSearchParams({ item: line.id, market: example.country }));
      expect(start).toMatchObject({ country: example.country, item: line.id, spec: "", quantity: "", place: "" });
      const data = { ...start, quantity: "17", place: "City 1", spec: "ABC\nDEF" };
      const text = buildRequest(data, ru);
      expect(text).toContain(line.name);
      expect(text).toContain(line.terms);
      expect(text).toContain("17");
      expect(text).toContain("City 1");
      const csv = quoteSheet(data, ru);
      expect(csv[0]).toEqual("\uFEFF");
      expect(csv).toContain(ru ? "Ответ поставщика" : "Supplier response");
      expect(csv).toContain(ru ? '"Позиция 2";"DEF";""' : '"Line 2","DEF",""');
      expect(csv).toContain(line.name);
    }
  }
});

it("quotes spreadsheet cells, keeping formula-like content as plain text", () => {
  const csv = quoteSheet({ item: "dc-spd", country: "other", place: '=A1;"x"', quantity: "", spec: "  @A2\n +A3\n-A4\n=D5" }, true);
  expect(csv).toContain("\"'=A1;\"\"x\"\"\"");
  for (const formula of ["@A2", "+A3", "-A4", "=D5"]) expect(csv).toContain("\"'" + formula + '"');
});

it("retains separate draft details by item and city by destination and opens no real requests", () => {
  const request = jest.fn();
  const before = globalThis.fetch;
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true, fetch: request });
  window.history.replaceState({}, "", "/ru/tools/electrical-rfq?item=ac-panel&market=kz");
  const page = document.createElement("div");
  document.body.appendChild(page);
  const root = createRoot(page);
  const edit = (id: string, value: string) => act(() => {
    const input = page.querySelector("#rfq-" + id)!;
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value")!.set!.call(input, value);
    input.dispatchEvent(new Event(input.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
  });
  const form = () => page.querySelector("output")!;
  try {
    act(() => root.render(<Builder ru />));
    expect(form().dataset.product).toBe("AC Distribution Box");
    edit("place", "Астана");
    edit("spec", "Проект КЗ-720");
    edit("qty", "7");
    expect(form().textContent).toContain("Казахстан, Астана");
    expect(form().textContent).toContain("Проект КЗ-720");
    edit("item", "dc-spd");
    expect(form().dataset.product).toBe("SPD");
    expect(form().textContent).not.toContain("КЗ-720");
    expect(form().textContent).toContain("совместимость");
    edit("country", "uz");
    expect(form().textContent).not.toContain("Астана");
    expect(form().textContent).toContain("Узбекистан");
    edit("country", "kz");
    edit("item", "ac-panel");
    expect(form().textContent).toContain("Проект КЗ-720");
    expect(form().textContent).toContain("Казахстан, Астана");
    expect(form().textContent).toEqual(page.querySelector("#rfq-preview")?.textContent);
    expect(request).not.toHaveBeenCalled();
  } finally {
    act(() => root.unmount());
    page.remove();
    window.history.replaceState({}, "", "/");
    Object.assign(globalThis, { fetch: before });
  }
});
