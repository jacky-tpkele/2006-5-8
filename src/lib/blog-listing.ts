import { localizedBlogPost } from "@/lib/blog-locale";
import { cache } from "react";
import { notFound } from "next/navigation";
import {
  BLOG_CATEGORY_ORDER, BLOG_PRODUCT_LINES, countBlogPostsByCategory, filterBlogPostsByCategory,
  filterBlogPostsByProductLine, getPublishedBlogPostsWithFallback, paginatePosts,
} from "@/lib/blog";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";

// These old slugs now redirect to guides. Match the exclusions in the main sitemap.
const movedToGuides = new Set([
  "solar-dc-circuit-breaker-selection", "mcb-selection-guide",
  "dc-circuit-breaker-selection-guide", "pv-combiner-box-guide",
]);

export const publishedBlogIndex = cache(async () => {
  const posts = (await getPublishedBlogPostsWithFallback()).filter((post) => !movedToGuides.has(post.slug));
  const counts = countBlogPostsByCategory(posts);
  const categories = BLOG_CATEGORY_ORDER.filter((slug) => counts[slug] > 0);
  return { posts, counts, categories };
});

export type BlogListingProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string | string[]; line?: string | string[] }>;
};

export function blogListPath(basePath: string, page: number, line?: string) {
  const query = new URLSearchParams();
  if (line) query.set("line", line);
  if (page > 1) query.set("page", String(page));
  return query.size ? basePath + "?" + query : basePath;
}

export async function blogListing({ params, searchParams }: BlogListingProps, category?: string) {
  const { locale } = await params;
  const { page = "1", line } = await searchParams;
  if (typeof page !== "string" || !/^[1-9]\d*$/.test(page)) notFound();
  const currentPage = Number(page);
  const { posts, counts, categories } = await publishedBlogIndex();
  const activeLine = category ? undefined : BLOG_PRODUCT_LINES.find((item) => item.key === line);
  const matches = category ? filterBlogPostsByCategory(posts, category)
    : activeLine ? filterBlogPostsByProductLine(posts, activeLine.key) : posts;

  // Only display featured posts on page one, but exclude them from every page's offset.
  const featuredCount = !activeLine && matches.length > 3 ? 3 : 0;
  const featured = currentPage === 1 ? matches.slice(0, featuredCount) : [];
  const { posts: listPosts, totalPages } = paginatePosts(matches.slice(featuredCount), currentPage);
  if (currentPage > Math.max(1, totalPages)) notFound();

  const basePath = category ? "/blog/" + category : "/blog";
  const path = blogListPath(basePath, currentPage, activeLine?.key);
  const alternates = { canonical: localizedPath(path, locale), languages: alternateLanguages(path) };
  const pageSuffix = currentPage > 1 ? ` · ${locale === "ru" ? "Страница" : "Page"} ${currentPage}` : "";
  return {
    locale, posts, counts, categories, activeLine, currentPage, totalPages,
    featured: featured.map((post) => localizedBlogPost(post, locale)),
    listPosts: listPosts.map((post) => localizedBlogPost(post, locale)),
    matchCount: matches.length, basePath, alternates, pageSuffix,
  };
}
