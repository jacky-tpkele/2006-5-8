/** @jest-environment jsdom */

import React, { act, type ComponentProps } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import { Header } from "@/components/Header";

jest.mock("@/components/blog-hub.css", () => ({}));
jest.mock("next/image", () => () => null);
jest.mock("@/components/LanguageSwitcher", () => ({ LanguageSwitcher: () => null }));
jest.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));
let mockPath = "/";
jest.mock("@/i18n/navigation", () => ({
  usePathname: () => mockPath,
  Link: ({ prefetch, onClick, ...props }: ComponentProps<"a"> & { prefetch?: boolean }) =>
    <a {...props} data-prefetch={String(prefetch)} onClick={event => {
      event.preventDefault();
      onClick?.(event);
    }} />,
}));

let root: Root;
let node: HTMLDivElement;
beforeEach(() => {
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true });
  mockPath = "/";
  node = document.createElement("div");
  document.body.append(node);
  root = createRoot(node);
  act(() => root.render(<Header />));
});
afterEach(() => {
  act(() => root.unmount());
  node.remove();
});

function dropdown(href: string) {
  const trigger = node.querySelector<HTMLAnchorElement>(`.nav-dropdown > a[href="${href}"]`)!;
  const panel = trigger.nextElementSibling as HTMLElement;
  return { trigger, panel };
}

it("opts out of prefetch for every submenu link and leaves all top-level destinations alone", () => {
  const panels = node.querySelectorAll(".nav-dropdown > div");
  expect(panels).toHaveLength(4);
  for (const panel of panels) {
    const links = panel.querySelectorAll("a[href]");
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link.getAttribute("data-prefetch")).toBe("false");
  }
  for (const link of node.querySelectorAll(".site-nav > a, .nav-dropdown > a")) {
    expect(link.getAttribute("data-prefetch")).toBe("undefined");
  }
});

it.each(["/products", "/blog", "/resources", "/mcb-manufacturer"])(
  "dismisses the %s panel across navigation until a new hover or keyboard focus", href => {
    const { trigger, panel } = dropdown(href);
    act(() => {
      trigger.focus();
      trigger.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 }));
    });
    mockPath = href;
    act(() => root.render(<Header />));
    expect(dropdown(href).panel.style.display).toBe("none");
    expect(document.activeElement).not.toBe(trigger);
    act(() => {
      trigger.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, relatedTarget: document.body }));
    });
    expect(panel.style.display).toBe("");
    const link = panel.querySelector("a")!;
    act(() => link.focus());
    act(() => {
      link.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.activeElement).toBe(trigger);
    expect(panel.style.display).toBe("none");
    act(() => trigger.blur());
    act(() => trigger.focus());
    expect(panel.style.display).toBe("");
    act(() => link.click());
    expect(panel.style.display).toBe("none");
  },
);

it("keeps product tab selection and reopening the mobile menu functional", () => {
  const toggle = node.querySelector<HTMLButtonElement>(".nav-toggle")!;
  const { panel } = dropdown("/products");
  act(() => toggle.click());
  const category = panel.querySelector<HTMLButtonElement>('button[aria-pressed="false"]')!;
  act(() => category.click());
  expect(category.getAttribute("aria-pressed")).toBe("true");
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  act(() => panel.querySelector<HTMLAnchorElement>(".product-nav-panel:not([hidden]) a")!.click());
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  act(() => toggle.click());
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(panel.style.display).toBe("");
});
