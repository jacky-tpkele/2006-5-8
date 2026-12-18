import { describe, expect, it } from "@jest/globals";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { catalogueViews, viewCaption } from "@/data/catalogue-views";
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

  it("distinguishes empty housings from a project layout in combiner box listings", () => {
    expect(viewsFor("plastic-box-series")[0]).toMatchObject({
      src: "/assets/enclosures/enclosure-ms-mf.webp", label: "empty",
    });
    expect(viewsFor("metal-box-series")[0]).toMatchObject({
      src: "/assets/projects/mongolia-layout-1.webp", label: "layout",
    });
  });
});
