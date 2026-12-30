import { expect, it } from "@jest/globals";
import { fallbackBlogPosts, richBlogPosts } from "@/lib/blog";
import { localizedBlogPost, localizedRichArticle } from "@/lib/blog-locale";
import { localizedBlogHtml, resolveBlogLinks, russianBlogInline } from "@/lib/blog-links";
import { getRichBlogArticles as rcbo } from "@/data/blog/rcbo-au-nz-guide";
import { getRichBlogArticles as studio } from "@/data/blog/rich";
import { buyerAction } from "@/app/[locale]/blog/components/buyer-action";

it("keeps the source, the images and the product associations intact when translating cards", () => {
  for (const post of [...fallbackBlogPosts(), ...richBlogPosts()]) {
    const ru = localizedBlogPost(post, "ru");
    expect(localizedBlogPost(post, "en")).toBe(post);
    expect(ru.slug).toBe(post.slug);
    expect(ru.image).toBe(post.image);
    expect(ru.relatedProducts).toEqual(post.relatedProducts);
    for (const label of [ru.title, ru.seoTitle, ru.seoDescription, ru.excerpt, ru.coverImageAlt]) {
      expect(label).toMatch(/[А-Яа-яЁё]/);
    }
    expect(ru.body).toHaveLength(post.body.length);
    expect(ru.faq).toHaveLength(post.faq.length);
    ru.body.forEach((section, i) => {
      expect(section.heading).toMatch(/[А-Яа-яЁё]/);
      expect(section.paragraphs).toHaveLength(post.body[i].paragraphs.length);
      expect(section.bullets).toHaveLength(post.body[i].bullets.length);
    });
  }
});

it("keeps the original headings' IDs, diagrams, references and calls to action in Russian guides", () => {
  for (const article of [...rcbo(), ...studio()]) {
    const ru = localizedRichArticle(article, "ru");
    expect(localizedRichArticle(article, "en")).toBe(article);
    expect(ru.sections.map((s) => s.id)).toEqual(article.sections.map((s: { id: string }) => s.id));
    expect(ru.references.map((r) => r.url)).toEqual(article.references.map((r: { url: string }) => r.url));
    expect(ru.title).toMatch(/[А-Яа-яЁё]/);
    expect(ru.heroImage).toBe(article.heroImage);
    const urls = (data: unknown) => JSON.stringify(data).match(/"(?:href|url|webp|png)":"[^"]+"/g);
    expect(urls(ru.sections)).toEqual(urls(article.sections));
    for (const section of ru.sections) expect(section.heading).toMatch(/[А-Яа-яЁё]/);
  }

  const translated = localizedRichArticle(rcbo()[0], "ru");
  const steps = translated.sections.find((s) => s.id === "buy")!.blocks.find((b) => b.kind === "purchaseSteps")!;
  const action = buyerAction(translated.slug, "buy", steps, "ru");
  expect(action.kind === "purchaseSteps" && action.items.at(-1)?.href).toBe("/products/rcbo-australia-new-zealand#rcbo-bulk-quote");
});

it("localizes raw anchors and Markdown list items without changing assets or external links", () => {
  const raw = '<a href="/products/dc-mcb#model"><img src="/images/product.webp"></a>';
  expect(localizedBlogHtml(raw, "en")).toBe(raw);
  expect(localizedBlogHtml(raw, "ru")).toBe(raw.replace("/products/", "/ru/products/"));
  const fixed = '<a href="/ru/products">Каталог</a><a href="https://webstore.iec.ch/">IEC</a>';
  expect(localizedBlogHtml(fixed, "ru")).toBe(fixed);

  const post = fallbackBlogPosts().find((entry) => entry.slug === "tpkele-snec-2026")!;
  const bullet = localizedBlogPost(post, "ru").body.flatMap((s) => s.bullets).find((s) => s.includes("/products/dc-mcb"))!;
  const html = russianBlogInline(bullet);
  expect(html).toContain('href="/ru/products/dc-mcb"');
  expect(html).not.toContain("](");
  expect(resolveBlogLinks([{ title: "Old", url: "/blog/mcb-selection-guide" }], post.slug, "ru")[0].title).toMatch(/Выбор/);
});
