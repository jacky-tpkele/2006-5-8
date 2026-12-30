/** @jest-environment jsdom */

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import MongoliaProjectCase from "@/components/projects/MongoliaProjectCase";
import ProjectsLanding from "@/components/projects/ProjectsLanding";
import BuyerTradeSupport from "@/app/[locale]/resources/buyer-support/components/BuyerTradeSupport";
import { catalogUploadHref, uploadLabels } from "@/lib/catalog-upload";
import { getProducts } from "@/lib/i18n";
import { trackInquiryStart } from "@/lib/inquiry-analytics";

let mockLocale = "en";
jest.mock("next-intl", () => ({ useLocale: () => mockLocale }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next/image", () => () => null);
jest.mock("../src/components/projects/projects.module.css", () => ({}));

const request = jest.fn<typeof fetch>();
let node: HTMLDivElement;
let root: Root;

beforeEach(() => {
  mockLocale = "en";
  request.mockReset().mockRejectedValue(new Error("Offline test"));
  Object.assign(globalThis, {
    React,
    IS_REACT_ACT_ENVIRONMENT: true,
    fetch: request,
    IntersectionObserver: class { observe() {} disconnect() {} },
  });
  node = document.createElement("div");
  document.body.appendChild(node);
  root = createRoot(node);
});

afterEach(() => {
  act(() => root.unmount());
  node.remove();
  localStorage.clear();
  Reflect.deleteProperty(window, "gtag");
});

function openForm(path: string) {
  window.history.replaceState(null, "", path);
  act(() => root.render(<BuyerTradeSupport uploadLabels={uploadLabels(mockLocale)} />));
  return node.querySelector("form")!;
}

function choose(...files: File[]) {
  const picker = node.querySelector<HTMLInputElement>('#upload input[type="file"]')!;
  Object.defineProperty(picker, "files", { value: files, configurable: true });
  act(() => { picker.dispatchEvent(new Event("change", { bubbles: true })); });
}

function selectValue(select: HTMLSelectElement, value: string) {
  act(() => {
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
  expect(select.value).toBe(value);
}

it.each(["en", "ru"])("preserves order codes in the %s buyer form, including conditional options", async locale => {
  mockLocale = locale;
  const form = openForm("/resources/buyer-support#upload-ats-panel");
  const buttons = node.querySelectorAll<HTMLButtonElement>("#customization .bts-select-btn, #documents .bts-select-btn");
  expect(buttons.length).toBe(12);
  act(() => buttons.forEach(button => button.click()));
  const options = Array.from(node.querySelectorAll<HTMLSelectElement>(".bts-conditional select"));
  const codes = ["Full-color printing", "Blister-style pack", "Retail display", "Preferential tariff / FTA review"];
  expect(options).toHaveLength(codes.length);
  options.forEach((select, i) => selectValue(select, codes[i]));
  for (const id of ["trade", "payment", "shipping"]) {
    for (const button of Array.from(node.querySelectorAll<HTMLButtonElement>("#" + id + " .bts-select-btn"))) {
      act(() => button.click());
      if (locale === "ru") {
        expect(button.textContent).toBe("Выбрано");
        expect(node.querySelector(".bts-review")!.textContent).not.toMatch(/[a-z]{3,}/);
      }
    }
  }
  if (locale === "ru") {
    const text = Array.from(node.querySelectorAll("#customization, #documents, #trade, #payment, #shipping, #leadtime"))
      .map(section => section.textContent).join(" ");
    expect(text).not.toMatch(/[a-z]{3,}|\(EN\)/);
    expect(options.map(select => select.selectedOptions[0].textContent)).toEqual([
      "Полноцветная печать", "Блистерная упаковка", "Выкладка в магазине", "Льготы по пошлине",
    ]);
    expect(node.textContent).not.toMatch(/на английском языке|\(EN\)/);
  }
  for (const name of ["company", "contactName", "country", "contact", "qty"]) {
    form.querySelector<HTMLInputElement>('[name="' + name + '"]')!.value = "Example";
  }
  expect(request).not.toHaveBeenCalled();
  request.mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true, reference: "LOCAL" }) } as Response);
  await act(async () => { form.requestSubmit(); });
  expect(request).toHaveBeenCalledTimes(1);
  const body = request.mock.calls[0][1]!.body as FormData;
  const requirements = JSON.parse(String(body.get("requirements")));
  expect(requirements).toMatchObject({
    paperBox: { printType: codes[0] }, plasticPack: { style: codes[1], purpose: codes[2] }, origin: { purpose: codes[3] },
    tradeTerm: "DDP - Subject to feasibility", paymentPreference: "Other payment arrangement - Please discuss",
    shippingMethod: "Sea Freight FCL",
  });
  expect(requirements.customization).toContain("Custom paper box packaging");
  expect(requirements.documents).toContain("Certificate of Origin");
  expect(form.querySelector('[role="status"]')!.textContent).toContain(locale === "ru" ? "Запрос получен" : "Request received");
});

it.each([
  ["no", "unknown", "no", "Нужна рекомендация"],
  ["yes", "sea", "no", "FCA"],
  ["yes", "air", "no", "FCA"],
  ["no", "sea", "yes", "CIF"],
  ["no", "air", "yes", "DAP"],
])("shows the Russian recommendation for %s / %s / %s", (forwarder, mode, freight, expected) => {
  mockLocale = "ru";
  openForm("/resources/buyer-support");
  act(() => node.querySelector<HTMLButtonElement>("#trade [aria-expanded]")!.click());
  const fields = node.querySelectorAll<HTMLSelectElement>(".bts-helper select");
  [forwarder, mode, freight].forEach((value, i) => selectValue(fields[i], value));
  act(() => node.querySelector<HTMLButtonElement>(".bts-helper button")!.click());
  expect(node.querySelector(".bts-helper-result")!.textContent).toContain(expected);
  expect(node.querySelector(".bts-helper")!.textContent).not.toMatch(/[a-z]{3,}/);
  expect(node.querySelector(".bts-review")!.textContent).toContain(expected);
  expect(request).not.toHaveBeenCalled();
});

it.each(["en", "ru"])("links each %s catalog entry to a native upload anchor without extra query URLs", (locale) => {
  mockLocale = locale;
  openForm("/resources/buyer-support#upload");
  const labels = uploadLabels(locale);
  for (const { slug, name } of getProducts(locale)) {
    expect(labels[slug]).toBe(name);
  }
  for (const slug of Object.keys(labels)) {
    const href = catalogUploadHref(slug);
    expect(href).toBe("/resources/buyer-support#upload-" + slug);
    expect(document.getElementById(href.split("#")[1])?.closest("section")?.id).toBe("upload");
  }
  expect(request).not.toHaveBeenCalled();
});

it.each([
  ["en", "stats-05"], ["ru", "stats-05"], ["en", "mcb-manufacturer"], ["ru", "ats-manufacturer"],
  ["ru", "distribution-boxes"], ["ru", "ac-distribution-box"], ["ru", "ats-panel"],
])("prefills the editable %s product for %s without submitting or sending the hash to analytics", (locale, slug) => {
  mockLocale = locale;
  const gtag = jest.fn();
  Object.assign(window, { gtag });
  localStorage.setItem("cookie-consent", "accepted");
  const form = openForm(catalogUploadHref(slug));
  const product = form.querySelector<HTMLInputElement>('[name="product"]')!;
  expect(product.value).toBe(uploadLabels(locale)[slug]);
  expect(product.value).toMatch(locale === "ru" ? /[А-Яа-я]/ : /STATS|MCB/);
  expect(new FormData(form).get("notes")).toBe("");
  expect(node.querySelector('#upload a[href="#request"]')).not.toBeNull();
  expect(gtag).not.toHaveBeenCalled();
  form.addEventListener("input", trackInquiryStart, { once: true });
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(product, "Private change");
    product.dispatchEvent(new Event("input", { bubbles: true }));
  });
  act(() => {
    history.replaceState(null, "", "#upload-ac-mcb-2p");
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
  expect(new FormData(form).get("product")).toBe("Private change");
  expect(request).not.toHaveBeenCalled();
  expect(gtag).toHaveBeenCalledWith("event", "inquiry_start", expect.objectContaining({
    source_path: "/resources/buyer-support", product_code: "other",
  }));
  expect(JSON.stringify(gtag.mock.calls)).not.toMatch(/Private|#upload/);
});

it("switches catalog targets until the buyer deliberately edits or clears the model", () => {
  const form = openForm(catalogUploadHref("stats-05"));
  const product = form.querySelector<HTMLInputElement>('[name="product"]')!;
  function navigate(hash: string) {
    history.replaceState(null, "", hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
  act(() => navigate("#upload-ats-manufacturer"));
  expect(product.value).toBe("ATS");
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(product, "");
    product.dispatchEvent(new Event("input", { bubbles: true }));
  });
  act(() => navigate("#upload-stats-05"));
  expect(product.value).toBe("");
});

it.each(["__proto__", "constructor", "unknown-model", "private@example.invalid", "stats-05%20secret", "stats-05&notes=secret"])(
  "discards unknown or edited catalog fragments (%s)", (id) => {
    expect(catalogUploadHref(id)).toBe("/resources/buyer-support#upload");
    const form = openForm("/resources/buyer-support#upload-" + id);
    expect(new FormData(form).get("product")).toBe("");
    expect(new FormData(form).get("notes")).toBe("");
  },
);

it.each(["en", "ru"])("takes %s project visitors to a real upload control and editable inquiry", async (locale) => {
  mockLocale = locale;
  act(() => root.render(<MongoliaProjectCase locale={locale} />));
  const link = node.querySelector<HTMLAnchorElement>('#inquiry a[href*="buyer-support"]')!;
  expect(link.hash).toBe("#upload");
  expect(link.pathname).toBe("/resources/buyer-support");
  expect(node.querySelector('#inquiry a[href*="/distribution-boxes/configurator"]')).not.toBeNull();
  const form = openForm(link.href);
  expect(node.querySelector(location.hash)?.querySelector("input[type=file]")).not.toBeNull();
  expect(new FormData(form).get("product")).toMatch(locale === "en" ? /distribution box/i : /щит/);
  expect(new FormData(form).get("notes")).toMatch(locale === "en" ? /Mongolia/ : /Монголии/);
  expect(node.textContent).not.toMatch(/CRM|webhook/i);
  const product = form.querySelector<HTMLInputElement>('[name="product"]')!;
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(product, "2 DC boxes");
    product.dispatchEvent(new Event("input", { bubbles: true }));
  });
  for (const name of ["company", "contactName", "country", "contact", "qty"]) {
    form.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value = "Example";
  }
  choose(new File(["diagram"], "diagram.pdf"), new File(["parts"], "parts.xlsx"));
  expect(request).not.toHaveBeenCalled();
  await act(async () => { form.requestSubmit(); });
  expect(request).toHaveBeenCalledTimes(1);
  expect(request.mock.calls[0][0]).toBe("/api/trade-support");
  const body = request.mock.calls[0][1]!.body as FormData;
  expect(body.getAll("files").map((f) => (f as File).name)).toEqual(["diagram.pdf", "parts.xlsx"]);
  expect(body.get("product")).toBe("2 DC boxes");
  expect(body.get("notes")).toMatch(locale === "en" ? /Mongolia/ : /Монголии/);
  expect(node.querySelectorAll(".bts-file-row")).toHaveLength(2);
  expect(form.querySelector("[role=alert]")).not.toBeNull();
});

it.each([true, false])("counts an upload inquiry only after an explicit confirmation (%s)", async (ok) => {
  const gtag = jest.fn();
  Object.assign(window, { gtag });
  localStorage.setItem("cookie-consent", "accepted");
  const form = openForm("/resources/buyer-support?from=mongolia-ulaanbaatar-battery-storage#upload");
  expect(node.querySelector('#upload a[href="mailto:jacky@tpkele.com"]')).not.toBeNull();
  choose(new File(["test only"], "private-example.pdf"));
  for (const name of ["company", "contactName", "country", "contact", "qty"]) {
    form.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value = "Example";
  }
  expect(form.checkValidity()).toBe(true);
  request.mockResolvedValueOnce({ ok: true, json: async () => ({ ok }) } as Response);
  await act(async () => { form.requestSubmit(); });
  expect(gtag.mock.calls.map((args) => args[1])).toEqual(["inquiry_submit", ok ? "generate_lead" : "inquiry_error"]);
  expect(JSON.stringify(gtag.mock.calls)).not.toMatch(/private-example|Example/);
  expect(!!form.querySelector(".bts-success")).toBe(ok);
});

it("keeps procurement separate from the Mongolia case and sets a general topic from the project list", () => {
  act(() => root.render(<ProjectsLanding locale="en" />));
  expect(node.textContent).toContain("Procurement Brief");
  expect(node.textContent).not.toMatch(/route structure|WHAT A PROJECT PAGE SHOULD SHOW/);
  const link = node.querySelector<HTMLAnchorElement>('#inquiry a[href*="buyer-support"]')!;
  const form = openForm(link.href);
  expect(new FormData(form).get("product")).toBe("");
  expect(new FormData(form).get("notes")).toContain("project references");
});

it.each(["", "?from=other&notes=foo&product=bar", "?from=projects&from=another", "?from=__proto__"])(
  "does not copy arbitrary query parameters into buyer fields (%s)", (search) => {
    const values = new FormData(openForm("/resources/buyer-support" + search));
    expect(values.get("notes")).toBe("");
    expect(values.get("product")).toBe("");
  },
);

it("keeps accepted files, rejects empty, unsupported and excess files, and allows same-name files to be removed separately", () => {
  const form = openForm("/resources/buyer-support#upload");
  const file = (name: string, size = 1) => new File([new Uint8Array(size)], name);
  const submit = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const mb = 1024 * 1024;
  choose(file("drawing.PDF", mb));
  for (const invalid of [file("empty.jpg", 0), file("part.dwg"), file("big.pdf", mb + 1)]) {
    choose(invalid);
    expect(node.querySelector("#upload [role=alert]")).not.toBeNull();
    expect(submit.disabled).toBe(true);
    expect(node.querySelectorAll(".bts-file-row")).toHaveLength(1);
  }
  choose(file("drawing.PDF", mb), file("logo.webp", mb));
  expect(submit.disabled).toBe(false);
  expect(node.querySelectorAll(".bts-file-row")).toHaveLength(3);
  choose(file("fourth.png"));
  expect(node.querySelector("#upload [role=alert]")?.textContent).toContain("up to 3");
  expect(submit.disabled).toBe(true);
  act(() => node.querySelector<HTMLButtonElement>(".bts-file-row button")!.click());
  expect(node.querySelectorAll(".bts-file-row")).toHaveLength(2);
  expect(node.querySelector(".bts-file-row strong")?.textContent).toBe("drawing.PDF");
  expect(submit.disabled).toBe(false);
  expect(request).not.toHaveBeenCalled();
});
