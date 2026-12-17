/** @jest-environment jsdom */

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { CookieConsent } from "@/components/CookieConsent";
import { chooseConsent, cookieConsent, trackInquiry } from "@/lib/inquiry-analytics";
import { track as trackConfigurator } from "@/components/box-configurator/model";

// Never insert a real script or allow a link to navigate in these tests.
jest.mock("next/script", () => () => require("react").createElement("span", { "data-script": "ga" }));
jest.mock("next/navigation", () => ({ usePathname: () => window.location.pathname }));
jest.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("../src/components/CookieConsent.module.css", () => ({}));

const tag = jest.fn();
let node: HTMLDivElement;
let root: Root;

beforeEach(() => {
  localStorage.clear();
  tag.mockReset();
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true, gtag: tag });
  node = document.createElement("div");
  document.body.appendChild(node);
  root = createRoot(node);
});
afterEach(() => {
  act(() => root.unmount());
  node.remove();
  jest.restoreAllMocks();
  localStorage.clear();
  history.replaceState({}, "", "/");
});

function render() {
  act(() => root.render(
    <React.StrictMode>
      <GoogleAnalytics />
      <CookieConsent />
      <input name="draft" />
    </React.StrictMode>,
  ));
}

function clickLink(href: string) {
  const link = document.createElement("a");
  link.href = href;
  link.innerHTML = "<span>Contact us</span>";
  link.onclick = (e) => e.preventDefault();
  node.append(link);
  link.querySelector("span")!.click();
  link.remove();
}

it("starts once on acceptance, without losing a draft, and honours revocation in another tab", () => {
  render();
  const draft = node.querySelector("input")!;
  draft.value = "work in progress";
  expect(node.querySelector("[data-script]")).toBeNull();
  clickLink("mailto:secret@example.invalid");
  expect(tag).not.toHaveBeenCalled();
  act(() => { node.querySelectorAll("button")[1].click(); });
  expect(cookieConsent()).toBe("accepted");
  expect(node.querySelector("[data-script]")).not.toBeNull();
  expect(node.querySelector("input")?.value).toBe("work in progress");
  expect(tag.mock.calls.filter(([type]) => type === "config")).toHaveLength(1);
  const finish = trackInquiry("inquiry_submit", { surface: "contact" }, "ATS");
  localStorage.setItem("cookie-consent", "rejected");
  act(() => { window.dispatchEvent(new StorageEvent("storage", { key: "cookie-consent" })); });
  finish?.(true);
  clickLink("tel:+12345678");
  expect(node.querySelector("[data-script]")).toBeNull();
  expect(tag.mock.calls.filter(([type]) => type === "event").map((call) => call[1])).toEqual(["inquiry_submit"]);
});

it("never starts analytics on rejection or when browser storage is blocked", () => {
  render();
  act(() => { node.querySelector("button")!.click(); });
  expect(cookieConsent()).toBe("rejected");
  trackConfigurator("configurator_start", { flow: "help" });
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
  act(() => { chooseConsent("accepted"); });
  clickLink("https://wa.me/12345678?text=private");
  expect(node.querySelector("[data-script]")).toBeNull();
  expect(tag).not.toHaveBeenCalled();
});

it("reports only the contact channel, never the actual URL, personal fields, query, fragment or referrer search", () => {
  localStorage.setItem("cookie-consent", "accepted");
  history.replaceState({}, "", "/ru/products/ac-mcb?product=private#12345678");
  jest.spyOn(document, "referrer", "get").mockReturnValue("https://www.google.com/search?q=secret");
  render();
  clickLink("https://wa.me/12345678?text=private");
  clickLink("mailto:private@example.invalid?subject=secret");
  clickLink("tel:+12345678");
  clickLink("https://wa.me.example.invalid/?text=secret");
  const clicks = tag.mock.calls.filter(([type]) => type === "event");
  expect(clicks).toHaveLength(3);
  for (const [index, channel] of ["whatsapp", "email", "phone"].entries()) {
    expect(clicks[index]).toEqual(["event", "contact_click", expect.objectContaining({
      contact_channel: channel, site_language: "ru", source_path: "/products/ac-mcb",
      page_location: "https://www.tpkele.com/ru/products/ac-mcb", page_referrer: "https://www.google.com/",
    })]);
  }
  expect(JSON.stringify(tag.mock.calls)).not.toMatch(/secret|private|12345678|wa\.me|mailto:|tel:|@|\?|#/);
});

it("does not expose arbitrary dynamic paths, configurator sources or user-supplied labels", () => {
  localStorage.setItem("cookie-consent", "accepted");
  history.replaceState({}, "", "/blog/preview/12345678?from=secret");
  render();
  const finish = trackInquiry("inquiry_submit", { surface: "contact", intent: "secret" }, "private@example.invalid");
  history.replaceState({}, "", "/about");
  finish?.(true);
  trackConfigurator("configurator_start", { flow: "ac", source: "private@example.invalid", notes: "secret" });
  expect(tag).toHaveBeenCalledWith("event", "generate_lead", expect.objectContaining({
    source_path: "/blog/article", inquiry_intent: "general", product_code: "other",
  }));
  expect(tag).toHaveBeenCalledWith("event", "configurator_start", expect.objectContaining({ source: "/other", flow: "ac" }));
  expect(JSON.stringify(tag.mock.calls)).not.toMatch(/secret|private|12345678|@/);
});

it.each([
  ["/blog/complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips", "Solar DC Protection", "solar-dc-protection"],
  ["/blog/how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems", "DC SPD", "dc-spd"],
  ["/blog/ac-miniature-circuit-breaker-mcb-technical-guide-to-ratings-curves-selection-202", "AC SPD", "ac-spd"],
  ["/resources/standards-database/iec-61643-12", "SPD", "spd"],
  ["/resources/standards-database/iec-62053-21", "Energy Meter", "energy-meter"],
])("recognises the public source %s without copying the query", (path, product, code) => {
  localStorage.setItem("cookie-consent", "accepted");
  history.replaceState({}, "", path + "?subject=private");
  render();
  trackInquiry("inquiry_open", { surface: "modal", intent: "quote" }, product);
  expect(tag).toHaveBeenCalledWith("event", "inquiry_open", expect.objectContaining({
    source_path: path, product_code: code, page_location: "https://www.tpkele.com" + path,
  }));
  expect(JSON.stringify(tag.mock.calls)).not.toContain("private");
});

it("updates page defaults for published articles without a second configuration or arbitrary slugs", () => {
  localStorage.setItem("cookie-consent", "accepted");
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  document.head.append(canonical);
  try {
    for (const path of ["/blog/product-guide-a", "/blog/product-guide-b", "/blog/account-12345678"]) {
      canonical.href = "https://www.tpkele.com" + path;
      history.replaceState({}, "", path + "?email=private");
      render();
    }
    for (const path of ["/blog/product-guide-a", "/blog/product-guide-b"]) {
      expect(tag).toHaveBeenCalledWith("set", expect.objectContaining({ source_path: path }));
    }
    expect(tag.mock.calls.filter(([type]) => type === "config")).toHaveLength(1);
    expect(JSON.stringify(tag.mock.calls)).not.toMatch(/private|12345678/);
  } finally {
    canonical.remove();
  }
});
