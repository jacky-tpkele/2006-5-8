import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { buyerGuide } from "@/data/buyer-guides";
import { GuideProductLinks } from "@/components/GuideProductLinks";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import { ConfiguratorCta, anyCtaItemForProduct, blogCtaItem } from "@/components/box-configurator/ConfiguratorLink";
import { findProduct, site } from "@/data/site";
import { getProduct } from "@/lib/i18n";
import { localizedBlogPost, localizedRichArticle } from "@/lib/blog-locale";
import { localizedPath, alternateLanguages } from "@/lib/locale-path";
import {
  getAbsoluteUrl,
  getAllBlogSlugsWithFallback,
  getBlogCategoryHref,
  getBlogCategoryLabel,
  getPublishedBlogPostWithFallback,
} from "@/lib/blog";
import { renderMarkdownBlockHtml } from "@/lib/markdown";
import { resolveBlogLinks, blogProductLabel, localizedBlogHtml, russianBlogInline } from "@/lib/blog-links";
import RichBlogArticle from "../components/RichBlogArticle";
import {
  type RichBlogArticle as RichArticle,
  getRichBlogArticle as getBuiltinRichArticle,
  getRichBlogSlugs as getBuiltinRichSlugs,
} from "@/data/blog/rcbo-au-nz-guide";
import {
  getRichBlogArticle as getStudioRichArticle,
  getRichBlogSlugs as getStudioRichSlugs,
} from "@/data/blog/rich";

// 内置的采购导航式文章 + 工作台静态发布的文章
function getRichBlogArticle(slug: string, locale: string) {
  const article = getBuiltinRichArticle(slug) ?? getStudioRichArticle(slug);
  return article && localizedRichArticle(article, locale);
}

async function getArticle(slug: string, locale: string) {
  const source = await getPublishedBlogPostWithFallback(slug);
  return source && localizedBlogPost(source, locale);
}
const getRichBlogSlugs = () => [...getBuiltinRichSlugs(), ...getStudioRichSlugs()];

function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

type RouteParams = { slug: string; locale: string };

export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getAllBlogSlugsWithFallback();
  // 采购导航式文章不在 Supabase / 静态列表中，单独并入，保证能被静态预渲染
  const richSlugs = getRichBlogSlugs().map((slug) => ({ slug }));
  const seen = new Set(posts.map((post) => post.slug));
  return [...posts, ...richSlugs.filter((item) => !seen.has(item.slug))];
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { slug, locale } = await params;

  // 采购导航式文章：使用集成包指定的 title / description / canonical
  const rich = getRichBlogArticle(slug, locale);
  if (rich) {
    const route = `/blog/${rich.slug}`;
    return {
      // absolute 绕开布局的 "%s | TPKELE" 模板：集成包已指定完整标题，
      // 否则会渲染成 "... | TPKELE | TPKELE"
      title: { absolute: rich.seoTitle },
      description: rich.seoDescription,
      alternates: {
        canonical: localizedPath(route, locale),
        languages: alternateLanguages(route),
      },
      openGraph: {
        type: "article",
        title: rich.seoTitle,
        description: rich.seoDescription,
        url: `${site.url}${localizedPath(route, locale)}`,
        images: [{ url: getAbsoluteUrl(rich.heroImage, site.url) }],
        publishedTime: rich.date,
        ...(locale === "ru" ? { locale: "ru_RU" } : {}),
      },
      twitter: {
        title: rich.seoTitle,
        description: rich.seoDescription,
        images: [getAbsoluteUrl(rich.heroImage, site.url)],
      },
    };
  }

  const post = await getArticle(slug, locale);
  if (!post) return { title: locale === "ru" ? "Статья не найдена" : "Article not found" };

  const route = `/blog/${post.slug}`;
  const guide = locale === "en" ? buyerGuide(slug) : undefined;
  const seoTitle = guide?.title ?? post.seoTitle ?? post.title;
  const description = guide?.description ?? post.seoDescription;

  return {
    title: pageTitle(seoTitle),
    description,
    alternates: {
      canonical: localizedPath(route, locale),
      languages: alternateLanguages(route),
    },
    openGraph: {
      type: "article",
      title: seoTitle,
      description,
      url: `${site.url}${localizedPath(route, locale)}`,
      images: [{ url: getAbsoluteUrl(post.image, site.url) }],
      publishedTime: post.date,
      ...(locale === "ru" ? { locale: "ru_RU" } : {}),
    },
    twitter: {
      title: seoTitle,
      description,
      images: [getAbsoluteUrl(post.image, site.url)],
    },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<RouteParams> }) {
  const { slug, locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const ru = locale === "ru";
  function inline(text: string) {
    const html = ru && russianBlogInline(text);
    return html ? <span dangerouslySetInnerHTML={{ __html: html }} /> : text;
  }
  const canonical = site.url + localizedPath(`/blog/${slug}`, locale);
  const breadcrumbs = [
    { "@type": "ListItem", position: 1, name: t("breadcrumbHome"), item: ru ? site.url + "/ru" : site.url },
    { "@type": "ListItem", position: 2, name: t("breadcrumbBlog"), item: site.url + localizedPath("/blog", locale) },
  ];

  // 采购导航式文章：使用专属模版（sticky 采购导航 / On This Page / 资源联动）
  const builtIn = getRichBlogArticle(slug, locale);
  const post = builtIn ? undefined : await getArticle(slug, locale);
  const rich: RichArticle | undefined = builtIn ?? (ru ? post?.richContent : undefined);
  if (rich) {
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: rich.title,
      description: rich.seoDescription,
      image: rich.schemaImages?.length ? rich.schemaImages : [getAbsoluteUrl(rich.heroImage, site.url)],
      datePublished: rich.date,
      dateModified: rich.date,
      inLanguage: locale,
      about: rich.about,
      author: { "@type": "Organization", name: site.name, url: site.url },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ...breadcrumbs,
        { "@type": "ListItem", position: 3, name: rich.title, item: canonical },
      ],
    };

    const faqSchema = rich.faq?.length ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: rich.faq.map((item: { question: string; answer: string }) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    } : null;

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
        />
        {faqSchema && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
        )}
        <RichBlogArticle
          article={rich}
          locale={locale}
          labels={{
            home: t("breadcrumbHome"),
            blog: t("breadcrumbBlog"),
            onThisPage: t("onThisPage"),
            nextBuyerStep: t("nextBuyerStep"),
            faqHeading: t("faqHeading"),
            relatedHeading: t("relatedHeading"),
            ctaEyebrow: t("ctaEyebrow"),
            ctaTitle: t("ctaTitle"),
            readMore: t("readArticle"),
          }}
          categoryLabel={builtIn ? getBlogCategoryLabel("selection-guides", t) : undefined}
          categoryHref={builtIn ? "/blog/selection-guides" : undefined}
        />
      </>
    );
  }

  if (!post) notFound();

  // 如果是工作台发布的富版式文章，用富版式渲染
  if (post.richContent) {
    return (
      <RichBlogArticle
        article={post.richContent}
        labels={{
          home: t("breadcrumbHome"),
          blog: t("breadcrumbBlog"),
          onThisPage: t("onThisPage"),
          nextBuyerStep: t("nextBuyerStep"),
          faqHeading: t("faqHeading"),
          relatedHeading: t("relatedHeading"),
          ctaEyebrow: t("ctaEyebrow"),
          ctaTitle: t("ctaTitle"),
          readMore: t("readArticle"),
        }}
        locale={locale}
      />
    );
  }

  const internalLinks = resolveBlogLinks(post.internalLinks, post.slug, locale);
  const guide = buyerGuide(post.slug);
  const productLabel = guide && blogProductLabel(guide.product, locale);
  const related = post.relatedProducts
    .map((productSlug: string) => locale === "ru" ? getProduct(productSlug, locale) : findProduct(productSlug))
    .filter((product): product is NonNullable<ReturnType<typeof getProduct>> => Boolean(product));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    inLanguage: locale,
    description: locale === "en" && guide ? guide.description : post.seoDescription,
    image: getAbsoluteUrl(post.image, site.url),
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...breadcrumbs,
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  const faqSchema = post.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  const formattedDate = new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(post.date));

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      {faqSchema ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      ) : null}

      <article className="section blog-article">
        <header className="blog-article-head">
          <nav className="blog-article-crumbs" aria-label={ru ? "Навигационная цепочка" : "Breadcrumb"}>
            <Link href="/">{t("breadcrumbHome")}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">{t("breadcrumbBlog")}</Link>
            {post.articleType ? (
              <>
                <span aria-hidden="true">/</span>
                <Link href={getBlogCategoryHref(post.articleType)}>
                  {getBlogCategoryLabel(post.articleType, t) || post.articleType}
                </Link>
              </>
            ) : null}
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.title}</span>
          </nav>
          <time dateTime={post.date}>{formattedDate}</time>
          <h1>{post.title}</h1>
          <p className="blog-article-lede">{!ru && guide ? guide.description : post.excerpt}</p>
        </header>

        <GuideProductLinks slug={post.slug} locale={locale} />
        {post.slug === "tpkele-snec-2026" && post.image.endsWith("/dc-spd-2p-1.webp") ? (
          <figure className="blog-catalogue-example">
            <Image src={post.image} alt={post.coverImageAlt} width={320} height={320} priority />
            <figcaption>
              <Link href="/products/dc-spd-2p">
                {locale === "ru" ? "Пример из каталога · Двухполюсное УЗИП постоянного тока" : "Catalogue example · Two-pole DC surge protector"}
                {" →"}
              </Link>
            </figcaption>
          </figure>
        ) : (
          <Image className="blog-article-hero" src={post.image} alt={post.coverImageAlt || post.title} width={1200} height={540} priority />
        )}

        <div className="blog-article-body">
          {post.body.map((section, index) => (
            <section key={index}>
              <h2>{inline(section.heading)}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => {
                const markup = (text: string) => ({ __html: localizedBlogHtml(renderMarkdownBlockHtml(text), locale) });
                if (ru && /^1\. /.test(paragraph) && paragraph.includes("\n2. ")) {
                  return (
                    <ol key={paragraphIndex}>
                      {paragraph.split(/\n(?=\d+\. )/).map((item, i) => (
                        <li key={i} dangerouslySetInnerHTML={markup(item.replace(/^\d+\. /, ""))} />
                      ))}
                    </ol>
                  );
                }
                return <div key={paragraphIndex} dangerouslySetInnerHTML={markup(paragraph)} />;
              })}
              {section.bullets.length ? (
                <ul>
                  {section.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>{inline(bullet)}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {post.faq.length ? (
            <section>
              <h2>{ru ? t("faqHeading") : "Frequently Asked Questions"}</h2>
              <dl className="blog-article-faq">
                {post.faq.map((item, index) => (
                  <Fragment key={index}>
                    <dt>{item.question}</dt>
                    <dd>{item.answer}</dd>
                  </Fragment>
                ))}
              </dl>
            </section>
          ) : null}

          {internalLinks.length > 0 ? (
            <section>
              <h2>{ru ? "Материалы по теме" : "Related Resources"}</h2>
              <ul className="blog-article-links">
                {internalLinks.map((link) => (
                  <li key={link.url}>
                    <Link href={link.url} className="text-link">
                      {link.title}
                    </Link>
                    {link.reason ? <p className="text-muted">{link.reason}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {post.externalLinks.length > 0 ? (
            <section>
              <h2>{ru ? "Источники и справочные материалы" : "References & Resources"}</h2>
              <ul className="blog-article-links">
                {post.externalLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-link">
                      {link.title}
                    </a>
                    {link.reason ? <p className="text-muted">{link.reason}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {related.length > 0 ? (
          <aside className="blog-article-related">
            <h2>{ru ? t("relatedHeading") : "Related Products"}</h2>
            <div className="blog-article-related-grid">
              {related.map((product) => (
                <Link key={product.slug} href={`/products/${product.slug}`} className="blog-article-related-card">
                  <Image src={product.image} alt={product.name} width={200} height={200} />
                  <div>
                    <strong>{product.name}</strong>
                    <span>{product.application}</span>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        ) : null}

        {(() => {
          const item = blogCtaItem[post.slug] ?? related.map(anyCtaItemForProduct).find(Boolean);
          return item ? <ConfiguratorCta locale={locale} item={item} wrap={false} /> : null;
        })()}

        <div className="blog-article-cta">
          <p className="eyebrow">{productLabel ?? (locale === "ru" ? "Запрос по проекту" : "Project inquiry")}</p>
          <h2>{locale === "ru" ? "Укажите модель, количество и страну доставки" : "Tell us the model, quantity and delivery country"}</h2>
          <InquiryModal triggerLabel={locale === "ru" ? "Запросить цену" : "Request a quote"} triggerClassName="btn primary" product={productLabel} intent="quote" />
        </div>
      </article>
    </main>
  );
}
