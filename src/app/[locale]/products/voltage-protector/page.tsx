import { categoryLabel } from "@/lib/category-label";
import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { ConfiguratorCta } from "@/components/box-configurator/ConfiguratorLink";
import { CategoryCover } from "@/components/CategoryCover";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { CertIcon } from "@/components/CertIcon";
import { InquiryModal } from "@/components/InquiryModal";
import {
  certifications,
  oemCapabilities,
  site,
} from "@/data/site";
import { getCategoryContent, getProducts, getSubCategories } from "@/lib/i18n";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getCategoryContent("Voltage Protector", locale);
  const canonical = localizedPath("/products/voltage-protector", locale);

  return {
    title: pageTitle(content.seoTitle),
    description: content.seoDescription,
    keywords: locale === "ru" ? [content.seoTitle, content.hero] : content.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages("/products/voltage-protector"),
    },
    openGraph: {
      title: content.seoTitle,
      description: content.seoDescription,
      url: canonical,
      type: "website",
    },
  };
}

export default async function VoltageProtectorCategoryPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("common");
  const category = "Voltage Protector";
  const ru = locale === "ru";
  const documents = ru ? [
    { code: "CE", label: "Маркировка CE", description: "Директивы ЕС по низковольтному оборудованию и ЭМС" },
    { code: "RoHS", label: "Соответствие RoHS", description: "Ограничение содержания опасных веществ" },
    { code: "IEC", label: "Стандарты IEC", description: "60898 / 60947 / 61643 / 62052" },
    { code: "ISO", label: "ISO 9001", description: "Система менеджмента качества" },
    { code: "TUV", label: "Испытания TÜV", description: "Проверка независимой лабораторией" },
    { code: "CB", label: "Схема CB", description: "Международное признание протоколов испытаний" },
  ] as const : certifications;
  const capabilities = ru ? [
    "Нанесение логотипа на корпус и упаковку",
    "Варианты цвета корпуса для разных серий",
    "Каталоги и паспорта под вашей маркой",
    "Чертежи, однолинейные схемы и маркировка по требованиям проекта",
    "Контейнерные поставки с экспортной документацией",
    "Подготовка образцов за 5–10 рабочих дней",
  ] : oemCapabilities;
  const url = site.url + localizedPath("/products/voltage-protector", locale);
  const content = getCategoryContent(category, locale);
  const items = getProducts(locale).filter((p) => p.parentCategory === category);
  const leadProduct = items[0];
  const technicalSpecs = leadProduct?.technicalSpecs ?? [];

  const faqJsonLd = content.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: content.seoTitle,
    description: content.seoDescription,
    url,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ru ? "Главная" : "Home", item: site.url + localizedPath("/", locale) },
        { "@type": "ListItem", position: 2, name: ru ? "Продукция" : "Products", item: site.url + localizedPath("/products", locale) },
        { "@type": "ListItem", position: 3, name: ru ? "Реле напряжения" : category, item: url },
      ],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <nav className="slim-breadcrumb" aria-label={locale === "ru" ? "Навигация по разделам" : "Breadcrumb"}>
        <Link href="/">{ru ? "Главная" : "Home"}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{ru ? "Продукция" : "Products"}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{ru ? "Реле напряжения" : category}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{categoryLabel(category, locale === "ru")}</p>
          <h1>{content.hero}</h1>
          <p className="detail-copy">{content.intro}</p>
          <ul className="spec-list">
            {content.bullets.map((b) => (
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
          <Link className="text-link" style={{ display: "inline-block", marginTop: 16 }}
            href="/products/category/voltage-protector#compare-models">
            {ru ? "DIN-рейка или розетка" : "DIN rail vs plug-in models"} →
          </Link>
        </div>
        <CategoryCover product={leadProduct} />
      </section>

      <CategoryProductGrid
          categoryTitle={categoryLabel(category, locale === "ru")}
        category={category}
        products={items}
        seriesOptions={[]}
        categorySlug="voltage-protector"
      />

      {content.applications && content.applications.length > 0 && (
        <section className="section product-application-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{ru ? "Типовые области применения" : "Typical Applications"}</h2>
          <div className="app-pill-row">
            {content.applications.map((a) => (
              <span className="app-pill" key={a}>{a}</span>
            ))}
          </div>
        </section>
      )}

      {leadProduct && technicalSpecs.length > 0 && (
        <section className="section product-spec-section">
          <h2 className="product-spec-title">{leadProduct.shortName} — {ru ? "Характеристики этой модели" : "Example model specifications"}</h2>
          <div className="product-spec-table-wrap">
            <table className="product-spec-table">
              <tbody>
                {technicalSpecs.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="section">
        <div className="trust-band-head">
          <div>
            <p className="eyebrow" style={{ marginBottom: 6 }}>{ru ? "Сертификация и стандарты" : "Certifications & Standards"}</p>
            <h2 className="sub-section-title">{ru ? "Уточните документы для выбранной модели и рынка" : "Confirm the documents for your model and market"}</h2>
          </div>
        </div>
        <div className="cert-row">
          {documents.map((cert) => (
            <div className="cert-chip" key={cert.code}>
              <CertIcon code={cert.code} className="cert-chip-icon" />
              <strong>{cert.label}</strong>
              <span>{cert.description}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section muted">
        <div className="oem-band">
          <div>
            <p className="eyebrow">{ru ? "Изготовление под заказ (OEM и ODM)" : "OEM / ODM Available"}</p>
            <h2 className="sub-section-title">{ru ? "Реле напряжения под вашим брендом" : "Private label voltage protectors"}</h2>
            <p style={{ color: "var(--muted)", marginTop: 10 }}>
              {ru
                ? "Укажите страну, тип монтажа и количество. Перед согласованием упаковки запросите фото лицевой панели и инструкцию именно для выбранной версии."
                : "Share the destination, mounting type and quantity. Ask for a front panel photo and manual for the exact version before approving your packaging."}
            </p>
            <div className="button-row" style={{ marginTop: 16 }}>
              <InquiryModal
                triggerLabel={t("getOemProposal")}
                triggerClassName="btn primary"
                product={category}
                intent="factory"
              />
              <Link className="text-link" href="/voltage-protector-manufacturer#buyer-questions">
                {ru ? "Вопросы производителю" : "Manufacturer questions"} →
              </Link>
            </div>
          </div>
          <ul>
            {capabilities.map((cap) => (
              <li key={cap}>{cap}</li>
            ))}
          </ul>
        </div>
      </section>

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
      <ConfiguratorCta locale={locale} item="vp" />
    </main>
  );
}
