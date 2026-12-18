import { describe, expect, it } from "@jest/globals";
import { statSync } from "node:fs";
import { join } from "node:path";
import { inquiryGuides, buyerGuides } from "@/data/buyer-guides";
import { guideInquiries, guideMessage } from "@/data/guide-inquiries";
import { getAllGuides } from "@/data/guides";
import { guideImage, guideVisuals } from "@/data/guides/images";
import { getProductTechnicalSpecs, products } from "@/data/site";
import { normalizeBlogPost } from "@/lib/blog";

const guides = getAllGuides();
const retiredVisuals = /\/images\/(?:guides\/|blog\/smart-distribution-monitoring-concept\.webp)|guide-figure/i;

describe("guide photographs", () => {
  it("maps every guide to one visual record", () => {
    expect(guides).toHaveLength(11);
    expect(Object.keys(guideVisuals).sort()).toEqual(guides.map(g => g.slug).sort());
  });

  it.each(guides)("uses existing assets and a real detail section for $slug", guide => {
    const visual = guideVisuals[guide.slug];
    expect(guide.sections.filter(s => s.id === visual.section)).toHaveLength(1);
    for (const section of guide.sections) expect(section.content).not.toMatch(retiredVisuals);
    expect(guideImage(guide.slug, "hero")).toBe(visual.cover.src);
    expect(guideImage(guide.slug, "detail")).toBe(visual.detail.src);
    for (const photo of [visual.cover, visual.detail]) {
      expect(photo.src).toMatch(/^\/(?:assets|images)\//);
      expect(photo.src).not.toMatch(retiredVisuals);
      expect(photo.alt.trim()).not.toBe("");
      const file = statSync(join(process.cwd(), "public", photo.src));
      expect(file.isFile()).toBe(true);
      expect(file.size).toBeGreaterThan(0);
      if (!photo.crop) continue;
      const [left, top, width, height] = photo.crop;
      expect(left).toBeGreaterThanOrEqual(0);
      expect(top).toBeGreaterThanOrEqual(0);
      expect(width).toBeGreaterThan(0);
      expect(height).toBeGreaterThan(0);
      expect(left + width).toBeLessThanOrEqual(100);
      expect(top + height).toBeLessThanOrEqual(100);
    }
  });
});

describe("buyer checklists", () => {
  const checklistSections = {
    "ac-mcb-selection-guide": "c-curve-quote",
    "dc-mcb-selection-guide": "battery-breaker-rfq",
    "wifi-circuit-breaker-buying-guide": "sample-request",
    "ats-selection-guide": "ats-source-check",
    "voltage-protector-selection-guide": "voltage-protector-rfq",
    "dc-spd-selection-guide": "spd-replacement-rfq",
    "din-rail-energy-meter-guide": "energy-meter-rfq",
    "pv-combiner-box-guide": "combiner-box-rfq",
    "solar-pv-protection-system-guide": "distribution-box-rfq",
  };

  it("keeps all nine checklists in their intended sections", () => {
    expect(Object.keys(guideInquiries).sort()).toEqual(Object.values(checklistSections).sort());
    for (const [slug, id] of Object.entries(checklistSections)) {
      const owners = guides.flatMap(g => g.sections.filter(s => s.id === id).map(() => g.slug));
      expect(owners).toEqual([slug]);
      expect(guideInquiries[id]?.subject.trim()).toBeTruthy();
    }
  });

  it.each(Object.entries(buyerGuides))("connects %s to a single quote form in the correct guide", (_, { product }) => {
    const [url] = inquiryGuides[product];
    const [path, anchor] = url.split("#");
    const matches = guides.filter(g => g.sections.some(s => s.id === anchor));
    expect(matches).toHaveLength(1);
    expect("/guides/" + matches[0].slug).toBe(path);
    expect(matches[0].product).toBe(product);
    expect(guideInquiries[anchor]?.subject).toBeTruthy();
  });

  it.each(Object.keys(guideInquiries))("adds only selected requests once for %s", (section) => {
    const list = guideInquiries[section]!;
    const [a, b, c] = list.documents;
    const message = guideMessage(list, [b, a, a, "unknown"]);
    expect(message.split(a)).toHaveLength(2);
    expect(message).toContain(b);
    expect(message).not.toContain(c);
    expect(message).not.toContain("unknown");
    expect(guideMessage(list, [])).not.toContain(a);
  });
});

describe("Wi-Fi model specifications", () => {
  const models = products.filter(p => p.subCategorySlug === "smart-circuit-breaker");
  it("resolves outdated CMS family links to orderable model references", () => {
    const post = normalizeBlogPost({ slug: "smart-circuit-breaker-vs-traditional-breaker",
      related_products: ["smart-circuit-breaker", "ac-mcb", "din-rail-energy-meter"] });
    expect(models).toHaveLength(3);
    expect(post.relatedProducts).toEqual([...models.map(m => m.slug), "din-rail-energy-meter"]);
  });
  it.each(models)("keeps generic MCB ratings out of $slug", model => {
    const rows = getProductTechnicalSpecs(model);
    const text = rows.map(row => row.value).join(" ");
    expect(text).toMatch(/kWh/);
    expect(text).toMatch(/220 V \/ 110 V/);
    expect(text + model.description + model.seoKeywords?.join(" ")).not.toMatch(/400\s*V|\bkA\b|B\/C\/D/);
    expect(new Set(rows.map(row => row.label)).size).toBe(rows.length);
  });
});
