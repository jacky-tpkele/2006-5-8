import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { ConfiguratorCta, ConfiguratorLink } from "@/components/box-configurator/ConfiguratorLink";
import { CategoryCover } from "@/components/CategoryCover";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { InquiryModal } from "@/components/InquiryModal";
import { site } from "@/data/site";
import { getProducts } from "@/lib/i18n";
import { catalogUploadHref } from "@/lib/catalog-upload";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { combinerContent, quoteRu } from "./procurement";
import styles from "./procurement.module.css";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = combinerContent(locale);
  const canonical = localizedPath("/products/combiner-box", locale);

  return {
    title: pageTitle(content.seoTitle),
    description: content.seoDescription,
    keywords: locale === "ru" ? [content.seoTitle, content.hero] : content.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages("/products/combiner-box"),
    },
    openGraph: {
      title: content.seoTitle,
      description: content.seoDescription,
      url: canonical,
      type: "website",
    },
  };
}

export default async function CombinerBoxCategoryPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("common");
  const tNav = await getTranslations("productNav");
  const category = "Combiner Box";
  const ru = locale === "ru";
  const categoryLabel = tNav("links.pvCombinerBox");
  const content = combinerContent(locale);
  const items = getProducts(locale).filter((p) => p.parentCategory === category);
  const url = site.url + localizedPath("/products/combiner-box", locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: content.seoTitle,
    description: content.seoDescription,
    url,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ru ? "Главная" : "Home", item: ru ? site.url + localizedPath("/", locale) : site.url },
        { "@type": "ListItem", position: 2, name: ru ? "Продукция" : "Products", item: site.url + localizedPath("/products", locale) },
        { "@type": "ListItem", position: 3, name: ru ? categoryLabel : category, item: url },
      ],
    },
  };

  return (
    <main className={ru ? styles.catalog : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label={locale === "ru" ? "Навигация по разделам" : "Breadcrumb"}>
        <Link href="/">{t("home")}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{t("products")}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products/distribution-boxes">{tNav("categories.combinerBox")}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{categoryLabel}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{categoryLabel}</p>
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
            <InquiryModal triggerLabel={ru ? "Запросить цену" : t("requestQuotation")} triggerClassName="btn primary"
              product={category} intent="quote" initialMessage={ru ? quoteRu : undefined} />
            <InquiryModal triggerLabel={t("askTechnical")} triggerClassName="btn ghost dark" product={category} intent="technical" title={t("askTechnical")} />
          </div>
          {ru && (
            <Link className={styles.sheet} href="/tools/electrical-rfq?item=pv-box">
              Подготовить запрос КП в таблице CSV →
            </Link>
          )}
        </div>
        <CategoryCover product={items[0]} />
      </section>

      <CategoryProductGrid
        category={category}
        productHeading={ru ? "Корпуса для объединительных щитов" : undefined}
        products={items}
        seriesOptions={[]}
        categorySlug="combiner-box"
      />

      {ru ? (
        <section className="section" aria-labelledby="pv-box-supply">
          <h2 id="pv-box-supply" className="sub-section-title">Что включить в цену комбайнер-бокса?</h2>
          <div className={styles.options}>
            <article>
              <h3>Пустой корпус</h3>
              <p>Укажите материал, габариты и место установки. Уточните, входят ли в цену монтажная панель, рейки и кабельные вводы.</p>
              <Link className={styles.choice} href="/products/enclosures">Сравнить корпуса →</Link>
            </article>
            <article>
              <h3>Комплект для сборки</h3>
              <p>Составьте список аппаратов по проекту. Отметьте, что закупаете самостоятельно, и запросите цену за каждую позицию.</p>
              <ConfiguratorLink locale={locale} type="dc" className={styles.choice} text="Выбрать аппараты DC" />
            </article>
            <article>
              <h3>Щит в сборе</h3>
              <p>Пришлите однолинейную схему. Попросите отдельно указать стоимость сборки и внутренней разводки, а также перечень документов на щит.</p>
              <Link className={styles.choice} href={catalogUploadHref("combiner-box-manufacturer")}>Приложить схему →</Link>
            </article>
          </div>
        </section>
      ) : (
        <section className="section">
          <div className="inline-cta-card">
            <p>Need a DC distribution, AC distribution or ATS box built to your drawing?</p>
            <Link className="btn primary" href="/products/distribution-boxes">View all distribution boxes →</Link>
          </div>
        </section>
      )}

      {content.faq && content.faq.length > 0 && (
        <section className="section product-faq-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{t("faq")}</h2>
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
      {ru ? (
        <section className="section">
          <div className="inline-cta-card">
            <p>Как указать входы, выходы и состав щита в заявке?</p>
            <Link className="btn primary" href="/guides/pv-combiner-box-guide#combiner-box-rfq">Пример заявки →</Link>
          </div>
        </section>
      ) : <ConfiguratorCta locale={locale} item="combiner" />}
    </main>
  );
}
