/** @jest-environment jsdom */

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { CookieConsent } from "@/components/CookieConsent";
import { InquiryModal } from "@/components/InquiryModal";
import { OptionsGrid } from "@/app/[locale]/products/ac-mcb/OptionsGrid";
import CategoryPage from "@/app/[locale]/products/category/[slug]/page";
import { enclosureHub, enclosureSeries } from "@/data/enclosures";
import { boxTypes } from "@/data/distribution-boxes";
import { chooseConsent, cookieConsent, trackInquiry } from "@/lib/inquiry-analytics";
import { track as trackConfigurator } from "@/components/box-configurator/model";

// Never insert a real script or allow a link to navigate in these tests.
jest.mock("next/script", () => () => require("react").createElement("span", { "data-script": "ga" }));
jest.mock("next/navigation", () => ({ usePathname: () => window.location.pathname }));
jest.mock("next-intl", () => ({ useLocale: () => "en", useTranslations: () => (key: string) => key }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next/image", () => () => null);
jest.mock("@/components/CategoryProductGrid", () => ({ CategoryProductGrid: () => null }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("../src/components/CookieConsent.module.css", () => ({}));

const tag = jest.fn();
const request = jest.fn<typeof fetch>();
let node: HTMLDivElement;
let root: Root;

beforeEach(() => {
  localStorage.clear();
  tag.mockReset();
  request.mockReset().mockRejectedValue(new Error("offline test"));
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true, gtag: tag, fetch: request });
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

function render(child?: React.ReactNode) {
  act(() => root.render(
    <React.StrictMode>
      <GoogleAnalytics />
      <CookieConsent />
      <input name="draft" />
      {child}
    </React.StrictMode>,
  ));
}

const events = () => tag.mock.calls.filter(([type]) => type === "event");

it("describes the catalog form as a request and preserves its category", async () => {
  localStorage.setItem("cookie-consent", "accepted");
  render(await CategoryPage({ params: Promise.resolve({ locale: "en", slug: "mccb" }), searchParams: Promise.resolve({}) }));
  const button = node.querySelector<HTMLButtonElement>('.category-hero button[aria-label="requestCatalog"]')!;
  act(() => button.click());
  expect(document.querySelector<HTMLSelectElement>('.inquiry-modal select[name="product"]')?.value).toBe("MCCB");
  expect(events()).toEqual([["event", "inquiry_open", expect.objectContaining({
    inquiry_intent: "catalog", product_code: "mccb",
  })]]);
});

it.each([1, 2, 3, 4])("preselects a single catalog entry for the %iP AC MCB card", (poles) => {
  localStorage.setItem("cookie-consent", "accepted");
  render(<OptionsGrid />);
  act(() => node.querySelectorAll<HTMLButtonElement>(".cb-option-card")[poles - 1].click());
  const select = document.querySelector<HTMLSelectElement>('.inquiry-modal select[name="product"]')!;
  expect(select.value).toBe(`AC MCB ${poles}P`);
  expect(Array.from(select.options, option => option.value)).not.toContain(`${poles}P AC MCB`);
  expect(events()[0][2]).toMatchObject({ inquiry_intent: "quote", product_code: `ac-mcb-${poles}p` });
});

it.each(["en", "ru"] as const)("recognises %s enclosure and box labels using only public codes", (locale) => {
  localStorage.setItem("cookie-consent", "accepted");
  for (const { slug, label } of [
    { slug: "enclosures", label: enclosureHub[locale].label },
    ...enclosureSeries.map(s => ({ slug: s.slug, label: s.name[locale] })),
    ...boxTypes.map(b => ({ slug: b.slug, label: b.content[locale].label })),
  ]) {
    const path = "/products/" + slug;
    history.replaceState({}, "", (locale === "ru" ? "/ru" : "") + path + "?email=private");
    trackInquiry("inquiry_open", { surface: "modal", intent: "quote" }, label);
    expect(tag).toHaveBeenLastCalledWith("event", "inquiry_open", expect.objectContaining({
      source_path: path, product_code: slug, site_language: locale,
    }));
  }
  expect(JSON.stringify(events())).not.toMatch(/private|@/);
});

it("separates opening, first edit, WhatsApp, retries and one explicitly confirmed lead", async () => {
  localStorage.setItem("cookie-consent", "accepted");
  render(<InquiryModal triggerLabel="Open" product="DC MCB" intent="quote" initialMessage="Private draft" />);
  act(() => node.querySelector("button")!.click());
  const form = document.querySelector<HTMLFormElement>(".inquiry-modal form")!;
  const name = form.querySelector<HTMLInputElement>("[name=name]")!;
  const email = form.querySelector<HTMLInputElement>("[name=email]")!;
  const whatsapp = form.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]')!;
  whatsapp.onclick = (e) => e.preventDefault();
  const edit = (field: HTMLInputElement) => field.dispatchEvent(new Event("input", { bubbles: true }));
  const names = () => events().map((call) => call[1]);
  name.focus();
  expect(names()).toEqual(["inquiry_open"]);
  act(() => {
    name.value = "Private buyer";
    edit(name);
    edit(name);
    whatsapp.click();
    form.requestSubmit(); // missing email
  });
  expect(request).not.toHaveBeenCalled();
  expect(names()).toEqual(["inquiry_open", "inquiry_start", "contact_click"]);
  expect(events()[2][2]).toMatchObject({ contact_channel: "whatsapp" });
  request.mockResolvedValueOnce({ ok: true, json: async () => ({ ok: false }) } as Response);
  await act(async () => {
    email.value = "private@example.invalid";
    edit(email);
    form.requestSubmit();
  });
  let confirm!: (response: Response) => void;
  request.mockImplementationOnce(() => new Promise((resolve) => { confirm = resolve; }));
  act(() => { edit(name); form.requestSubmit(); form.requestSubmit(); });
  expect(request).toHaveBeenCalledTimes(2);
  expect(names()).toEqual([
    "inquiry_open", "inquiry_start", "contact_click", "inquiry_submit", "inquiry_error", "inquiry_submit",
  ]);
  await act(async () => { confirm({ ok: true, json: async () => ({ ok: true }) } as Response); });
  expect(names().slice(6)).toEqual(["generate_lead"]);
  expect(name.value).toBe("");
  for (const call of events()) {
    expect(call[2]).toMatchObject({ inquiry_surface: "modal", inquiry_intent: "quote", product_code: "dc-mcb" });
  }
  expect(JSON.stringify(events())).not.toMatch(/private|example\.invalid|wa\.me|@/i);
  act(() => { name.value = "Next buyer"; edit(name); });
  expect(names().slice(7)).toEqual(["inquiry_start"]);
});

it.each([
  ["contact", "lead-form", "other"],
  ["configurator", "", "distribution-boxes"],
  ["trade_support", "bts-form-shell", "other"],
])("counts just the first consented edit in %s and ignores unrelated fields", (surface, className, code) => {
  render(
    <form className={className} data-configurator={surface === "configurator" ? "" : undefined}>
      <input name="product" defaultValue="Private custom product" />
      <textarea defaultValue="Private notes" />
    </form>,
  );
  const edit = (selector: string) => {
    node.querySelector(selector)!.dispatchEvent(new Event("input", { bubbles: true }));
  };
  act(() => { edit("textarea"); chooseConsent("rejected"); });
  act(() => { edit("textarea"); chooseConsent("accepted"); });
  act(() => { edit("[name=draft]"); });
  expect(events()).toEqual([]);
  act(() => { edit("textarea"); edit("[name=product]"); });
  expect(events()).toEqual([["event", "inquiry_start", expect.objectContaining({
    inquiry_surface: surface, product_code: code,
  })]]);
  expect(JSON.stringify(events())).not.toMatch(/private/i);
});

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

it.each([
  ["www.enfsolar.com", "https://www.enfsolar.com/"],
  ["www.enf.com.cn", "https://www.enf.com.cn/"],
  ["thepvindex.com", "https://thepvindex.com/"],
  ["www.enfsolar.com.example.org", ""],
  ["solarpage.org", ""],
])("keeps only approved industry hosts in consented contact events (%s)", (host, expected) => {
  localStorage.setItem("cookie-consent", "accepted");
  jest.spyOn(document, "referrer", "get").mockReturnValue(`https://${host}/private?token=secret#phone`);
  render();
  clickLink("mailto:private@example.invalid");
  expect(tag).toHaveBeenCalledWith("event", "contact_click", expect.objectContaining({ page_referrer: expected }));
  expect(JSON.stringify(tag.mock.calls)).not.toMatch(/secret|private|#phone/);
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
  ["/products/rcbo-australia-new-zealand", "1P+N 18mm Type A RCBO", "1pn-rcbo"],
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
