import { blogPosts as staticBlogPosts, products as siteProducts, type BlogPost as StaticBlogPost } from "@/data/site";
import type { RichBlogArticle } from "@/data/blog/rcbo-au-nz-guide";
import { getRichBlogArticles } from "@/data/blog/rcbo-au-nz-guide";
import { getRichBlogArticles as getStudioRichArticles } from "@/data/blog/rich";

// Match the sitemap route so it does not reuse an hour-old list of published posts.
export const BLOG_REVALIDATE_SECONDS = 300;
export const DEFAULT_BLOG_IMAGE = "/assets/blog/default.webp";

// 新的 slug 到标签的映射（英文回退，UI 请用 getBlogCategoryLabels）
export const BLOG_CATEGORY_LABELS: Record<string, string> = {
  "product-knowledge": "Product Knowledge",
  "selection-guides": "Selection Guides",
  "comparisons": "Comparisons",
  "application-scenarios": "Applications",
  "faqs": "FAQs",
};

// 旧 slug 到新 slug 的映射（用于数据库兼容）
export const OLD_TO_NEW_CATEGORY_MAP: Record<string, string> = {
  product: "product-knowledge",
  buying: "selection-guides",
  comparison: "comparisons",
  application: "application-scenarios",
  faq: "faqs",
};

export const BLOG_CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "product-knowledge":
    "In-depth product knowledge and technical fundamentals for MCBs, SPDs, ATS, combiner boxes and more.",
  "selection-guides":
    "Practical buying and selection guides - choose the right protection device for your project parameters.",
  "comparisons":
    "Side-by-side comparisons (MCB vs MCCB, AC vs DC SPD, etc.) to make informed sourcing decisions.",
  "application-scenarios":
    "Real-world application notes for solar, low-voltage distribution, and industrial installations.",
  "faqs":
    "Quick answers to frequently asked questions about specifications, certifications, and installation.",
}; // 英文回退，UI 请用 getBlogCategoryDescription

export const BLOG_CATEGORY_ORDER = ["product-knowledge", "selection-guides", "comparisons", "application-scenarios", "faqs"];
export const VALID_BLOG_CATEGORIES = Object.keys(BLOG_CATEGORY_LABELS);
export type BlogCategorySlug = keyof typeof BLOG_CATEGORY_LABELS;

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
};

export type BlogLink = {
  title: string;
  url: string;
  reason?: string;
};

export type BlogFaqItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  mainKeyword?: string;
  subKeywords: string[];
  articleType: string | null;
  date: string;
  image: string;
  coverImageAlt: string;
  excerpt: string;
  wordCount: number;
  readingTime: number;
  intent: string;
  body: BlogSection[];
  relatedProducts: string[];
  faq: BlogFaqItem[];
  internalLinks: BlogLink[];
  externalLinks: BlogLink[];
  status?: string;
  richContent?: any; // 工作台发布的富版式结构
};

type SupabaseFetchOptions = RequestInit & {
  next?: { revalidate?: number };
};

function getString(value: unknown, fallback = "") {
  return typeof value === "string" && value.trim() ? value : fallback;
}

export type BlogCategoryTranslator = (key: string) => string;

function translateCategoryField(
  slug: string,
  field: "label" | "description",
  t?: BlogCategoryTranslator,
) {
  if (!t) return "";
  const key = `categories.${slug}.${field}`;
  try {
    const value = t(key);
    return value && value !== key ? value : "";
  } catch {
    return "";
  }
}

export function normalizeBlogCategory(value: unknown): BlogCategorySlug | null {
  const raw = getString(value).toLowerCase();
  if (!raw) return null;

  const normalized = (OLD_TO_NEW_CATEGORY_MAP[raw] ?? raw) as string;
  return normalized in BLOG_CATEGORY_LABELS ? (normalized as BlogCategorySlug) : null;
}

export function getBlogCategoryLabel(value: unknown, t?: BlogCategoryTranslator): string {
  const category = normalizeBlogCategory(value);
  if (!category) return "";
  return translateCategoryField(category, "label", t) || BLOG_CATEGORY_LABELS[category] || category;
}

export function getBlogCategoryHref(value: unknown) {
  const category = normalizeBlogCategory(value);
  return category ? `/blog/${category}` : "/blog";
}

export function countBlogPostsByCategory(posts: Array<Pick<BlogPost, "articleType">>) {
  const counts: Record<string, number> = { all: posts.length };

  for (const post of posts) {
    const category = normalizeBlogCategory(post.articleType);
    if (!category) continue;
    counts[category] = (counts[category] || 0) + 1;
  }

  return counts;
}

export function filterBlogPostsByCategory<T extends Pick<BlogPost, "articleType">>(
  posts: T[],
  category: BlogCategorySlug
) {
  return posts.filter((post) => normalizeBlogCategory(post.articleType) === category);
}

function getNumber(value: unknown, fallback = 0) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function getArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function getDatePart(...values: unknown[]) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value.split("T")[0];
    }
  }
  return new Date().toISOString().split("T")[0];
}

function stripMarkdown(text: string) {
  return text
    .replace(/^#+\s+/gm, "")
    .replace(/^[-*]\s+/gm, "")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function createExcerpt(content: string, fallback: string, maxLength = 180) {
  const firstTextLine =
    content
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line && !line.startsWith("#") && !line.startsWith("![")) || fallback;

  const clean = stripMarkdown(firstTextLine || fallback);
  return clean.length > maxLength ? `${clean.slice(0, maxLength - 1).trim()}...` : clean;
}

function normalizeLinks(value: unknown): BlogLink[] {
  return getArray<BlogLink>(value).filter((link) => link?.title && link?.url);
}

function normalizeFaq(value: unknown): BlogFaqItem[] {
  return getArray<BlogFaqItem>(value).filter((item) => item?.question && item?.answer);
}

export function parseMarkdownToSections(markdown: string): BlogSection[] {
  const sections: BlogSection[] = [];
  let current: BlogSection | null = null;
  let paragraphBuffer: string[] = [];

  function ensureSection() {
    if (!current) {
      current = { heading: "Overview", paragraphs: [], bullets: [] };
    }
    return current;
  }

  function flushParagraph() {
    const block = paragraphBuffer.join("\n").trim();
    if (block) {
      ensureSection().paragraphs.push(block);
    }
    paragraphBuffer = [];
  }

  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      if (current) sections.push(current);
      current = { heading: line.replace(/^##\s+/, "").trim(), paragraphs: [], bullets: [] };
      continue;
    }

    if (line.startsWith("#")) continue;

    if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      ensureSection().bullets.push(line.replace(/^[-*]\s+/, "").trim());
      continue;
    }

    ensureSection();
    paragraphBuffer.push(line);
  }

  flushParagraph();
  if (current) sections.push(current);
  return sections;
}

// The archived SNEC illustration has no verified event provenance. Use the product it discusses.
function articleCover(src: string, alt: string) {
  return src === "/assets/blog/exhibition.webp"
    ? { image: "/assets/products/gallery/dc-spd-2p-1.webp", coverImageAlt: "Two-pole DC surge protector, catalogue example" }
    : { image: src, coverImageAlt: alt };
}

export function normalizeBlogPost(row: Record<string, unknown>): BlogPost {
  const title = getString(row.title, "Untitled");
  const content = getString(row.content);
  const seoTitle = getString(row.meta_title, title);
  const seoDescription = getString(row.meta_description, createExcerpt(content, title, 160));
  const image = getString(row.cover_image_url, getString(row.image_url, DEFAULT_BLOG_IMAGE));
  const slug = getString(row.slug, getString(row.slug_url, getString(row.id, title.toLowerCase().replace(/\s+/g, "-"))));
  const related = getArray<string>(row.related_products);
  // The legacy CMS record names a whole series. Model cards require individual slugs.
  const relatedProducts = slug === "smart-circuit-breaker-vs-traditional-breaker" && related.includes("smart-circuit-breaker")
    ? Array.from(new Set([...siteProducts.filter((p) => p.subCategorySlug === "smart-circuit-breaker").map((p) => p.slug),
        ...related.filter((id) => siteProducts.some((p) => p.slug === id))]))
    : related;

  return {
    slug,
    title,
    seoTitle,
    seoDescription,
    mainKeyword: getString(row.main_keyword) || undefined,
    subKeywords: getArray<string>(row.sub_keywords),
    articleType: normalizeBlogCategory(row.article_type) || "product-knowledge",
    date: getDatePart(row.published_at, row.updated_at, row.created_at),
    ...articleCover(image, getString(row.cover_image_alt, title)),
    excerpt: createExcerpt(content, seoDescription),
    wordCount: getNumber(row.word_count),
    readingTime: getNumber(row.reading_time),
    intent: getString(row.intent, "General information"),
    body: parseMarkdownToSections(content),
    relatedProducts,
    faq: normalizeFaq(row.faq),
    internalLinks: normalizeLinks(row.internal_links),
    externalLinks: normalizeLinks(row.external_links),
    status: getString(row.status) || undefined,
    // 工作台发布的富版式文章会带 rich_content，优先使用
    richContent: row.rich_content as any || undefined,
  };
}

/**
 * 静态文章原本不带分类，导致它们在分类页里"消失"。
 * 这里按 slug 补上归属；没列出的保持 null（如公司新闻类）。
 */
const STATIC_POST_CATEGORY: Record<string, BlogCategorySlug> = {
  "smart-circuit-breaker-vs-traditional-breaker": "comparisons",
  "choose-right-mcb": "selection-guides",
  "understanding-spd-surge": "product-knowledge",
  "ats-modern-distribution": "product-knowledge",
  "solar-combiner-box-safety": "application-scenarios",
  "energy-meter-selection": "selection-guides",
};

function normalizeStaticBlogPost(post: StaticBlogPost): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    seoTitle: post.seoTitle || post.title,
    seoDescription: post.seoDescription,
    subKeywords: [],
    articleType: STATIC_POST_CATEGORY[post.slug] ?? null,
    date: post.date,
    ...articleCover(post.image, post.title),
    excerpt: post.excerpt,
    wordCount: 0,
    readingTime: 0,
    intent: post.intent,
    body: post.body.map((section) => ({
      heading: section.heading,
      paragraphs: section.paragraphs || [],
      bullets: section.bullets || [],
    })),
    relatedProducts: post.relatedProducts || [],
    faq: post.faq || [],
    internalLinks: [],
    externalLinks: [],
  };
}

export function fallbackBlogPosts(): BlogPost[] {
  return staticBlogPosts.map(normalizeStaticBlogPost);
}

export function fallbackBlogPost(slug: string): BlogPost | undefined {
  return fallbackBlogPosts().find((post) => post.slug === slug);
}

/**
 * 把采购导航式文章转换成列表页可用的 BlogPost 形态。
 *
 * 这类文章正文结构特殊（卡片 / 表格 / 采购导航），不走 body 的
 * markdown 渲染，因此这里只提供列表卡片与分类统计所需的字段。
 */
function normalizeRichBlogArticle(article: RichBlogArticle): BlogPost {
  return {
    slug: article.slug,
    title: article.title,
    seoTitle: article.seoTitle,
    seoDescription: article.seoDescription,
    subKeywords: [],
    articleType: "selection-guides",
    date: article.date,
    image: article.heroImage,
    coverImageAlt: article.heroImageAlt,
    excerpt: article.lead,
    wordCount: 0,
    readingTime: article.readingTime,
    intent: article.intent,
    body: [],
    relatedProducts: article.relatedProducts,
    faq: article.faq,
    internalLinks: [],
    externalLinks: [],
    status: "published",
  };
}

export function richBlogPosts(): BlogPost[] {
  const builtin = getRichBlogArticles().map(normalizeRichBlogArticle);
  // 工作台静态发布的文章：沿用文章自带的分类与卡片封面
  const studio = getStudioRichArticles().map((article) => ({
    ...normalizeRichBlogArticle(article),
    articleType: normalizeBlogCategory(article.category) ?? "selection-guides",
    image: article.heroImageCard || article.heroImage,
  }));
  const seen = new Set(builtin.map((post) => post.slug));
  return [...builtin, ...studio.filter((post) => !seen.has(post.slug))];
}

export async function fetchSupabaseBlogRows(
  path: string,
  key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  opts: SupabaseFetchOptions = {}
) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl || !key) {
    throw new Error("Supabase blog configuration is missing");
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      ...(opts.headers || {}),
    },
  });

  const text = await response.text();
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  if (!response.ok) {
    const message =
      data && typeof data === "object" && "message" in data
        ? String((data as { message?: unknown }).message)
        : response.statusText;
    throw new Error(`Supabase blog error: ${message}`);
  }

  return data as Array<Record<string, unknown>>;
}

export async function fetchPublishedBlogPosts() {
  const rows = await fetchSupabaseBlogRows(
    "blog_posts?status=eq.published&order=published_at.desc&select=*",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { next: { revalidate: BLOG_REVALIDATE_SECONDS } }
  );
  return rows.map(normalizeBlogPost);
}

export async function fetchPublishedBlogPost(slug: string) {
  const rows = await fetchSupabaseBlogRows(
    `blog_posts?slug=eq.${encodeURIComponent(slug)}&status=eq.published&select=*`,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { next: { revalidate: BLOG_REVALIDATE_SECONDS } }
  );
  return rows[0] ? normalizeBlogPost(rows[0]) : undefined;
}

/** 按发布日期倒序排列，列表页、分类页与 sitemap 共用。 */
function sortByDateDesc(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * 把采购导航式文章并入列表，slug 去重。
 * 这类文章的正文由专门模版渲染，此处只负责让它们出现在列表页与分类页。
 */
function mergeRichPosts(posts: BlogPost[]): BlogPost[] {
  const merged = [...posts];
  const seen = new Set(merged.map((post) => post.slug));

  for (const rich of richBlogPosts()) {
    if (!seen.has(rich.slug)) {
      merged.push(rich);
      seen.add(rich.slug);
    }
  }

  return sortByDateDesc(merged);
}

/**
 * 把写在代码里的静态文章并入列表，slug 去重。
 *
 * 这些文章不在 Supabase 中，动态流程带不出它们；但它们已经发布、且多数已被
 * 搜索引擎收录，必须出现在列表页与 sitemap 中，否则就是站内孤儿页面
 * —— sitemap 里有、能访问，站内却没有任何入口。
 *
 * slug 冲突时保留先并入的那一份（即 Supabase 版本，它是可编辑的最新内容）。
 */
function mergeStaticPosts(posts: BlogPost[]): BlogPost[] {
  const merged = [...posts];
  const seen = new Set(merged.map((post) => post.slug));

  for (const post of fallbackBlogPosts()) {
    if (!seen.has(post.slug)) {
      merged.push(post);
      seen.add(post.slug);
    }
  }

  return sortByDateDesc(merged);
}

/**
 * 列表页 / 分类页 / sitemap 的统一数据源。
 *
 * 三路合并：Supabase 动态文章（主）+ 采购导航式文章 + 代码内静态文章。
 * Supabase 不可用时自动降级为「采购导航 + 静态」，站点不会因此空白或构建失败。
 */
export async function getPublishedBlogPostsWithFallback() {
  try {
    return mergeStaticPosts(mergeRichPosts(await fetchPublishedBlogPosts()));
  } catch (error) {
    console.warn("Falling back to static blog posts:", error);
    return mergeStaticPosts(mergeRichPosts([]));
  }
}

/** The homepage cards don't need article bodies, FAQs or rich layouts. Keep
 * the same slug de-duplication and ordering as the full editorial listing. */
export async function getLatestBlogCards(): Promise<BlogPost[]> {
  let posts: BlogPost[] = [];
  try {
    const rows = await fetchSupabaseBlogRows(
      "blog_posts?status=eq.published&order=published_at.desc&select=slug,title,published_at,updated_at,created_at,article_type,cover_image_url,image_url",
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      { next: { revalidate: BLOG_REVALIDATE_SECONDS }, signal: AbortSignal.timeout(4000) }
    );
    posts = rows.map(normalizeBlogPost);
  } catch {
    // A slow CMS must not hold up the rest of the homepage.
    console.warn("Using local homepage articles because the blog summary feed was unavailable.");
  }
  return mergeStaticPosts(mergeRichPosts(posts)).slice(0, 3);
}

export async function getPublishedBlogPostWithFallback(slug: string) {
  try {
    return (await fetchPublishedBlogPost(slug)) || fallbackBlogPost(slug);
  } catch (error) {
    console.warn("Falling back to static blog post:", error);
    return fallbackBlogPost(slug);
  }
}

export async function getAllBlogSlugsWithFallback() {
  const posts = await getPublishedBlogPostsWithFallback();
  return posts.map((post) => ({ slug: post.slug }));
}

export function isRemoteImageUrl(url: string) {
  return /^https?:\/\//i.test(url);
}

export function getAbsoluteUrl(url: string, siteUrl: string) {
  if (isRemoteImageUrl(url)) return url;
  return `${siteUrl}${url.startsWith("/") ? url : `/${url}`}`;
}

export function getBlogCategoryDescription(slug: string, t?: BlogCategoryTranslator) {
  return translateCategoryField(slug, "description", t) || BLOG_CATEGORY_DESCRIPTIONS[slug] || "";
}

export function getBlogCategoryColor(category: string | null): { color: string; background: string } {
  const normalized = normalizeBlogCategory(category);

  switch (normalized) {
    case "selection-guides":
      return { color: "#059669", background: "#d1fae5" }; // green
    case "comparisons":
      return { color: "#2563eb", background: "#dbeafe" }; // blue
    case "product-knowledge":
      return { color: "#7c3aed", background: "#ede9fe" }; // purple
    case "application-scenarios":
      return { color: "#ea580c", background: "#fed7aa" }; // orange
    case "faqs":
      return { color: "#64748b", background: "#e2e8f0" }; // gray
    default:
      return { color: "var(--green)", background: "var(--green-soft, #f1faf3)" };
  }
}

export const POSTS_PER_PAGE = 12;

export function paginatePosts<T>(posts: T[], page: number, perPage: number = POSTS_PER_PAGE) {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  return {
    posts: posts.slice(start, end),
    totalPages: Math.ceil(posts.length / perPage),
    currentPage: page,
    totalPosts: posts.length,
  };
}

/**
 * 产品线维度：不额外打标签，直接从文章的 relatedProducts 推导。
 * key 用于 URL 查询参数 /blog?line=spd
 */
export const BLOG_PRODUCT_LINES: Array<{ key: string; label: string; category: string }> = [
  { key: "mcb", label: "MCB", category: "MCB" },
  { key: "rcbo", label: "RCBO", category: "RCBO" },
  { key: "spd", label: "SPD", category: "SPD" },
  { key: "ats", label: "ATS", category: "ATS" },
  { key: "combiner-box", label: "Combiner Box", category: "Combiner Box" },
  { key: "energy-meter", label: "Energy Meter", category: "Energy Meter" },
  { key: "voltage-protector", label: "Voltage Protector", category: "Voltage Protector" },
];

export function getBlogPostProductLines(post: Pick<BlogPost, "relatedProducts">): string[] {
  const keys = new Set<string>();
  for (const slug of post.relatedProducts || []) {
    const product = siteProducts.find((item) => item.slug === slug);
    const line = BLOG_PRODUCT_LINES.find((l) => l.category === product?.category);
    if (line) keys.add(line.key);
  }
  return [...keys];
}

export function countBlogPostsByProductLine(posts: Array<Pick<BlogPost, "relatedProducts">>) {
  const counts: Record<string, number> = {};
  for (const post of posts) {
    for (const key of getBlogPostProductLines(post)) counts[key] = (counts[key] || 0) + 1;
  }
  return counts;
}

export function filterBlogPostsByProductLine<T extends Pick<BlogPost, "relatedProducts">>(posts: T[], key: string) {
  return posts.filter((post) => getBlogPostProductLines(post).includes(key));
}
