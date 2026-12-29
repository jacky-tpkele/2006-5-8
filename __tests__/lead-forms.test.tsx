/** @jest-environment jsdom */

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import { randomUUID } from "node:crypto";
import { LeadForm } from "@/components/LeadForm";
import { getProduct } from "@/lib/i18n";
import { oemRequest } from "@/data/model-oem";
import { ModelDocuments } from "@/components/ModelDocuments";
import { InquiryModal } from "@/components/InquiryModal";
import { VoltageProtectorComparison } from "@/app/[locale]/products/category/[slug]/VoltageProtectorComparison";
import { ContactPanel } from "@/components/box-configurator/ContactPanel";
import { copy } from "@/components/box-configurator/copy";
import { newLine } from "@/components/box-configurator/model";

jest.mock("../src/components/box-configurator/configurator.module.css", () => ({}));
jest.mock("../src/app/[locale]/products/category/[slug]/VoltageProtectorComparison.module.css", () => ({}));
jest.mock("@/components/CatalogueImage", () => ({ CatalogueImage: () => null }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
let mockLocale = "en";
jest.mock("next-intl", () => ({
  useLocale: () => mockLocale,
  useTranslations: (section?: string) => (key: string, params: Record<string, string> = {}) => {
    const messages = mockLocale === "ru" ? require("../messages/ru.json") : require("../messages/en.json");
    const path = section ? section + "." + key : key;
    const text: string = path.split(".").reduce((obj, field) => obj[field], messages);
    return text.replace(/\{(\w+)\}/g, (_, name) => params[name]);
  },
}));

const submitRequest = jest.fn<typeof fetch>();
const track = jest.fn();
const receipt = (ok: boolean, body: unknown) => ({ ok, json: async () => body }) as Response;
let root: Root;
let node: HTMLDivElement;

beforeEach(() => {
  localStorage.clear();
  mockLocale = "en";
  submitRequest.mockReset().mockRejectedValue(new Error("offline"));
  track.mockReset();
  // The project's Jest configuration uses the classic JSX runtime.
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true, fetch: submitRequest, gtag: track });
  if (!crypto.randomUUID) Object.assign(crypto, { randomUUID });
  node = document.createElement("div");
  document.body.appendChild(node);
  root = createRoot(node);
});

afterEach(() => {
  act(() => root.unmount());
  localStorage.clear();
  node.remove();
});

function renderForm(element: React.ReactNode) {
  act(() => root.render(element));
  const form = node.querySelector("form")!;
  form.querySelector<HTMLInputElement>("[name=name]")!.value = "Example";
  form.querySelector<HTMLInputElement>("[name=email]")!.value = "buyer@example.invalid";
  return form;
}

function submit(form: HTMLFormElement) {
  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

it.each(["en", "ru"])("updates only untouched OEM drafts when the %s buyer changes model", lang => {
  mockLocale = lang;
  const ru = lang === "ru";
  const name = getProduct("wifi-smart-mcb-2p", lang)!.name;
  act(() => root.render(<InquiryModal triggerLabel="OEM" product={name} {...oemRequest("wifi-smart-mcb-2p", ru)} />));
  act(() => node.querySelector("button")!.click());
  const form = document.querySelector<HTMLFormElement>('[role="dialog"] form')!;
  const model = form.querySelector("select")!;
  const message = form.querySelector("textarea")!;
  const change = (next: string) => act(() => {
    model.value = next;
    model.dispatchEvent(new Event("change", { bubbles: true }));
  });
  expect(form.dataset.inquiryIntent).toBe("quote");
  expect(new FormData(form).get("subject")).toBe(oemRequest("wifi-smart-mcb-2p", ru).initialSubject + " — " + name);
  expect(message.value).toContain(ru ? "Число реле" : "Relay option");
  const ac = getProduct("ac-mcb-1p", lang)!.name;
  change(ac);
  expect(message.value).toContain(ru ? "кА" : "kA");
  expect(message.value).not.toContain(ru ? "Число реле" : "Relay option");
  expect(new FormData(form).get("subject")).toContain(ac);
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(message, "My own specification");
    message.dispatchEvent(new Event("input", { bubbles: true }));
  });
  change(name);
  expect(message.value).toBe("My own specification");
  expect(submitRequest).not.toHaveBeenCalled();
});

it.each(["Россия", "Казахстан", "Узбекистан"])("keeps the destination and avoids stale model text in a Russian request for %s", async country => {
  mockLocale = "ru";
  const preset = getProduct("pn2-va2", "ru")!.name;
  const next = getProduct("ats-st-2p", "ru")!.name;
  const form = renderForm(<LeadForm initialProduct={preset} initialIntent="quote" initialMessage="Цена PN2-VA2" />);
  const select = form.querySelector("select")!;
  expect(Array.from(select.options).filter(o => o.text.includes("PN2-VA2"))).toHaveLength(1);
  const change = (name: string) => act(() => {
    select.value = name;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
  const field = form.querySelector("textarea")!;
  change(next);
  expect(new FormData(form).get("subject")).toBe("Запрос цены на " + next);
  expect(field.value).not.toContain("PN2-VA2");
  expect(field.value).toContain("Страна и город поставки");
  const note = "Прошу рассчитать цену партии. Количество 100 шт. " + country;
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(field, note);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  change(preset);
  expect(field.value).toBe(note);
  expect(decodeURIComponent(form.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]')!.href)).not.toContain(country);
  await act(async () => { submit(form); });
  expect(JSON.parse(String(submitRequest.mock.calls[0][1]?.body))).toMatchObject({ product: preset, message: note });
  expect(field.value).toBe(note);
  expect(JSON.stringify(track.mock.calls)).not.toContain(country);
});

it.each(["en", "ru"])("retains a specific %s quote trigger without pinning its model to the editable dialog", lang => {
  mockLocale = lang;
  const model = getProduct("pn2-va2", lang)!;
  const next = getProduct("ats-st-2p", lang)!.name;
  act(() => root.render(<VoltageProtectorComparison items={[model]} ru={lang === "ru"} />));
  const trigger = node.querySelector("button")!;
  expect(trigger.getAttribute("aria-label")).toContain("PN2-VA2");
  act(() => trigger.click());
  const dialog = document.querySelector('[role="dialog"]')!;
  const select = dialog.querySelector("select")!;
  expect(select.value).toBe(model.name);
  act(() => {
    select.value = next;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
  expect(dialog.querySelector("h2")!.textContent).not.toContain("PN2-VA2");
  expect(dialog.getAttribute("aria-label")).toBe(dialog.querySelector("h2")!.textContent);
  expect(new FormData(dialog.querySelector("form")!).get("subject")).toContain(next);
  expect(submitRequest).not.toHaveBeenCalled();
});

it("uses a Russian category name for quotation subjects and WhatsApp", () => {
  mockLocale = "ru";
  const form = renderForm(<LeadForm initialProduct="Voltage Protector" initialIntent="quote" />);
  expect(new FormData(form).get("product")).toBe("Реле напряжения");
  const target = new URL(form.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]')!.href);
  expect(target.searchParams.get("text")).toContain("Реле напряжения");
  expect(target.searchParams.get("text")).not.toContain("Voltage Protector");
});

it.each(["en", "ru"])("uses the selected model once in the %s document request subject", (lang) => {
  mockLocale = lang;
  const name = "1P+N 18mm RCBO 6kA";
  act(() => root.render(<ModelDocuments family="RCBO" name={name} ru={lang === "ru"} />));
  act(() => node.querySelector("button")!.click());
  const form = document.querySelector<HTMLFormElement>('[role="dialog"] form')!;
  const data = new FormData(form);
  expect(data.get("product")).toBe(name);
  expect(data.get("subject")).toBe((lang === "ru" ? "Запрос документов на модель" : "Request model documents") + " — " + name);
  expect(data.get("message")).toContain(name);
});

it.each(["AC MCB", "DC MCB", "Smart Wi-Fi MCB", "RCBO Australia NZ", "AC MCB 1P"])(
  "preserves %s in the product selector and submitted quotation",
  async (product) => {
    const form = renderForm(<LeadForm initialProduct={product} initialIntent="quote" />);
    expect(new FormData(form).get("product")).toBe(product);
    await act(async () => { submit(form); });
    expect(JSON.parse(String(submitRequest.mock.calls[0][1]?.body))).toMatchObject({
      product, subject: "Quotation request for " + product,
    });
  },
);

it.each([
  ["en", "datasheet", "Get Datasheet"],
  ["ru", "catalog", "Запросить каталог"],
  ["ru", "technical", "Задать технический вопрос"],
  ["en", "factory", "Request Factory Profile"],
])("uses a localised %s subject for %s", (language, intent, title) => {
  mockLocale = language;
  const form = renderForm(<LeadForm initialProduct="AC MCB" initialIntent={intent} />);
  expect(new FormData(form).get("subject")).toBe(title + " — AC MCB");
});

it("keeps the document reference in WhatsApp without copying the buyer's message", () => {
  const request = "Document request for IEC 60947-2";
  act(() => root.render(
    <InquiryModal triggerLabel="Documents" intent="technical" initialSubject={request} initialMessage="Private project notes" />
  ));
  act(() => node.querySelector("button")!.click());
  const form = document.querySelector<HTMLFormElement>('[role="dialog"] form')!;
  expect(new FormData(form).get("subject")).toBe(request);
  const whatsapp = new URL(form.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]')!.href);
  expect(whatsapp.searchParams.get("text")).toContain(request);
  expect(whatsapp.searchParams.get("text")).not.toContain("Private project notes");
});

it("blocks double submission, preserves a failed draft, and reuses the ID only for identical retries", async () => {
  localStorage.setItem("cookie-consent", "accepted");
  const form = renderForm(<LeadForm initialProduct="AC MCB" />);
  const message = form.querySelector("textarea")!;
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  message.value = "Please quote 800 pieces";
  let finish!: (result: Response) => void;
  submitRequest.mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }));
  act(() => { submit(form); submit(form); });
  expect(submitRequest).toHaveBeenCalledTimes(1);
  expect(button.disabled).toBe(true);
  await act(async () => { finish(receipt(true, { ok: false })); });
  expect(message.value).toBe("Please quote 800 pieces");
  expect(button.disabled).toBe(false);
  const key = (index: number) => (submitRequest.mock.calls[index][1]?.headers as Record<string, string>)["Idempotency-Key"];
  expect(form.querySelector("[role=alert]")?.textContent).toContain(key(0));
  expect(form.querySelector('a[href^="mailto:"]')?.getAttribute("href")).toContain(key(0));
  expect(form.querySelector('a[href^="https://wa.me/"]')?.getAttribute("href")).toContain(key(0));
  await act(async () => { submit(form); }); // network error
  expect(key(1)).toBe(key(0));
  expect(new FormData(form).get("name")).toBe("Example");
  message.value = "Please quote 900 pieces";
  submitRequest.mockResolvedValueOnce(receipt(true, { ok: true }));
  await act(async () => { submit(form); });
  expect(key(2)).not.toBe(key(1));
  expect(new FormData(form).get("name")).toBe("");
  expect(form.querySelector("[role=status]")?.textContent).toContain("received");
  expect(track.mock.calls.map((call) => call[1])).toEqual([
    "inquiry_submit", "inquiry_error", "inquiry_submit", "inquiry_error", "inquiry_submit", "generate_lead",
  ]);
  expect(JSON.stringify(track.mock.calls)).not.toMatch(/Example|buyer@|Please quote|800 pieces|900 pieces/);
  expect(JSON.stringify(track.mock.calls)).not.toContain(key(0));
});

it("returns control to the buyer after a browser timeout and retains the draft", async () => {
  jest.useFakeTimers();
  try {
    const form = renderForm(<LeadForm />);
    submitRequest.mockImplementationOnce((_, options) => new Promise((_, reject) => {
      options?.signal?.addEventListener("abort", () => reject(new Error("timed out")));
    }));
    act(() => { submit(form); });
    await act(async () => { jest.advanceTimersByTime(20_000); });
    expect(form.querySelector("[role=alert]")).not.toBeNull();
    expect(new FormData(form).get("name")).toBe("Example");
    expect(form.querySelector<HTMLButtonElement>("button[type=submit]")?.disabled).toBe(false);
  } finally {
    jest.useRealTimers();
  }
});

it("keeps the configured list and avoids a conversion until the API confirms delivery", async () => {
  localStorage.setItem("cookie-consent", "accepted");
  const onSent = jest.fn();
  const form = renderForm(<ContactPanel lines={[newLine("empty")]} help={false} t={copy.en} source="test" onSent={onSent} />);
  submitRequest.mockResolvedValueOnce(receipt(false, { ok: true }))
    .mockResolvedValueOnce(receipt(true, {}))
    .mockResolvedValueOnce(receipt(true, { ok: true }));
  await act(async () => { submit(form); });
  await act(async () => { submit(form); });
  expect(onSent).not.toHaveBeenCalled();
  expect(track.mock.calls.map((call) => call[1])).toEqual(["inquiry_submit", "inquiry_error", "inquiry_submit", "inquiry_error"]);
  expect(new FormData(form).get("name")).toBe("Example");
  expect(form.querySelector("[role=alert]")).not.toBeNull();
  await act(async () => { submit(form); });
  expect(onSent).toHaveBeenCalledTimes(1);
  expect(track.mock.calls.slice(4).map((call) => call[1])).toEqual(["inquiry_submit", "generate_lead", "configurator_submit"]);
  expect(track).toHaveBeenCalledWith("event", "configurator_submit", expect.objectContaining({ items: 1 }));
});

it("records one modal open, no invalid submit and a confirmed lead with the original product", async () => {
  localStorage.setItem("cookie-consent", "accepted");
  act(() => root.render(<InquiryModal triggerLabel="Open" intent="datasheet" product="AC MCB" />));
  act(() => { node.querySelector("button")!.click(); });
  const form = document.querySelector<HTMLFormElement>(".inquiry-modal form")!;
  await act(async () => { submit(form); });
  expect(submitRequest).not.toHaveBeenCalled();
  expect(track).toHaveBeenCalledTimes(1);
  form.querySelector<HTMLInputElement>("[name=name]")!.value = "Test";
  form.querySelector<HTMLInputElement>("[name=email]")!.value = "test@example.invalid";
  submitRequest.mockResolvedValueOnce(receipt(true, { ok: true }));
  await act(async () => { submit(form); });
  expect(track.mock.calls.map((call) => call[1])).toEqual(["inquiry_open", "inquiry_submit", "generate_lead"]);
  for (const call of track.mock.calls) {
    expect(call[2]).toMatchObject({ inquiry_surface: "modal", inquiry_intent: "datasheet", product_code: "ac-mcb" });
  }
});

it.each([null, "rejected"])("leaves the submission unchanged without consent (%s)", async (choice) => {
  if (choice) localStorage.setItem("cookie-consent", choice);
  const form = renderForm(<LeadForm initialProduct="AC MCB" />);
  submitRequest.mockResolvedValueOnce(receipt(true, { ok: true }));
  await act(async () => { submit(form); });
  expect(track).not.toHaveBeenCalled();
  expect(form.querySelector("[role=status]")).not.toBeNull();
  expect(Object.keys(JSON.parse(String(submitRequest.mock.calls[0][1]?.body))).sort()).toEqual([
    "email", "message", "name", "product", "subject",
  ]);
});

it("does not turn a confirmed inquiry into a failure when the analytics library throws", async () => {
  localStorage.setItem("cookie-consent", "accepted");
  track.mockImplementation(() => { throw new Error("blocked"); });
  const form = renderForm(<LeadForm />);
  submitRequest.mockResolvedValueOnce(receipt(true, { ok: true }));
  await act(async () => { submit(form); });
  expect(submitRequest).toHaveBeenCalledTimes(1);
  expect(form.querySelector("[role=status]")).not.toBeNull();
});
