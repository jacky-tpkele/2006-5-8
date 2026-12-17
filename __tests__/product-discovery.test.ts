import { describe, it, expect } from "@jest/globals";
import { getRelatedProducts, products, subCategories } from "@/data/site";
import { getProducts } from "@/lib/i18n";
import { selectionReading, modelSearchCopy } from "@/data/product-discovery";
import { modelCatalog } from "@/data/model-catalogs";
import { getAllGuides } from "@/data/guides";
import { guideImage } from "@/data/guides/images";
import { existsSync } from "node:fs";

describe("links between selection guides, families and product models", () => {
  it.each(["en", "ru"])("keeps recommendations relevant and free of self-links (%s)", (locale) => {
    const catalog = getProducts(locale);
    for (const model of catalog) {
      const related = getRelatedProducts(model, 8, catalog);
      expect(related.length).toBeLessThanOrEqual(8);
      expect(related.some((p) => p.slug === model.slug)).toBe(false);
      expect(related.every((p) => p.parentCategory === model.parentCategory)).toBe(true);
      expect(new Set(related.map((p) => p.slug)).size).toBe(related.length);
      if (model.subCategorySlug) expect(related.every((p) => p.subCategorySlug === model.subCategorySlug)).toBe(true);
      const readings = selectionReading(model, locale);
      expect(readings.length).toBeGreaterThan(0);
      expect(readings.every((r) => /^\/(blog|guides)\//.test(r.href))).toBe(true);
    }
  });

  it.each([["czva2","czva1","czva3"],["stq2-4p","stq2-2p","stq2-3p"]])("prioritizes sibling models for %s", (slug, a, b) => {
    const model = products.find((p) => p.slug === slug)!;
    expect(getRelatedProducts(model, 2).map((item) => item.slug)).toEqual([a, b]);
  });

  it("distinguishes catalog pages from their series overviews", () => {
    for (const slug of ["ac-spd","dc-spd","smart-circuit-breaker"]) {
      const series = subCategories.find((s) => s.slug === slug)!;
      const catalog = modelCatalog(slug, "en")!;
      expect(catalog.title).not.toBe(series.seoTitle);
      expect(catalog.heading).not.toBe(series.hero);
      expect(catalog.description).not.toBe(series.seoDescription);
      expect(modelCatalog(slug, "ru")!.title).not.toBe(catalog.title);
    }
    const model = products.find((p) => p.slug === "1pn-rcbo")!;
    expect(modelSearchCopy(model, "en").title).toContain("Type A RCBO");
  });

  it("links the DC comparison to a real section and references existing social images", () => {
    const guides = getAllGuides();
    for (const guide of guides) expect(existsSync("public" + guideImage(guide.slug, "hero"))).toBe(true);
    const ids = guides.find((g) => g.slug === "dc-mcb-selection-guide")!.sections.map((s) => s.id);
    expect(ids).toEqual(expect.arrayContaining(["dc-mcb-vs-mccb", "battery-breaker-rfq"]));
    expect(new Set(ids).size).toBe(ids.length);
  });
});
