import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { CategorySeoContent } from "@/components/CategorySeoContent";
import { InquiryModal } from "@/components/InquiryModal";
import {
  categoryBySlug,
  categorySlugMap,
  productMenu,
  site,
} from "@/data/site";
import { getCategoryContent, getProducts, getSubCategories } from "@/lib/i18n";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { VoltageProtectorComparison, voltageOverview, voltageQuestions } from "./VoltageProtectorComparison";
import { purchaseExample, spdExample } from "./purchase";
import styles from "./VoltageProtectorComparison.module.css";

type CategoryPageProps = {
  params: Promise<{ slug: string; locale: string }>;
  searchParams: Promise<{ series?: string }>;
};

export function generateStaticParams() {
  return Object.values(categorySlugMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const category = categoryBySlug[slug];
  if (!category) return {};
  const content = getCategoryContent(category, locale);
  const canonical = localizedPath(`/products/category/${slug}`, locale);
  const overview = slug === "voltage-protector" ? voltageOverview[locale === "ru" ? "ru" : "en"] : null;
  const example = purchaseExample(slug, locale === "ru");
  const title = overview?.title ?? example?.title ?? content.seoTitle;
  const description = overview?.description ?? example?.description ?? content.seoDescription;

  return {
    title: pageTitle(title),
    description,
    keywords: content.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages(`/products/category/${slug}`),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug, locale } = await params;
  const t = await getTranslations("common");
  const { series } = await searchParams;
  const category = categoryBySlug[slug];
  if (!category) notFound();

  const content = getCategoryContent(category, locale);
  const menuGroup = productMenu.find((g) => g.label === category);
  const items = getProducts(locale).filter((p) => p.parentCategory === category);
  const subs = getSubCategories(locale).filter((s) => s.parent === category);
  const hasSubs = subs.length > 0;
  const example = purchaseExample(slug, locale === "ru");
  const heroImage = example?.photo.src ?? items[0]?.image;
  const voltage = slug === "voltage-protector";
  const ru = locale === "ru";
  const categoryUrl = site.url + localizedPath(`/products/category/${slug}`, locale);
  const overview = voltage ? voltageOverview[ru ? "ru" : "en"] : null;
  const heroTitle = overview?.hero ?? content.hero;
  const intro = overview?.intro ?? content.intro;
  const faq = voltage ? voltageQuestions(ru) : content.faq;
  const categoryLabel = voltage && ru ? "Реле напряжения" : category;
  const homeLabel = voltage && ru ? "Главная" : "Home";
  const productsLabel = voltage && ru ? "Продукция" : "Products";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: heroTitle,
    description: intro,
    url: categoryUrl,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: homeLabel, item: site.url + localizedPath("/", locale) },
        { "@type": "ListItem", position: 2, name: productsLabel, item: site.url + localizedPath("/products", locale) },
        { "@type": "ListItem", position: 3, name: categoryLabel, item: categoryUrl },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.slice(0, 20).map((p, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: site.url + localizedPath(`/products/${p.slug}`, locale),
        name: p.name,
      })),
    },
  };

  const productGrid = (
    <CategoryProductGrid
      category={category}
      productHeading={voltage && ru ? "Все модели реле напряжения" : undefined}
      products={items}
      seriesOptions={hasSubs ? [] : (menuGroup?.children ?? [])}
      initialSeries={series ?? ""}
      hasSubs={hasSubs}
      subs={subs.map((s) => ({
        slug: s.slug,
        label: s.label,
        count: items.filter((p) => p.subCategorySlug === s.slug).length,
        image: spdExample(s.slug)?.src ?? items.find((p) => p.subCategorySlug === s.slug)?.image ?? heroImage ?? "",
      }))}
      categorySlug={slug}
    />
  );

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label={voltage && ru ? "Навигационная цепочка" : "Breadcrumb"}>
        <Link href="/">{homeLabel}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{productsLabel}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{categoryLabel}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{categoryLabel}</p>
          <h1>{heroTitle}</h1>
          <p className="detail-copy">{intro}</p>
          {voltage ? (
            <div className="button-row">
              <a className={styles.link} href="#compare-models">{ru ? "Сравнить модели" : "Compare models"} ↓</a>
              <a className={styles.link} href="#all-models">{ru ? "Все модели" : "All models"} ({items.length}) ↓</a>
            </div>
          ) : (
            <>
              <ul className="spec-list">
                {content.bullets.slice(0, 3).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {content.applications && content.applications.length > 0 && (
                <div className="app-pill-row" aria-label="Typical applications">
                  {content.applications.slice(0, 5).map((a) => (
                    <span className="app-pill" key={a}>{a}</span>
                  ))}
                </div>
              )}
              {content.buyerPersona && (
                <div className="persona-note">{content.buyerPersona}</div>
              )}
            </>
          )}
          <div className="button-row" style={{ marginTop: 22 }}>
            <InquiryModal
              triggerLabel={t("requestQuote")}
              triggerClassName="btn primary"
              product={category}
              intent="quote"
              initialMessage={overview?.quote}
            />
            <InquiryModal
              triggerLabel={t(voltage ? "requestCatalog" : "downloadCatalog")}
              triggerClassName="btn ghost dark"
              product={category}
              intent="catalog"
              title={t("requestCatalog")}
            />
          </div>
          {example && <p><Link href={example.href} className={styles.link}>{example.action} →</Link></p>}
        </div>
        {heroImage && (
          <div className="detail-visual">
            {example ? (
              <Image src={heroImage} alt={example.caption} width={360} height={example.photo.wide ? 217 : 360} priority />
            ) : (
              <div style={{ height: "clamp(244px, 29vw, 370px)" }}>
                <CatalogueImage view={catalogueViews(items[0].slug, heroImage)[0]} alt={items[0].name} priority size="main" />
              </div>
            )}
            {example && <p style={{ textAlign: "center", fontSize: 14, margin: "10px 4px 0" }}>{example.caption}</p>}
          </div>
        )}
      </section>

      {voltage ? (
        <>
          <VoltageProtectorComparison items={items} ru={ru} />
          <div id="all-models" className={styles.catalog}>{productGrid}</div>
        </>
      ) : (
        <>
          <CategorySeoContent slug={slug} />
          {productGrid}
        </>
      )}

      {faq.length > 0 && (
        <section className={voltage ? `section category-faq ${styles.faq}` : "section category-faq"}>
          <span className="section-mark" aria-hidden="true" />
          <h2 className="category-faq-title">{voltage && ru ? "Частые вопросы" : "Frequently Asked Questions"}</h2>
          <div className="faq-list">
            {faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="section related-categories">
        <span className="section-mark" aria-hidden="true" />
        <h2 className="related-title">{voltage && ru ? "Другие категории" : "Other Categories"}</h2>
        <div className="related-grid">
          {productMenu
            .filter((g) => g.label !== category)
            .map((g) => (
              <Link key={g.label} className="related-card" href={g.href}>
                <span className="related-label">{g.label}</span>
                <span className="related-arrow">→</span>
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
