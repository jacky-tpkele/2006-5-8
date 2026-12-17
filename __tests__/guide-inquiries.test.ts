import { describe, expect, it } from "@jest/globals";
import { inquiryGuides, buyerGuides } from "@/data/buyer-guides";
import { guideInquiries, guideMessage } from "@/data/guide-inquiries";
import { getAllGuides } from "@/data/guides";
import { getProductTechnicalSpecs, products } from "@/data/site";
import { normalizeBlogPost } from "@/lib/blog";

describe("buyer checklists", () => {
  it.each(Object.entries(buyerGuides))("connects %s to a single quote form in the correct guide", (_, { product }) => {
    const [url] = inquiryGuides[product];
    const [path, anchor] = url.split("#");
    const guides = getAllGuides().filter(g => g.sections.some(s => s.id === anchor));
    expect(guides).toHaveLength(1);
    expect("/guides/" + guides[0].slug).toBe(path);
    expect(guides[0].product).toBe(product);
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
