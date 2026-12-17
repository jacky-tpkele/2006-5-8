/** @jest-environment jsdom */

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import { randomUUID } from "node:crypto";
import { LeadForm } from "@/components/LeadForm";
import { ContactPanel } from "@/components/box-configurator/ContactPanel";
import { copy } from "@/components/box-configurator/copy";
import { newLine } from "@/components/box-configurator/model";

jest.mock("../src/components/box-configurator/configurator.module.css", () => ({}));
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

it("blocks double submission, preserves a failed draft, and reuses the ID only for identical retries", async () => {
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
  const onSent = jest.fn();
  const form = renderForm(<ContactPanel lines={[newLine("empty")]} help={false} t={copy.en} source="test" onSent={onSent} />);
  submitRequest.mockResolvedValueOnce(receipt(false, { ok: true }))
    .mockResolvedValueOnce(receipt(true, {}))
    .mockResolvedValueOnce(receipt(true, { ok: true }));
  await act(async () => { submit(form); });
  await act(async () => { submit(form); });
  expect(onSent).not.toHaveBeenCalled();
  expect(track).not.toHaveBeenCalled();
  expect(new FormData(form).get("name")).toBe("Example");
  expect(form.querySelector("[role=alert]")).not.toBeNull();
  await act(async () => { submit(form); });
  expect(onSent).toHaveBeenCalledTimes(1);
  expect(track).toHaveBeenCalledTimes(1);
  expect(track).toHaveBeenCalledWith("event", "configurator_submit", expect.objectContaining({ items: 1 }));
});
