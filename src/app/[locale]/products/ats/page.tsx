import type { Metadata } from "next";
import { CategoryCover } from "@/components/CategoryCover";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { InquiryModal } from "@/components/InquiryModal";
import { site } from "@/data/site";
import { getCategoryContent, getProducts } from "@/lib/i18n";
import { ApplicationLinks } from "@/components/distribution-boxes/ApplicationLinks";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";

type PageProps = { params: Promise<{ locale: string }> };

const families = ["ATS-ST", "ATS-W2R", "STQ1", "STQ2"];

function directory(locale: string) {
  return locale === "ru" ? {
    title: "Модели АВР | ATS-ST, ATS-W2R, STQ1 и STQ2",
    heading: "Подбор АВР по серии и числу полюсов",
    description: "Сравните модели ATS-ST, ATS-W2R, STQ1 и STQ2 по числу полюсов. Выберите модель и запросите схему и паспорт для вашего проекта.",
    intro: "Выберите серию и число полюсов по вашей спецификации. Для запроса цены укажите модель, параметры обоих источников питания и количество.",
  } : {
    title: "Automatic Transfer Switch Models | ATS-ST, W2R, STQ1 and STQ2",
    heading: "Automatic transfer switches by series and pole count",
    description: "Compare ATS-ST, ATS-W2R, STQ1 and STQ2 automatic transfer switches. Choose a model by pole count and request its wiring diagram and datasheet.",
    intro: "Choose the series and pole count on your parts list to open a model. For a quote, include the model code, both power source ratings and quantity.",
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const canonical = site.url + localizedPath("/products/ats", locale);
  const { title, description } = directory(locale);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: alternateLanguages("/products/ats"),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default async function AtsCategoryPage({ params }: PageProps) {
  const { locale } = await params;
  const canonical = site.url + localizedPath("/products/ats", locale);
  const t = await getTranslations("common");
  const category = "ATS";
  const { faq } = getCategoryContent(category, locale);
  const { title, heading, description, intro } = directory(locale);
  const ru = locale === "ru";
  const items = getProducts(locale).filter((p) => p.parentCategory === category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: canonical,
    inLanguage: locale,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ru ? "Главная" : "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: ru ? "Продукция" : "Products", item: `${site.url}/products` },
        { "@type": "ListItem", position: 3, name: category, item: canonical },
      ],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label={ru ? "Навигация по разделам" : "Breadcrumb"}>
        <Link href="/">{ru ? "Главная" : "Home"}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{ru ? "Продукция" : "Products"}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{category}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{category}</p>
          <h1>{heading}</h1>
          <p className="detail-copy">{intro}</p>
          <ul className="spec-list">
            {families.map(family => (
              <li key={family} className="button-row">
                <strong>{family}</strong>
                {items.filter(item => item.seriesAliases?.includes(family)).map(item => (
                  <Link key={item.slug} className="text-link" href={`/products/${item.slug}`} aria-label={item.shortName}>
                    {item.shortName.slice(family.length + 1)} →
                  </Link>
                ))}
              </li>
            ))}
          </ul>
          <div className="button-row">
            <InquiryModal triggerLabel={t("requestQuotation")} triggerClassName="btn primary" product={category} intent="quote" />
            <InquiryModal triggerLabel={t("askTechnical")} triggerClassName="btn ghost dark" product={category} intent="technical" title={t("askTechnical")} />
          </div>
        </div>
        <CategoryCover product={items[0]} />
      </section>

      <CategoryProductGrid
        category={category}
        products={items}
        seriesOptions={families.map(label => ({ label, href: `/products/ats?series=${label.toLowerCase()}` }))}
        categorySlug="ats"
      />

      {faq.length > 0 && (
        <section className="section product-faq-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{ru ? "Частые вопросы" : "Frequently asked questions"}</h2>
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
      <ApplicationLinks context="ats" locale={locale} />
    </main>
  );
}
