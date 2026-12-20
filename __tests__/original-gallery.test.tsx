/** @jest-environment jsdom */

import React, { act, type ComponentProps } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, jest } from "@jest/globals";
import { ProductGallery } from "@/components/ProductGallery";
import { getProductGallery } from "@/data/site";
import { getProducts } from "@/lib/i18n";

jest.mock("next/image", () => ({ fill, unoptimized, priority, ...props }:
  ComponentProps<"img"> & { fill?: boolean; unoptimized?: boolean; priority?: boolean }) =>
  <img {...props} data-original={unoptimized ? "yes" : "no"} />
);

let node: HTMLDivElement;
let root: Root;
beforeEach(() => {
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true });
  node = document.createElement("div");
  document.body.append(node);
  root = createRoot(node);
});
afterEach(() => {
  act(() => root.unmount());
  node.remove();
});

const main = () => node.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;
const thumbnails = () => Array.from(node.querySelectorAll<HTMLButtonElement>('[role="group"] button'));

it.each(["en", "ru"])("preserves model artwork, order and legacy fallback slots in %s", locale => {
  for (const product of getProducts(locale)) {
    const images = getProductGallery(product);
    const expected = [...(product.gallery ?? [])].slice(0, 8);
    while (expected.length < 3) expected.push(product.image);
    expect(images).toEqual(expected);

    act(() => root.render(
      <ProductGallery key={product.slug} images={images} product={product.name} ru={locale === "ru"} />
    ));
    const first = main().querySelector("img")!;
    expect(first.getAttribute("src")).toBe(expected[0]);
    expect(first.alt).toContain(product.name);
    expect(first.hasAttribute("style")).toBe(false);
    expect(node.querySelectorAll('img[data-original="yes"]')).toHaveLength(1);
    expect(node.querySelector("dialog img")).toBeNull();
    expect(thumbnails().map(b => b.querySelector("img")!.getAttribute("src"))).toEqual(expected);
    expect(new Set(thumbnails().map(b => b.getAttribute("aria-label"))).size).toBe(expected.length);
    expect(main().getAttribute("aria-label")).toContain(locale === "ru" ? "Увеличить" : "Enlarge");
  }
});

it("shows all eight STATS-05 originals and keeps zoom and selection in sync", () => {
  const product = getProducts("en").find(p => p.slug === "stats-05")!;
  const images = Array.from({ length: 8 }, (_, i) => `/assets/products/gallery/stats-05-${i + 1}.webp`);
  expect(getProductGallery(product)).toEqual(images);
  act(() => root.render(<ProductGallery product={product.name} images={images} ru={false} />));
  thumbnails().forEach((button, i) => {
    act(() => button.click());
    expect(main().querySelector("img")!.getAttribute("src")).toBe(images[i]);
    expect(button.getAttribute("aria-pressed")).toBe("true");
  });

  const dialog = node.querySelector("dialog")!;
  dialog.showModal = () => { dialog.open = true; };
  act(() => main().click());
  expect(dialog.open).toBe(true);
  expect(dialog.querySelector('img[data-original="yes"]')!.getAttribute("src")).toBe(images[7]);
  act(() => dialog.querySelector<HTMLButtonElement>('button[aria-label="Next image"]')!.click());
  expect(dialog.querySelector("img")!.getAttribute("src")).toBe(images[0]);
  expect(dialog.querySelector("a")!.getAttribute("href")).toBe(images[0]);
  act(() => { dialog.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })); });
  expect(dialog.querySelector("img")!.getAttribute("src")).toBe(images[7]);
  expect(main().querySelector("img")!.getAttribute("src")).toBe(images[7]);
});
