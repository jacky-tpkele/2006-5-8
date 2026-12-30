import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { PageTitle } from "@/components/PageTitle";
import { BlogPagination } from "@/components/BlogPagination";
import { BlogCard, BlogFeatured } from "@/components/BlogCard";
import { getTranslations } from "next-intl/server";
import {
  getBlogCategoryLabel,
  getBlogCategoryDescription,
  type BlogCategorySlug,
  type BlogPost,
} from "@/lib/blog";
import { blogListing, type BlogListingProps } from "@/lib/blog-listing";

export async function blogCategoryMetadata(props: BlogListingProps, category: BlogCategorySlug): Promise<Metadata> {
  const { locale, alternates, pageSuffix, matchCount } = await blogListing(props, category);
  const t = await getTranslations({ locale, namespace: "blog" });
  const label = getBlogCategoryLabel(category, (key) => t(key));
  const title = `${label}${pageSuffix} - ${locale === "ru" ? "Блог TPKELE" : "TPKELE Blog"}`;
  const description = getBlogCategoryDescription(category, (key) => t(key));
  return {
    title: { absolute: title },
    description,
    ...(locale === "ru" ? {
      openGraph: { title, description, url: alternates.canonical, locale: "ru_RU" },
      twitter: { title, description },
    } : {}),
    alternates,
    ...(matchCount === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export async function BlogCategoryPage(props: BlogListingProps & { category: BlogCategorySlug }) {
  const { category } = props;
  const { locale, categories, counts, featured, listPosts, matchCount, currentPage, totalPages, basePath } = await blogListing(props, category);
  const t = await getTranslations({ locale, namespace: "blog" });
  const tr = (key: string) => t(key);
  const title = getBlogCategoryLabel(category, tr);

  return (
    <main>
      <PageTitle
        title={title}
        crumb={title}
        locale={locale}
        parents={[{ label: t("breadcrumbBlog"), href: "/blog" }]}
      />
      <section className="section">
        <nav aria-label={locale === "ru" ? "Рубрики блога" : "Blog categories"} className="category-strip" style={{ marginBottom: 24 }}>
          <Link href="/blog" className="category-chip">
            {t("allFilter")} <span style={{ opacity: 0.6, marginLeft: 4 }}>({counts.all || 0})</span>
          </Link>
          {categories.map((slug) => (
            <Link
              key={slug}
              href={`/blog/${slug}`}
              className={slug === category ? "category-chip active" : "category-chip"}
            >
              {getBlogCategoryLabel(slug, tr)}
              {counts[slug] ? <span style={{ opacity: 0.6, marginLeft: 4 }}>({counts[slug]})</span> : null}
            </Link>
          ))}
        </nav>

        <div className="bh-intro">
          <div>
            <h2>{title}</h2>
            <p>{getBlogCategoryDescription(category, tr)}</p>
          </div>
          <div className="bh-intro-count">
            {locale === "ru" ? null : matchCount}
            <small>{t("articlesCount", { count: matchCount })}</small>
          </div>
        </div>

        {matchCount === 0 ? (
          <div className="bh-empty">
            <p style={{ fontSize: 16, marginBottom: 8 }}>{t("emptyCategory")}</p>
            <p style={{ fontSize: 13 }}>
              <Link href="/blog" className="text-link">
                {t("browseAll")}
              </Link>
            </p>
          </div>
        ) : (
          <>
            {featured.length > 0 ? (
              <>
                <BlogFeatured posts={featured} locale={locale} t={tr} />
                <div className="bh-section-head">
                  <h2>{t("latestHeading")}</h2>
                </div>
              </>
            ) : null}
            <div className="blog-grid">
              {listPosts.map((post: BlogPost) => (
                <BlogCard key={post.slug} post={post} locale={locale} t={tr} />
              ))}
            </div>
          </>
        )}
      </section>

      {matchCount > 0 && (
        <BlogPagination currentPage={currentPage} totalPages={totalPages} basePath={basePath} locale={locale} />
      )}
    </main>
  );
}
