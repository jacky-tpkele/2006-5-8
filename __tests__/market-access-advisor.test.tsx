/** @jest-environment jsdom */
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import MarketAccessAdvisor from "@/app/[locale]/resources/market-access-advisor/components/MarketAccessAdvisor";
import { initMarketAccessAdvisor } from "@/app/[locale]/resources/market-access-advisor/components/initAdvisor";
import { advisorMarkup } from "@/app/[locale]/resources/market-access-advisor/components/template";
import { advisorHref, marketRequests, type BuyerMarket } from "@/data/market-requests";
import { MarketBrief } from "@/components/MarketBrief";

jest.mock("next-intl", () => ({ useLocale: () => "en", useTranslations: () => (key: string) => key }));
jest.mock("@/components/box-configurator/ConfiguratorNudge", () => ({ ConfiguratorNudge: () => null }));
jest.mock("@/lib/inquiry-analytics", () => ({ trackInquiry: jest.fn() }));
jest.mock("@/components/LeadForm", () => ({
  LeadForm: ({ initialProduct, initialMessage, initialSubject }: { initialProduct: string; initialMessage: string; initialSubject?: string }) =>
    <textarea aria-label={initialProduct} title={initialSubject} defaultValue={initialMessage} />,
}));

let node: HTMLDivElement;
let root: Root;
beforeEach(() => {
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true });
  node = document.createElement("div");
  document.body.appendChild(node);
  root = createRoot(node);
});
afterEach(() => {
  act(() => root.unmount());
  node.remove();
});

function start(market: string, product: string, application = "Residential") {
  history.replaceState(null, "", "?" + new URLSearchParams({ market, product, application, buyer: "Distributor" }));
  act(() => root.render(<MarketAccessAdvisor />));
}

it.each(Object.keys(marketRequests) as BuyerMarket[])("preserves the %s brief in the document form", (key) => {
  const preset = marketRequests[key];
  history.replaceState(null, "", advisorHref(key));
  act(() => root.render(<MarketAccessAdvisor />));
  expect(node.querySelector("#sumMarketName")!.textContent).toBe(preset.market);
  expect(node.querySelector("#sumApp")!.textContent).toBe(preset.application);
  expect(node.querySelector("#sumBuyer")!.textContent).toBe(preset.buyer);
  act(() => node.querySelector<HTMLButtonElement>("#advisorInquiry button")!.click());
  const message = document.querySelector("textarea")!.value;
  for (const value of [preset.market, preset.application, preset.buyer]) expect(message).toContain(value);
});

it.each(["en", "ru"])("provides the US comparison worksheet and model checks in %s", (locale) => {
  act(() => root.render(<MarketBrief market="us" ru={locale === "ru"} />));
  const brief = node.querySelector("#us-wifi-sample")!;
  expect(brief.querySelector("a[download]")!.getAttribute("href")).toBe(
    `/resources/tpkele-wifi-supplier-comparison-${locale}.csv`,
  );
  expect(brief.textContent).toMatch(/110.*220/);
  expect(brief.textContent).toMatch(/120.*240/);
  act(() => brief.querySelector("button")!.click());
  expect(document.querySelector("textarea")!.value).toMatch(/firmware|прошивки/);
  expect(document.querySelector("textarea")!.title).toBe(
    locale === "ru" ? "Запросить проверку образца для США" : "Request a US sample review",
  );
});

it.each(["us", "in", "gb"] as const)("opens the %s product brief and links to its matching preset", (key) => {
  act(() => root.render(<MarketBrief market={key} ru={false} />));
  const brief = node.querySelector("#" + marketRequests[key].id)!;
  expect(brief.querySelector("a:not([download])")!.getAttribute("href")).toBe(advisorHref(key));
  expect(brief.querySelector("a[download]")?.getAttribute("href")).toBe(
    key === "us" ? "/resources/tpkele-wifi-supplier-comparison-en.csv" : undefined,
  );
  act(() => brief.querySelector("button")!.click());
  expect(document.querySelector("textarea")!.value).toContain({ us: "firmware", in: "BOQ", gb: "Northern Ireland" }[key]);
});

it.each([
  ["United States", "voltage-protector", "osha.gov"],
  ["India", "ac-mcb", "bis.gov.in"],
  ["United Kingdom", "rccb", "gov.uk"],
  ["Australia", "rcbo", "eess.gov.au"],
])("opens a document request for %s", (market, product, host) => {
  start(market, product);
  const selected = node.querySelector("#sumProduct")!.textContent!;
  expect(node.querySelector("#sumMarketName")!.textContent).toBe(market);
  expect(node.querySelector<HTMLAnchorElement>("#sourceLink")!.hostname).toContain(host);
  expect(node.textContent).not.toMatch(/last verified|no mandatory certification identified|framework verified/i);
  if (product.startsWith("rc")) expect(selected).toBe(product.toUpperCase());
  const field = node.querySelector<HTMLInputElement>("#parameterGrid input")!;
  act(() => {
    field.value = "Project A";
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(location.search).not.toContain("Project");
  act(() => node.querySelector<HTMLButtonElement>("#advisorInquiry button")!.click());
  const request = document.querySelector("textarea")!;
  expect(request.getAttribute("aria-label")).toBe(selected);
  expect(request.value).toContain(market);
  expect(request.value).toContain("Project A");
});

it("maps existing PV guide links and flags markets needing local review", () => {
  start("Brazil", "pv-combiner-box", "solar-pv");
  expect(node.querySelector("#sumApp")!.textContent).toBe("Solar PV");
  expect(new URLSearchParams(location.search).get("product")).toBe("combiner-box");
  expect(node.querySelector("#sourceLink")!.hasAttribute("href")).toBe(false);
  expect(node.querySelector("#conclusionText")!.textContent).toContain("Confirm");
});

it("removes document listeners before remounting", () => {
  history.replaceState(null, "", "?market=India");
  const temp = document.createElement("div");
  temp.innerHTML = advisorMarkup;
  const stop = initMarketAccessAdvisor(temp);
  const menu = temp.querySelector("#productMenu")!;
  menu.classList.add("open");
  stop?.();
  document.dispatchEvent(new Event("click"));
  expect(menu.classList.contains("open")).toBe(true);
});

it.each(["+", "%20"])("handles the US Wi-Fi OEM shortcut with space encoding %s", space => {
  const query = "?product=smart-circuit-breaker&market=United States&application=Residential&buyer=OEM Brand Owner";
  history.replaceState(null, "", query.replace(/ /g, space));
  act(() => root.render(<MarketAccessAdvisor />));

  expect(node.querySelector("#sumProduct")!.textContent).toBe("Smart Wi-Fi MCB");
  expect(node.querySelector("#sumApp")!.textContent).toBe("Residential");
  expect(node.querySelector("#sumMarketName")!.textContent).toBe("United States");
  expect(node.querySelector("#sumBuyer")!.textContent).toBe("OEM Brand Owner");
  expect(node.querySelector("#productList")!.textContent).toContain("Smart Wi-Fi MCB");
  expect(node.querySelector("#related a")!.getAttribute("href")).toBe("/products/smart-circuit-breaker");
  expect(node.querySelector("#stdDesc")!.textContent).toContain("remote switching only");
  expect(node.querySelector("#docList")!.textContent).toContain("Wireless module");
  const option = node.querySelector<HTMLSelectElement>('[data-param-key="function"]')!;
  const moduleField = node.querySelector<HTMLInputElement>('[data-param-key="module"]')!;
  act(() => {
    option.value = "Remote switching only";
    option.dispatchEvent(new Event("change", { bubbles: true }));
    moduleField.value = "BuyerModule123";
    moduleField.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(location.search).not.toContain("BuyerModule123");
  act(() => node.querySelector<HTMLButtonElement>("#advisorInquiry button")!.click());
  const draft = document.querySelector("textarea")!;
  expect(draft.getAttribute("aria-label")).toBe("Smart Wi-Fi MCB");
  for (const token of ["BuyerModule123", "Remote switching only", "nameplate", "app name", "supporting documents", "OEM Brand Owner"]) {
    expect(draft.value).toContain(token);
  }
});
