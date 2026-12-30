import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { CategoryCover, categoryCoverProduct } from "@/components/CategoryCover";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { InquiryModal } from "@/components/InquiryModal";
import {
  productMenu,
  site,
} from "@/data/site";
import { getCategoryContent, getProducts, getSubCategories } from "@/lib/i18n";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getCategoryContent("MCB", locale);
  const canonical = localizedPath("/products/mcb", locale);

  return {
    title: pageTitle(content.seoTitle),
    description: content.seoDescription,
    keywords: locale === "ru" ? [content.seoTitle, content.hero] : content.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages("/products/mcb"),
    },
    openGraph: {
      title: content.seoTitle,
      description: content.seoDescription,
      url: canonical,
      type: "website",
    },
  };
}

export default async function McbCategoryPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("common");
  const category = "MCB";
  const content = getCategoryContent(category, locale);
  const menuGroup = productMenu.find((g) => g.label === category);
  const items = getProducts(locale).filter((p) => p.parentCategory === category);
  const subs = getSubCategories(locale).filter((s) => s.parent === category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: content.seoTitle,
    description: content.seoDescription,
    url: `${site.url}/products/mcb`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ru" ? "Главная" : "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: locale === "ru" ? "Продукция" : "Products", item: `${site.url}/products` },
        { "@type": "ListItem", position: 3, name: category, item: `${site.url}/products/mcb` },
      ],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label={locale === "ru" ? "Навигация по разделам" : "Breadcrumb"}>
        <Link href="/">{locale === "ru" ? "Главная" : "Home"}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{locale === "ru" ? "Продукция" : "Products"}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{category}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{category}</p>
          <h1>{content.hero}</h1>
          <p className="detail-copy">{content.intro}</p>
          <ul className="spec-list">
            {content.bullets.slice(0, 3).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {content.applications && content.applications.length > 0 && (
            <div className="app-pill-row" aria-label={locale === "ru" ? "Области применения" : "Typical applications"}>
              {content.applications.slice(0, 5).map((a) => (
                <span className="app-pill" key={a}>{a}</span>
              ))}
            </div>
          )}
          <div className="button-row">
            <InquiryModal triggerLabel={t("requestQuotation")} triggerClassName="btn primary" product={category} intent="quote" />
            <InquiryModal triggerLabel={t("askTechnical")} triggerClassName="btn ghost dark" product={category} intent="technical" title={t("askTechnical")} />
          </div>
        </div>
        <CategoryCover product={categoryCoverProduct(items)} />
      </section>

      {subs.length > 0 && (
        <section className="section">
          <h2 className="sub-section-title">{locale === "ru" ? "Серии автоматов MCB" : category + " Product Lines"}</h2>
          <div className="sub-category-grid">
            {subs.map((sub) => (
              <Link key={sub.slug} href={`/products/${sub.slug}`} className="sub-category-card">
                <h3>{sub.label}</h3>
                <p>{sub.intro}</p>
                <span className="text-link">{locale === "ru" ? "Смотреть" : "View"} {sub.label} →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CategoryProductGrid
        category={category}
        products={items}
        seriesOptions={menuGroup?.children ?? []}
        categorySlug="mcb"
      />

      {content.faq && content.faq.length > 0 && (
        <section className="section product-faq-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{locale === "ru" ? "Частые вопросы" : "Frequently Asked Questions"}</h2>
          <div className="faq-list">
            {content.faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
