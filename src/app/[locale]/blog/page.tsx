import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { blogListing, type BlogListingProps } from "@/lib/blog-listing";
import { blogProductLabel } from "@/lib/blog-links";
import { pageTitle } from "@/lib/search-metadata";
import { Link } from "@/i18n/navigation";
import { PageTitle } from "@/components/PageTitle";
import { BlogPagination } from "@/components/BlogPagination";
import { BlogCard, BlogFeatured } from "@/components/BlogCard";
import {
  BLOG_PRODUCT_LINES,
  countBlogPostsByProductLine,
  getBlogCategoryDescription,
  getBlogCategoryLabel,
  type BlogPost,
} from "@/lib/blog";

export async function generateMetadata(props: BlogListingProps): Promise<Metadata> {
  const { locale, activeLine, alternates, pageSuffix, matchCount } = await blogListing(props);
  const t = await getTranslations({ locale, namespace: "blog" });

  const title = (activeLine ? t("filteredBy", { line: blogProductLabel(activeLine.label, locale) }) : t("seoTitle")) + pageSuffix;
  const description = t("seoDescription");
  return {
    title: pageTitle(title),
    description,
    ...(locale === "ru" ? {
      openGraph: { title, description, url: alternates.canonical, locale: "ru_RU" },
      twitter: { title, description },
    } : {}),
    alternates,
    ...(matchCount === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function BlogPage(props: BlogListingProps) {
  const { locale, posts, counts, categories, activeLine, featured, listPosts, currentPage, totalPages } = await blogListing(props);

  const t = await getTranslations({ locale, namespace: "blog" });
  const tr = (key: string) => t(key);
  const lineCounts = countBlogPostsByProductLine(posts);
  const isFiltered = Boolean(activeLine);

  return (
    <main>
      <PageTitle title={t("pageTitle")} crumb={t("pageTitle")} locale={locale} />
      <section className="section">
        {!isFiltered && currentPage === 1 ? (
          <>
            {featured.length > 0 && (
              <>
                <div className="bh-section-head">
                  <h2>{t("featuredHeading")}</h2>
                  <p>{t("featuredSub")}</p>
                </div>
                <BlogFeatured posts={featured} locale={locale} t={tr} />
              </>
            )}

            <div className="bh-section-head">
              <h2>{t("topicsHeading")}</h2>
              <p>{t("topicsSub")}</p>
            </div>
            <div className="bh-cats">
              {categories.map((slug, index) => (
                <Link key={slug} href={`/blog/${slug}`} className="bh-cat">
                  <span className="bh-cat-index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{getBlogCategoryLabel(slug, tr)}</h3>
                  <p>{getBlogCategoryDescription(slug, tr)}</p>
                  <span className="bh-cat-count">
                    {t("articlesCount", { count: counts[slug] || 0 })} →
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : null}

        <div className="bh-section-head">
          <h2>{t("linesHeading")}</h2>
          <p>{t("linesSub")}</p>
        </div>
        <nav aria-label={t("linesHeading")} className="bh-lines">
          <Link href="/blog" className={isFiltered ? "category-chip" : "category-chip active"}>
            {t("allFilter")} <span style={{ opacity: 0.6, marginLeft: 4 }}>({counts.all || 0})</span>
          </Link>
          {BLOG_PRODUCT_LINES.filter((l) => lineCounts[l.key]).map((l) => (
            <Link
              key={l.key}
              href={`/blog?line=${l.key}`}
              className={activeLine?.key === l.key ? "category-chip active" : "category-chip"}
            >
              {blogProductLabel(l.label, locale)} <span style={{ opacity: 0.6, marginLeft: 4 }}>({lineCounts[l.key]})</span>
            </Link>
          ))}
        </nav>

        <div className="bh-section-head">
          <h2>{isFiltered ? t("filteredBy", { line: blogProductLabel(activeLine!.label, locale) }) : t("latestHeading")}</h2>
          {isFiltered ? (
            <Link className="text-link" href="/blog">
              {t("clearFilter")}
            </Link>
          ) : null}
        </div>
        {listPosts.length === 0 ? (
          <div className="bh-empty">
            <p>{t("emptyCategory")}</p>
          </div>
        ) : (
          <div className="blog-grid">
            {listPosts.map((post: BlogPost) => (
              <BlogCard key={post.slug} post={post} locale={locale} t={tr} />
            ))}
          </div>
        )}
      </section>

      <BlogPagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" line={activeLine?.key} locale={locale} />
    </main>
  );
}
