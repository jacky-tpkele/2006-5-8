import type { RichBlogArticle } from "@/data/blog/rcbo-au-nz-guide";
import type { Product } from "@/data/site";
import type { BlogLink } from "./blog";
import { escapeHtml, renderMarkdownInlineHtml } from "./markdown";

// Blog paragraphs and rich-editor fragments contain raw anchors, outside
// next-intl's Link component. Leave third-party links, files, image sources,
// fragments and already localized addresses alone.
export function localizedBlogHtml(html: string, locale: string) {
  if (locale !== "ru") return html;
  return html.replace(
    /(<a\b[^>]*?\shref=["'])(?:https?:\/\/(?:www\.)?tpkele\.com)?\/(?=(?:products|guides|resources|blog|tools|contact|solar-dc-protection)(?:[/"'?#]|$))/gi,
    "$1/ru/",
  );
}

// Inline fields can contain Markdown links, even when the editor stores
// entire paragraphs as HTML. Only add links to HTTP(S) or local pages.
export function russianBlogInline(text: string) {
  if (/<(?:sub|sup|em|strong)>/.test(text)) {
    return escapeHtml(text).replace(/&lt;(\/?(?:sub|sup|em|strong))&gt;/g, "<$1>");
  }
  if ((!text.includes("](") && !text.includes("**")) || /\]\((?!\/(?!\/)|https?:\/\/)/i.test(text)) return undefined;
  return localizedBlogHtml(renderMarkdownInlineHtml(text), "ru");
}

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

const russianTitles: Record<string, string> = {
  "/products/dc-mcb": "Модульные автоматы постоянного тока, 1–4 полюса",
  "/guides/dc-mcb-selection-guide": "Выбор автомата постоянного тока для солнечной станции",
  "/guides/ac-mcb-selection-guide": "Выбор модульного автомата переменного тока",
  "/guides/dc-spd-selection-guide": "Выбор УЗИП для цепей постоянного тока солнечной станции",
  "/guides/pv-combiner-box-guide": "Выбор щита объединения солнечных строк",
  "/blog/how-to-specify-a-pv-dc-combiner-box-strings-voltage-and-protection": "Комплектация и защита щита объединения солнечных строк",
  "/guides/solar-pv-protection-system-guide": "Защита солнечных электростанций",
  "/blog/understanding-spd-surge": "Основы защиты от импульсных перенапряжений",
};

const productLabels: Record<string, string> = {
  MCB: "Модульные автоматы",
  RCBO: "Дифавтоматы",
  SPD: "УЗИП",
  ATS: "АВР",
  "Combiner Box": "Щиты объединения строк",
  "Energy Meter": "Счётчики электроэнергии",
  "Voltage Protector": "Реле напряжения",
  "AC MCB": "Автоматы переменного тока",
  "DC MCB": "Автоматы постоянного тока",
  "Smart Wi-Fi MCB": "Автоматы с Wi-Fi",
};

export function blogProductLabel(product: string, locale: string) {
  return locale === "ru" ? productLabels[product] ?? product : product;
}

export function resolveBlogLinks(links: BlogLink[], slug: string, locale = "en"): BlogLink[] {
  const targets = new Map<string, BlogLink>();
  for (const link of links) {
    const target = replacements.get(link.url) ?? link;
    if (target.url !== `/blog/${slug}` && !targets.has(target.url)) {
      const title = locale === "ru" && target !== link && russianTitles[target.url];
      targets.set(target.url, title ? { ...target, title } : target);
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
