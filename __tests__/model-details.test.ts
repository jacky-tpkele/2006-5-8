import { describe, it, expect } from "@jest/globals";
import { products } from "@/data/site";
import { getCategoryContent, getProduct, getProducts } from "@/lib/i18n";
import { modelDetails, transferDetails } from "@/data/model-details";
import { modelSearchCopy } from "@/data/product-discovery";

describe.each(["en", "ru"])("model evidence in %s", locale => {
  const ru = locale === "ru";
  const catalog = getProducts(locale);

  it("uses only each individual record for the feature list and preserves the source gallery", () => {
    expect(catalog).toHaveLength(products.length);
    for (const product of catalog) {
      expect(product).toEqual(getProduct(product.slug, locale));
      const original = products.find(item => item.slug === product.slug)!;
      expect(product.gallery).toEqual(original.gallery);
      expect(product.image).toBe(original.image);
      const { keyFeatures, technicalSpecs } = modelDetails(product);
      expect(keyFeatures).toEqual(product.specs.slice(0, 5));
      if (product.subCategorySlug === "smart-circuit-breaker") {
        expect(technicalSpecs.length).toBeGreaterThan(0);
      } else {
        expect(technicalSpecs).toEqual(product.technicalSpecs ?? []);
      }
    }
  });

  it.each(["green-spd-series", "white-spd-series", "metal-box-series", "plastic-box-series", "din-rail-energy-meter"])(
    "does not invent a ratings table for %s", slug => {
      expect(modelDetails(getProduct(slug, locale)!).technicalSpecs).toEqual([]);
    }
  );

  it("distinguishes the three transfer displays from the three-phase protector", () => {
    const descriptions = new Set<string>();
    for (const code of ["03", "04", "05"]) {
      const p = getProduct("stats-" + code, locale)!;
      expect(p.name).toContain(ru ? "АВР" : "Automatic Transfer Switch");
      expect(modelSearchCopy(p, locale).title).toContain(p.shortName);
      expect(transferDetails(p, ru)?.quote).toContain(ru ? "Приоритет" : "Source priority");
      expect(JSON.stringify(p)).not.toMatch(/life-safety|hospital|больниц/i);
      descriptions.add(p.summary);
    }
    expect(descriptions.size).toBe(3);
    expect(transferDetails(getProduct("stats-06", locale)!, ru)).toBeUndefined();
  });

  it("keeps the delivery scope and reset delay conditional on the model", () => {
    const voltage = getCategoryContent("Voltage Protector", locale);
    expect(voltage.faq[0].a).toMatch(/CZVA2.*30/);
    expect(JSON.stringify(getCategoryContent("Combiner Box", locale))).not.toMatch(/IP65|pre-assembled/i);
    expect(getCategoryContent("MCB", locale).faq.some(f => /1500/.test(f.a))).toBe(false);
    expect(JSON.stringify(getCategoryContent("ATS", locale))).not.toMatch(/make-before-break|life-safety/i);
  });
});
