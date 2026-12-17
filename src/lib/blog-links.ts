import type { RichBlogArticle } from "@/data/blog/rcbo-au-nz-guide";
import type { Product } from "@/data/site";
import type { BlogLink } from "./blog";

// Only replace the specific obsolete references in the blog editor's internal_links.
// Keep the target locale-neutral for next-intl, and don't reuse the old article description.
const replacements = new Map<string, BlogLink>([
  ["/products/dc-mcb-1p-2p-3p-4p", { title: "DC MCB 1P–4P series", url: "/products/dc-mcb" }],
  ["/products/category/mcb/dc-mcb", { title: "DC MCB 1P–4P series", url: "/products/dc-mcb" }],
  ["/blog/solar-dc-circuit-breaker-selection", { title: "Solar DC breaker selection", url: "/guides/dc-mcb-selection-guide" }],
  ["/blog/mcb-selection-guide", { title: "AC MCB selection", url: "/guides/ac-mcb-selection-guide" }],
  ["/blog/dc-spd-installation", { title: "DC SPD selection for solar PV", url: "/guides/dc-spd-selection-guide" }],
  ["/blog/pv-combiner-box-selection", { title: "PV combiner box selection", url: "/guides/pv-combiner-box-guide" }],
  ["/blog/pv-combiner-box-components", {
    title: "PV combiner box components and protection",
    url: "/blog/how-to-specify-a-pv-dc-combiner-box-strings-voltage-and-protection",
  }],
  ["/blog/solar-pv-protection-guide", { title: "Solar PV protection", url: "/guides/solar-pv-protection-system-guide" }],
  ["/blog/surge-protection-basics", { title: "Surge protection basics", url: "/blog/understanding-spd-surge" }],
]);

export function resolveBlogLinks(links: BlogLink[], slug: string): BlogLink[] {
  const targets = new Map<string, BlogLink>();
  for (const link of links) {
    const target = replacements.get(link.url) ?? link;
    if (target.url !== `/blog/${slug}` && !targets.has(target.url)) {
      targets.set(target.url, target);
    }
  }
  return [...targets.values()];
}

type Journey = RichBlogArticle["journey"];

// The editor sometimes stores a heading slug instead of a fragment. Only link to
// sections rendered in this article. Missing sections must not become sibling URLs.
export function resolveBlogJourney(
  steps: Journey,
  sections: Pick<RichBlogArticle["sections"][number], "id" | "heading">[],
): Journey {
  const ids = new Set(sections.map(({ id }) => id));
  const headings = new Map(sections.map(({ id, heading }) => [
    heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    id,
  ]));
  const result: Journey = [];
  for (const step of steps ?? []) {
    if (typeof step?.anchor !== "string") continue;
    const key = step.anchor.trim().replace(/^#/, "");
    const id = ids.has(key) ? key : headings.get(key);
    if (!key || !id || result.some((item) => item.anchor === `#${id}`)) continue;
    const label = /^Step \d+$/i.test(step.label) ? `Step ${result.length + 1}` : step.label;
    result.push({ anchor: `#${id}`, label });
  }
  return result;
}

// A mixed list of related devices does not identify what the buyer wants to quote.
export function blogInquiryProduct(products: Pick<Product, "name" | "parentCategory">[]) {
  if (products.length === 1) return products[0].name;
  const categories = new Set(products.map((product) => product.parentCategory));
  return categories.size === 1 ? products[0].parentCategory : undefined;
}
