import { categoryLabel } from "@/lib/category-label";
import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { ConfiguratorCta } from "@/components/box-configurator/ConfiguratorLink";
import { CategoryCover } from "@/components/CategoryCover";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { InquiryModal } from "@/components/InquiryModal";
import {
  site,
} from "@/data/site";
import { getCategoryContent, getProducts, getSubCategories } from "@/lib/i18n";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getCategoryContent("Energy Meter", locale);
  const canonical = localizedPath("/products/energy-meter", locale);

  return {
    title: pageTitle(content.seoTitle),
    description: content.seoDescription,
    keywords: locale === "ru" ? [content.seoTitle, content.hero] : content.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages("/products/energy-meter"),
    },
    openGraph: {
      title: content.seoTitle,
      description: content.seoDescription,
      url: canonical,
      type: "website",
    },
  };
}

export default async function EnergyMeterCategoryPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("common");
  const category = "Energy Meter";
  const content = getCategoryContent(category, locale);
  const items = getProducts(locale).filter((p) => p.parentCategory === category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: content.seoTitle,
    description: content.seoDescription,
    url: `${site.url}/products/energy-meter`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ru" ? "Главная" : "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: locale === "ru" ? "Продукция" : "Products", item: `${site.url}/products` },
        { "@type": "ListItem", position: 3, name: categoryLabel(category, locale === "ru"), item: `${site.url}/products/energy-meter` },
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
        <span className="current">{categoryLabel(category, locale === "ru")}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{categoryLabel(category, locale === "ru")}</p>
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
        <CategoryCover product={items[0]} />
      </section>

      <CategoryProductGrid
          categoryTitle={categoryLabel(category, locale === "ru")}
        category={category}
        products={items}
        seriesOptions={[]}
        categorySlug="energy-meter"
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
      <ConfiguratorCta locale={locale} item="ac-meter" />
    </main>
  );
}
