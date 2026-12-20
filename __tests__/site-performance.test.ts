import { afterEach, expect, it, jest } from "@jest/globals";
import { getLatestBlogCards, getPublishedBlogPostsWithFallback } from "@/lib/blog";
import { renderMarkdownInlineHtml } from "@/lib/markdown";

afterEach(() => { jest.restoreAllMocks(); });

function useFixture() {
  jest.replaceProperty(process, "env", {
    ...process.env,
    NEXT_PUBLIC_SUPABASE_URL: "https://fixture.invalid",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "test-only",
  });
  return jest.spyOn(globalThis, "fetch");
}

it("requests published card data only and preserves the full feed's ordering", async () => {
  const feed = useFixture();
  const records = [1, 3, 2, 4].map(n => ({
    slug: "test-" + n, title: "Article " + n, published_at: "2099-12-0" + n,
    article_type: "product-knowledge", image_url: "/test.png",
  }));
  feed.mockImplementation(async () => Response.json(records));
  const cards = await getLatestBlogCards();
  const [url, options] = feed.mock.calls[0];
  const params = new URL(String(url)).searchParams;
  expect(params.get("status")).toBe("eq.published");
  expect(params.get("select")).toContain("cover_image_url");
  expect(params.get("select")).not.toMatch(/content|\*|faq/);
  expect(options?.signal).toBeInstanceOf(AbortSignal);
  expect(cards.map(p => p.slug)).toEqual(["test-4", "test-3", "test-2"]);
  expect(cards).toEqual((await getPublishedBlogPostsWithFallback()).slice(0, 3));
});

it("shows local cards if the remote request times out", async () => {
  const feed = useFixture();
  const timeout = jest.spyOn(AbortSignal, "timeout");
  jest.spyOn(console, "warn").mockImplementation(() => undefined);
  feed.mockRejectedValue(new DOMException("Timed out", "TimeoutError"));
  expect(await getLatestBlogCards()).toHaveLength(3);
  expect(timeout).toHaveBeenCalledWith(4000);
  expect(feed).toHaveBeenCalledTimes(1);
});

it.each([
  ["/products/category/mcb/ac-mcb", "/products/ac-mcb"],
  ["/ru/products/category/mcb/dc-mcb#orders", "/ru/products/dc-mcb#orders"],
  ["/products/category/mcb/smart-circuit-breaker", "/products/category/mcb/smart-circuit-breaker"],
  ["https://example.org/products/category/mcb/ac-mcb", "https://example.org/products/category/mcb/ac-mcb"],
])("avoids legacy series redirects in Markdown for %s", (url, expected) => {
  expect(renderMarkdownInlineHtml("[MCB](" + url + ")")).toContain('href="' + expected + '"');
});
