import { CategoryCover, categoryCoverProduct } from "@/components/CategoryCover";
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
  type ProductCategory,
  categoryBySlug,
  categorySlugMap,
  productMenu,
  site,
} from "@/data/site";
import { getCategoryContent, getProducts, getSubCategories } from "@/lib/i18n";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { categoryLabel as localizedCategory } from "@/lib/category-label";
import { catalogUploadHref } from "@/lib/catalog-upload";
import { VoltageProtectorComparison, voltageOverview, voltageQuestions } from "./VoltageProtectorComparison";
import { mcbCatalogRu, mcbQuoteRu } from "./mcb-catalog-ru";
import { purchaseExample, spdExample } from "./purchase";
import styles from "./VoltageProtectorComparison.module.css";

type CategoryPageProps = {
  params: Promise<{ slug: string; locale: string }>;
  searchParams: Promise<{ series?: string }>;
};

function directoryContent(category: ProductCategory, locale: string) {
  const content = getCategoryContent(category, locale);
  if (locale === "ru" && category === "MCB") return { ...content, ...mcbCatalogRu };
  return content;
}

export function generateStaticParams() {
  return Object.values(categorySlugMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const category = categoryBySlug[slug];
  if (!category) return {};
  const content = directoryContent(category, locale);
  const canonical = localizedPath(`/products/category/${slug}`, locale);
  const overview = slug === "voltage-protector" ? voltageOverview[locale === "ru" ? "ru" : "en"] : null;
  const example = purchaseExample(slug, locale === "ru");
  const title = overview?.title ?? example?.title ?? content.seoTitle;
  const description = overview?.description ?? example?.description ?? content.seoDescription;

  return {
    title: pageTitle(title),
    description,
    keywords: locale === "ru" ? [content.seoTitle, content.hero] : content.seoKeywords,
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

  const content = directoryContent(category, locale);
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
  const categoryLabel = localizedCategory(category, ru);
  const homeLabel = ru ? "Главная" : "Home";
  const productsLabel = ru ? "Продукция" : "Products";
  const ats = category === "ATS";
  const russianMcb = ru && category === "MCB";
  const quote = ru && ats
    ? "Прошу указать модель АВР, цену партии и срок поставки.\nОсновной и резервный источники, напряжение каждого: \nТок нагрузки и число полюсов: \nКоличество: \nСтрана и город поставки: "
    : russianMcb ? mcbQuoteRu : overview?.quote;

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

  const seriesLabels: Record<string, string> = {
    "PV Combiner Box": "Щит объединения стрингов",
    "DC Distribution Box": "Щит постоянного тока",
    "AC Distribution Box": "Щит переменного тока",
    "ATS Panel": "Щит АВР",
    "Enclosures": "Корпуса",
  };
  const productGrid = (
    <CategoryProductGrid
      category={category}
      productHeading={voltage && ru ? "Все модели реле напряжения" : ats && ru ? "Модели АВР по сериям" : undefined}
      categoryTitle={categoryLabel}
      products={items}
      seriesOptions={hasSubs ? [] : (menuGroup?.children ?? []).map(option => ({
        ...option, label: ru ? seriesLabels[option.label] ?? option.label : option.label,
      }))}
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

      <nav className="slim-breadcrumb" aria-label={ru ? "Навигационная цепочка" : "Breadcrumb"}>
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
                <div className="app-pill-row" aria-label={ru ? "Применение" : "Typical applications"}>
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
              initialMessage={quote}
            />
            <InquiryModal
              triggerLabel={t("requestCatalog")}
              triggerClassName="btn ghost dark"
              product={category}
              intent="catalog"
              title={t("requestCatalog")}
            />
          </div>
          {russianMcb && (
            <div className="button-row">
              <Link href="/mcb-manufacturer" className={styles.link}>Оптовые партии и OEM →</Link>
              <Link href="/tools/electrical-rfq?item=mcb" className={styles.link}>Составить список для расчёта →</Link>
            </div>
          )}
          {ru && category === "Energy Meter" && (
            <div className="button-row">
              <Link href="/products/dds-series-energy-meter" className={styles.link}>Сравнить DDS662, DDS667 и DDS668 →</Link>
              <Link href="/tools/electrical-rfq?item=meter" className={styles.link}>Составить список для расчёта →</Link>
            </div>
          )}
          {ru && (ats || voltage) && (
            <p><Link href={catalogUploadHref(`${slug}-manufacturer`)} className={styles.link}>
              Приложить схему или список моделей →
            </Link></p>
          )}
          {example && <p><Link href={example.href} className={styles.link}>{example.action} →</Link></p>}
        </div>
        {example ? (
          <div className="detail-visual">
            <Image src={example.photo.src} alt={example.caption} width={360} height={example.photo.wide ? 217 : 360} priority />
            <p style={{ textAlign: "center", fontSize: 14, margin: "10px 4px 0" }}>{example.caption}</p>
          </div>
        ) : <CategoryCover product={categoryCoverProduct(items)} />}
      </section>

      {ru && ats && !series && (
        <section className={`section ${styles.comparison}`} aria-labelledby="ats-order">
          <div className={styles.heading}>
            <h2 id="ats-order">Какой АВР указать в заявке на закупку?</h2>
          </div>
          <ul className={styles.rows}>
            {[
              ["ATS-ST-2P", "Два полюса, контроль напряжения", "Укажите требования к защите от повышения и понижения напряжения. Запросите параметры защиты по паспорту."],
              ["ATS-W2R-2P", "Два полюса, серия W2R", "Для замены укажите маркировку установленного аппарата. Сверьте схему подключения и размеры с предложенным исполнением."],
              ["STQ1-3P", "Три полюса, электропривод", "Уточните питание привода по проекту и запросите перечень принадлежностей, включённых в цену комплекта."],
            ].map(([model, heading, note]) => (
              <li className={styles.row} key={model}>
                <Link className={styles.model} href={`/products/${model.toLowerCase()}`}>{model} →</Link>
                <div><h3>{heading}</h3><p>{note}</p></div>
                <Link className={styles.quote} href={`/tools/electrical-rfq?item=${model.toLowerCase()}`} aria-label={`Запросить цену на ${model}`}>Запрос цены</Link>
              </li>
            ))}
          </ul>
          <div className={styles.resources}>
            <Link className={styles.link} href="/products/ats-panel">Нужен щит АВР в сборе? →</Link>
            <Link className={styles.link} href="/tools/electrical-rfq?item=ats">Запрос без указания модели →</Link>
          </div>
        </section>
      )}

      {voltage ? (
        <>
          <VoltageProtectorComparison items={items} ru={ru} />
          <div id="all-models" className={styles.catalog}>{productGrid}</div>
        </>
      ) : (
        <>
          <CategorySeoContent slug={slug} ru={ru} />
          {productGrid}
        </>
      )}

      {faq.length > 0 && (
        <section className={voltage ? `section category-faq ${styles.faq}` : "section category-faq"}>
          <span className="section-mark" aria-hidden="true" />
          <h2 className="category-faq-title">{ru ? "Частые вопросы" : "Frequently Asked Questions"}</h2>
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
        <h2 className="related-title">{ru ? "Другие категории" : "Other Categories"}</h2>
        <div className="related-grid">
          {productMenu
            .filter((g) => g.label !== category)
            .map((g) => (
              <Link key={g.label} className="related-card" href={g.href}>
                <span className="related-label">{ru && g.label === "Combiner Box" ? "Распределительные щиты" : localizedCategory(g.label, ru)}</span>
                <span className="related-arrow">→</span>
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
