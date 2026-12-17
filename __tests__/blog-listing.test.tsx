import { beforeEach, expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import BlogPage, { generateMetadata as blogMetadata } from "@/app/[locale]/blog/page";
import { generateMetadata as guidesMetadata } from "@/app/[locale]/blog/selection-guides/page";
import { generateMetadata as faqMetadata } from "@/app/[locale]/blog/faqs/page";
import { GET as aiSitemap } from "@/app/sitemap-ai.xml/route";
import { BlogCategoryPage } from "@/components/BlogCategoryPage";
import { getPublishedBlogPostsWithFallback, type BlogPost } from "@/lib/blog";
import { blogListing, type BlogListingProps } from "@/lib/blog-listing";

jest.mock("@/lib/blog", () => ({
  ...jest.requireActual<typeof import("../src/lib/blog")>("../src/lib/blog"),
  getPublishedBlogPostsWithFallback: jest.fn(),
}));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next/navigation", () => ({ notFound: () => { throw new Error("404"); } }));
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("@/components/PageTitle", () => ({ PageTitle: () => null }));
jest.mock("@/components/BlogCard", () => ({ BlogFeatured: () => null, BlogCard: () => null }));
Object.assign(globalThis, { React });

function props(page = "1", locale = "en", line?: string): BlogListingProps {
  return { params: Promise.resolve({ locale }), searchParams: Promise.resolve({ page, line }) };
}
const articles = Array.from({ length: 28 }, (_, i) => ({
  slug: "guide-" + (i + 1), articleType: "selection-guides", relatedProducts: ["ac-mcb-1p"],
})) as BlogPost[];
const load = jest.mocked(getPublishedBlogPostsWithFallback);
beforeEach(() => { load.mockResolvedValue(articles); });

it.each([undefined, "selection-guides"])("lists every article exactly once with three featured posts (%s)", async (category) => {
  const pages = await Promise.all(["1", "2", "3"].map((number) => blogListing(props(number), category)));
  expect(pages.map((page) => page.totalPages)).toEqual([3, 3, 3]);
  expect(pages.map((page) => page.featured.length)).toEqual([3, 0, 0]);
  expect(pages.map((page) => page.listPosts.length)).toEqual([12, 12, 1]);
  expect(pages.flatMap((page) => [...page.featured, ...page.listPosts])).toEqual(articles);
});

it("uses matching English and Russian page numbers, with page one at the clean URL", async () => {
  expect((await blogMetadata(props())).alternates?.canonical).toBe("/blog");
  expect((await blogMetadata(props("2", "ru"))).alternates?.canonical).toBe("/ru/blog?page=2");
  const meta = await guidesMetadata(props("2", "ru"));
  expect(meta.alternates).toEqual({
    canonical: "/ru/blog/selection-guides?page=2",
    languages: {
      en: "/blog/selection-guides?page=2", ru: "/ru/blog/selection-guides?page=2",
      "x-default": "/blog/selection-guides?page=2",
    },
  });
  expect(meta.title).toEqual({ absolute: expect.stringContaining("Страница 2") });
});

it("paginates product filters without reserving featured cards or copying unrelated parameters", async () => {
  const page = props("2", "ru", "mcb");
  const data = await blogListing(page);
  expect(data.listPosts).toEqual(articles.slice(12, 24));
  expect(data.alternates.canonical).toBe("/ru/blog?line=mcb&page=2");
  const html = renderToStaticMarkup(await BlogPage(page));
  expect(html).toContain('href="/blog?line=mcb"');
  expect(html).toContain('href="/blog?line=mcb&amp;page=3"');
  expect(html).toContain("Предыдущая страница");
  expect((await blogMetadata(props("1", "en", "unknown"))).alternates?.canonical).toBe("/blog");
});

it.each(["0", "-1", "2abc", "1.2", "4", "99999"])("returns notFound for invalid or out-of-range page %s", async (page) => {
  await expect(BlogPage(props(page))).rejects.toThrow("404");
  await expect(guidesMetadata(props(page))).rejects.toThrow("404");
  await expect(BlogCategoryPage({ ...props(page), category: "selection-guides" })).rejects.toThrow("404");
});

it("keeps an empty category available without promoting it, then restores it when published", async () => {
  load.mockResolvedValue([...articles, { slug: "mcb-selection-guide", articleType: "faqs" } as BlogPost]);
  const menu = async () => renderToStaticMarkup(await BlogCategoryPage({ ...props(), category: "selection-guides" }));
  expect(await menu()).not.toContain("/blog/faqs");
  expect(renderToStaticMarkup(await BlogPage(props()))).not.toContain("/blog/faqs");
  expect((await faqMetadata(props())).robots).toMatchObject({ index: false });
  const xml = await (await aiSitemap()).text();
  expect(xml).not.toContain("/blog/faqs");
  expect(xml).not.toContain("/products/category/mcb/");
  for (const slug of ["ac-mcb", "dc-mcb", "ac-spd", "dc-spd"]) expect(xml).toContain("/products/" + slug + "</loc>");

  load.mockResolvedValue([...articles, { ...articles[0], slug: "buyer-faq", articleType: "faq" }]);
  expect(await menu()).toContain("/blog/faqs");
  expect(renderToStaticMarkup(await BlogPage(props()))).toContain("/blog/faqs");
  expect((await faqMetadata(props())).robots).toBeUndefined();
  expect(await (await aiSitemap()).text()).toContain("/blog/faqs");
});
