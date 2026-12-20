/** @jest-environment jsdom */

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import { ChatWidget } from "@/components/ChatWidget";

jest.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));

const request = jest.fn<typeof fetch>();
const visitorKey = "tpkele_chat_visitor_id";
let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  localStorage.clear();
  request.mockReset().mockRejectedValue(new Error("Offline test"));
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true, fetch: request });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.restoreAllMocks();
  localStorage.clear();
});

function renderPage(key = "first") {
  act(() => root.render(
    <>
      <main>Product catalogue</main>
      <footer><ChatWidget key={key} /></footer>
    </>,
  ));
  expect(container.querySelector("main")?.textContent).toBe("Product catalogue");
}

it.each(["disabled", "full"])("keeps the page and chat usable with %s storage", async mode => {
  if (mode === "disabled") {
    jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });
  } else {
    jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });
  }
  renderPage();
  expect(request).not.toHaveBeenCalled();
  const tryStart = async () => {
    if (!container.querySelector("form")) {
      act(() => container.querySelector<HTMLButtonElement>(".chat-fab")!.click());
      const input = container.querySelector<HTMLInputElement>('input[type="text"]')!;
      act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, "Test");
        input.dispatchEvent(new Event("input", { bubbles: true }));
      });
    }
    await act(async () => { container.querySelector("form")!.requestSubmit(); });
    const [url, options] = request.mock.calls.at(-1)!;
    expect(url).toBe("/api/chat/visitor/start");
    const id = JSON.parse(String(options?.body)).visitor_id;
    expect(id).toBeTruthy();
    expect(options?.headers).toMatchObject({ "X-Visitor-Id": id });
    return id;
  };
  const id = await tryStart();
  expect(await tryStart()).toBe(id);
  renderPage("second");
  expect(await tryStart()).not.toBe(id);
  expect(request).toHaveBeenCalledTimes(3);
  expect(localStorage.length).toBe(0);
});

it("reuses the saved visitor ID and restores a returning session when storage works", async () => {
  renderPage();
  const id = localStorage.getItem(visitorKey);
  expect(id).toBeTruthy();
  expect(request).not.toHaveBeenCalled();
  localStorage.setItem("tpkele_chat_name", "Test");
  localStorage.setItem("tpkele_chat_session_id", "previous");
  renderPage("returning");
  await act(async () => {});
  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith("/api/chat/visitor/start", expect.objectContaining({
    headers: expect.objectContaining({ "X-Visitor-Id": id }),
  }));
  expect(localStorage.getItem(visitorKey)).toBe(id);
});
