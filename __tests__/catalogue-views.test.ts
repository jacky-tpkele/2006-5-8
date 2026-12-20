import { describe, expect, it } from "@jest/globals";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { catalogueViews, viewCaption } from "@/data/catalogue-views";
import { catalogueOutline } from "@/data/catalogue-outlines";
import { productOutline } from "@/data/product-outlines";
import { purchaseReferences } from "@/app/[locale]/_manufacturer/purchase-reference";
import { products } from "@/data/site";

const viewsFor = (slug: string) => {
  const product = products.find(item => item.slug === slug);
  if (!product) throw new Error("Unknown product in gallery check: " + slug);
  return catalogueViews(slug, product.image);
};

describe("catalogue views", () => {
  it.each(products)("has distinct, correctly framed local images for $slug", async ({ slug, image }) => {
    const views = catalogueViews(slug, image);
    expect(views.length).toBeGreaterThan(0);
    const regions = new Set<string>();
    for (const view of views) {
      expect(view.src).toMatch(/^\/(assets|images)\//);
      const data = readFileSync("public" + view.src);
      const { width = 0, height = 0 } = await sharp(data).metadata();
      expect(width).toBeGreaterThan(0);
      expect(height).toBeGreaterThan(0);
      const crop = view.crop ?? [0, 0, 100, 100];
      const [left, top, w, h] = crop;
      expect(left).toBeGreaterThanOrEqual(0);
      expect(top).toBeGreaterThanOrEqual(0);
      expect(w).toBeGreaterThan(0);
      expect(h).toBeGreaterThan(0);
      expect(left + w).toBeLessThanOrEqual(100);
      expect(top + h).toBeLessThanOrEqual(100);
      // CatalogueImage uses the crop ratio unless a non-square source supplies one.
      expect(view.ratio ?? w / h).toBeCloseTo((width * w) / (height * h), 4);
      expect(viewCaption(view, false).trim()).toBeTruthy();
      expect(viewCaption(view, true)).toMatch(/[А-Яа-я]/);

      // A detail can reuse the main photo. Renaming a file or caption alone is not a new view.
      const key = createHash("sha256").update(data).digest("hex") + ":" + crop.join(",");
      expect(regions.has(key)).toBe(false);
      regions.add(key);
    }
  });

  it.each([
    ["ac-mcb-2p", "navigation/mcb.webp"],
    ["ac-mcb-4p", "gallery/ac-mcb-4p-2.webp"],
    ["dc-mccb", "navigation/mccb.webp"],
    ["dc-mcb-1p", "gallery/dc-mcb-1p-3.webp"],
    ["dc-mcb-2p", "gallery/dc-mcb-2p-4.webp"],
    ["dc-mcb-4p", "gallery/dc-mcb-4p-4.webp"],
    ["ac-spd-4p", "gallery/ac-spd-4p-4.webp"],
    ["dc-spd-2p", "gallery/dc-spd-2p-1.webp"],
    ["wifi-smart-mcb-1p", "wifi-metering-voltage-current-protection.webp"],
    ["wifi-smart-mcb-2p", "wifi-smart-switch.webp"],
    ["wifi-earthleakage-mcb", "wifi-leakage-protection-30ma.webp"],
  ])("uses the reviewed model image for %s", (slug, file) => {
    expect(viewsFor(slug)[0].src.endsWith("/" + file)).toBe(true);
  });

  it("keeps AC and DC surge protection references separate", () => {
    expect(viewsFor("ac-spd")).toEqual(viewsFor("ac-spd-4p"));
    expect(viewsFor("dc-spd")).toEqual(viewsFor("dc-spd-2p"));
    expect(viewsFor("green-spd-series")[0].label).toBe("green");
    expect(viewsFor("white-spd-series")[0].label).toBe("white");
    expect(viewsFor("green-spd-series")[0].src).not.toBe(viewsFor("white-spd-series")[0].src);
  });

  it.each(products)("shows $slug without a rectangular background on product cards", async ({ slug }) => {
    const [view] = viewsFor(slug);
    const mask = catalogueOutline(view.src);
    if (view.label === "layout") {
      // Preserve the page and annotation borders of the project drawing.
      expect(mask).toBeUndefined();
      return;
    }
    if (!mask) {
      const file = sharp("public" + view.src);
      expect((await file.metadata()).hasAlpha).toBe(true);
      const alpha = await file.extractChannel("alpha").raw().toBuffer();
      expect(alpha.filter(pixel => pixel === 0).length).toBeGreaterThan(alpha.length / 10);
      return;
    }
    const [x, y, w, h] = view.crop ?? [0, 0, 100, 100];
    const points = [...mask.matchAll(/([\d.]+)% ([\d.]+)%/g)];
    expect(points.length).toBeGreaterThan(4);
    expect(points.every(([, a, b]) => +a >= x && +a <= x + w && +b >= y && +b <= y + h)).toBe(true);
  });

  it("distinguishes empty housings from a project layout in combiner box listings", () => {
    expect(viewsFor("plastic-box-series")[0]).toMatchObject({
      src: "/assets/enclosures/enclosure-ms-mf.webp", label: "empty",
    });
    expect(viewsFor("metal-box-series")[0]).toMatchObject({
      src: "/assets/projects/mongolia-layout-1.webp", label: "layout",
    });
  });
});

describe("manufacturer hero transparency", () => {
  it.each(Object.entries(purchaseReferences))("uses an alpha channel or a fitted layout for %s", async (_, reference) => {
    const src = reference.photo.src;
    const file = sharp("public" + src);
    if (productOutline(src)) {
      expect(reference.photo.crop).toBeDefined();
      return;
    }
    expect((await file.metadata()).hasAlpha).toBe(true);
    const alpha = await file.extractChannel("alpha").raw().toBuffer();
    expect(alpha.filter(pixel => pixel === 0).length).toBeGreaterThan(alpha.length / 5);
  });

  it.each([
    "ats-st-2p", "ats-st-4p", "ats-w2r-2p", "ats-w2r-3p", "ats-w2r-4p",
    "stq1-2p", "stq1-3p", "stq1-4p", "stq2-2p", "stq2-3p", "stq2-4p",
    "pn2-va2", "pn2-va3", "pn2-va4", "pn2-va5", "pn2-vak", "pn2-vafdm",
    "czva1", "czva2", "czva3",
  ])("keeps the full %s silhouette in frame and leaves drawings intact", async slug => {
    const [first, ...details] = viewsFor(slug);
    const mask = productOutline(first.src);
    expect(mask).toMatch(/^polygon\(/);
    const { width, height } = await sharp("public" + first.src).metadata();
    expect([width, height]).toEqual([800, 800]);
    const [x, y, w, h] = first.crop!;
    const points = [...mask!.matchAll(/([\d.]+)% ([\d.]+)%/g)];
    expect(points.length).toBeGreaterThan(4);
    expect(points.every(([, a, b]) => +a >= x && +a <= x + w && +b >= y && +b <= y + h)).toBe(true);
    for (const detail of details) expect(productOutline(detail.src)).toBeUndefined();
  });
});
