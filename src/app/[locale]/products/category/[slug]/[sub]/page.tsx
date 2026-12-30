import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import {
  categoryBySlug,
  categorySlugMap,
  site,
  subCategories,
} from "@/data/site";
import { getProducts, getSubCategory } from "@/lib/i18n";
import { spdExample } from "../purchase";
import { modelCatalog } from "@/data/model-catalogs";
import { spdPurchaseReading } from "@/data/product-discovery";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { productSeriesPath } from "@/lib/series-path";

type SubPageProps = {
  params: Promise<{ slug: string; sub: string; locale: string }>;
};

export function generateStaticParams() {
  return subCategories.map((s) => ({
    slug: categorySlugMap[s.parent],
    sub: s.slug,
  }));
}

export async function generateMetadata({ params }: SubPageProps): Promise<Metadata> {
  const { slug, sub, locale } = await params;
  const subCat = getSubCategory(sub, locale);
  const category = categoryBySlug[slug];
  if (!subCat || !category || subCat.parent !== category) return {};

  const canonical = localizedPath(`/products/category/${slug}/${sub}`, locale);
  const catalog = modelCatalog(sub, locale);
  const title = catalog?.title ?? subCat.seoTitle;
  const description = catalog?.description ?? subCat.seoDescription;

  return {
    title: pageTitle(title),
    description,
    keywords: locale === "ru" ? [subCat.label, title] : subCat.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages(`/products/category/${slug}/${sub}`),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default async function SubCategoryPage({ params }: SubPageProps) {
  const { slug, sub, locale } = await params;
  const t = await getTranslations("common");
  const subCat = getSubCategory(sub, locale);
  const category = categoryBySlug[slug];
  if (!subCat || !category || subCat.parent !== category) notFound();

  const items = getProducts(locale).filter((p) => p.subCategorySlug === sub);
  const example = spdExample(sub);
  const cover = example?.src ?? items[0]?.image;
  const catalog = modelCatalog(sub, locale);
  const isSpd = sub === "ac-spd" || sub === "dc-spd";
  // Keep the original product names as form identifiers while clarifying series vs model.
  const cardTitle = ({ slug, name }: (typeof items)[number]) => {
    if (locale === "ru" && slug === "dc-spd") return "Серия УЗИП постоянного тока";
    if (locale === "ru" && slug === "dc-spd-2p") return "Двухполюсный УЗИП DC 2P";
    return name;
  };
  const spdReading = spdPurchaseReading(sub, locale);
  const pageUrl = (path: string) => site.url + localizedPath(path, locale);
  const url = pageUrl(`/products/category/${slug}/${sub}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: catalog?.title ?? subCat.seoTitle,
    description: catalog?.description ?? subCat.seoDescription,
    url,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ru" ? "Главная" : "Home", item: pageUrl("/") },
        { "@type": "ListItem", position: 2, name: locale === "ru" ? "Продукция" : "Products", item: pageUrl("/products") },
        { "@type": "ListItem", position: 3, name: category, item: pageUrl(`/products/category/${slug}`) },
        { "@type": "ListItem", position: 4, name: subCat.label, item: url },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.slice(0, 20).map((p, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: pageUrl(`/products/${p.slug}`),
        name: cardTitle(p),
      })),
    },
  };

  const otherSubs = subCategories.filter((s) => s.parent === category && s.slug !== sub);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label={locale === "ru" ? "Навигация по разделам" : "Breadcrumb"}>
        <Link href="/">{locale === "ru" ? "Главная" : "Home"}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{locale === "ru" ? "Продукция" : "Products"}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/products/category/${slug}`}>{category}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{subCat.label}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{category} / {subCat.label}</p>
          <h1>{catalog?.heading ?? subCat.hero}</h1>
          <p className="detail-copy">{catalog?.description ?? subCat.intro}</p>
          <div className="button-row">
            <InquiryModal
              triggerLabel={catalog?.quote ?? t("requestQuote")}
              triggerClassName="btn primary"
              product={subCat.label}
              intent="quote"
              initialMessage={catalog?.quoteTemplate}
            />
            <Link className="btn ghost dark" href={catalog ? `/products/${sub}` : `/products/category/${slug}`}>
              {catalog?.link ?? `← ${category}`}
            </Link>
          </div>
        </div>
        {cover && (
          <div className="detail-visual">
            <div style={{ height: "clamp(244px, 29vw, 370px)" }}>
              <CatalogueImage view={example ? { src: example.src, label: "model" } : catalogueViews(items[0].slug, cover)[0]}
                alt={locale === "ru" && example
                  ? (sub === "ac-spd" ? "УЗИП AC с четырьмя модулями L1, L2, L3 и N" : "Два зелёных модуля УЗИП DC с маркировкой DC+ и DC−")
                  : example?.alt ?? items[0].name} priority size="main" />
            </div>
          </div>
        )}
      </section>

      <section className="section category-grid-section">
        <div className="category-grid-head">
          <div>
            <span className="section-mark" aria-hidden="true" />
            <h2 className="category-grid-title">{locale === "ru" ? (sub === "smart-circuit-breaker" ? "Модели автоматов Wi-Fi" : "Модели " + subCat.label) : `${subCat.label} Products`}</h2>
          </div>
          <p className="muted">
            {items.length === 1 ? t("productAvailable", { count: items.length }) : t("productsAvailable", { count: items.length })}
          </p>
        </div>

        {locale === "ru" && sub === "dc-spd" && (
          <p className="persona-note">
            Если закупаете УЗИП и запасные картриджи, укажите их отдельными строками.
            Для устройств в сборе считайте комплекты с основанием, для запчастей — отдельные модули.{" "}
            <Link className="text-link" href="/tools/electrical-rfq?item=dc-spd" style={{ display: "flex", alignItems: "center", minHeight: 44 }}>
              Запрос КП на УЗИП DC →
            </Link>
          </p>
        )}

        <div className="product-grid product-grid-4">
          {items.map((product) => (
            <article className="product-card" key={product.slug}>
              <div className="product-card-image">
                <CatalogueImage view={catalogueViews(product.slug, product.image)[0]} alt={cardTitle(product)} />
              </div>
              <div className="product-card-body">
                <h3>{cardTitle(product)}</h3>
                <div className="product-card-actions">
                  <Link className="small-btn outline" href={`/products/${product.slug}`} aria-label={`${t("viewDetails")} · ${cardTitle(product)}`}>
                    {t("viewDetails")}
                  </Link>
                  <InquiryModal
                    triggerLabel={t("inquireNow")}
                    triggerClassName="small-btn primary"
                    product={product.name}
                    initialMessage={catalog?.quoteTemplate}
                    intent="quote"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {catalog && (
        <section className="section muted" id={isSpd ? "replacement" : "manufacturer-questions"}>
          <h2 className="sub-section-title">{catalog.question}</h2>
          <p className="detail-copy">{catalog.answer}</p>
          <div className="button-row">
            <InquiryModal triggerClassName="btn primary" triggerLabel={catalog.request}
              title={catalog.subject} initialSubject={catalog.subject} initialMessage={catalog.template}
              product={catalog.product} intent="technical" />
            {sub === "smart-circuit-breaker" && (
                <>
                  <Link href="/tools/wifi-breaker-oem-checklist" className="text-link">
                    {locale === "ru" ? "Сверить образец и первую партию" : "OEM sample comparison sheet"} →
                  </Link>
                  <Link href="/guides/wifi-circuit-breaker-buying-guide#sample-request" className="text-link">
                    {locale === "ru" ? "Что запросить для образца" : "Wi-Fi sample and export checklist"} →
                  </Link>
                </>
            )}
            {isSpd && (
              <Link href="/resources/buyer-support#upload" className="text-link">
                {locale === "ru" ? "Приложить фото или паспорт" : "Attach a label photo or datasheet"} →
              </Link>
            )}
          </div>
          {spdReading && (
            <p className="persona-note">
              {spdReading.description}{" "}
              <Link href={spdReading.href} className="text-link">
                {spdReading.title} →
              </Link>
            </p>
          )}
        </section>
      )}

      {subCat.specTable && (
        <section className="section product-spec-section">
          <h2 className="product-spec-title">{subCat.specTable.title}</h2>
          <div className="product-spec-table-wrap">
            <table className="product-spec-table spec-table-grouped">
              <thead>
                <tr>
                  <th scope="col" className="spec-col-no">{locale === "ru" ? "№" : "No."}</th>
                  <th scope="col" className="spec-col-cat">{locale === "ru" ? "Группа параметров" : "Parameter Category"}</th>
                  <th scope="col" className="spec-col-key">{locale === "ru" ? "Основные характеристики" : "Key Specifications"}</th>
                </tr>
              </thead>
              <tbody>
                {subCat.specTable.rows.map((row) => (
                  <tr key={row.no}>
                    <td className="spec-col-no">{row.no}</td>
                    <td className="spec-col-cat">{row.category}</td>
                    <td className="spec-col-key">
                      {row.specs.map((line, i) => (
                        <span className="spec-line" key={i}>
                          {line}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {subCat.mechTable && (
        <section className="section product-spec-section">
          <h2 className="product-spec-title">{subCat.mechTable.title}</h2>
          <div className="product-spec-table-wrap">
            <table className="product-spec-table spec-table-pair">
              <thead>
                <tr>
                  <th scope="col" className="spec-col-param">{subCat.mechTable.columns[0]}</th>
                  <th scope="col" className="spec-col-req">{subCat.mechTable.columns[1]}</th>
                </tr>
              </thead>
              <tbody>
                {subCat.mechTable.rows.map((row) => (
                  <tr key={row.parameter}>
                    <td className="spec-col-param">{row.parameter}</td>
                    <td className="spec-col-req">{row.requirement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {subCat.materialTable && (
        <section className="section product-spec-section">
          <h2 className="product-spec-title">{subCat.materialTable.title}</h2>
          <div className="product-spec-table-wrap">
            <table className="product-spec-table spec-table-pair">
              <thead>
                <tr>
                  <th scope="col" className="spec-col-param">{subCat.materialTable.columns[0]}</th>
                  <th scope="col" className="spec-col-req">{subCat.materialTable.columns[1]}</th>
                </tr>
              </thead>
              <tbody>
                {subCat.materialTable.rows.map((row) => (
                  <tr key={row.parameter}>
                    <td className="spec-col-param">{row.parameter}</td>
                    <td className="spec-col-req">{row.requirement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {otherSubs.length > 0 && (
        <section className="section related-categories">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="related-title">{locale === "ru" ? "Другие серии " + category : "Other " + category + " Series"}</h2>
          <div className="related-grid">
            {otherSubs.map((s) => (
              <Link key={s.slug} className="related-card" href={productSeriesPath(slug, s.slug)}>
                <span className="related-label">{s.label}</span>
                <span className="related-arrow">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
