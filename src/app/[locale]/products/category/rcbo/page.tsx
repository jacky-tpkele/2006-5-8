import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";
import { InquiryModal } from "@/components/InquiryModal";
import { site } from "@/data/site";
import { getCategoryContent, getProducts } from "@/lib/i18n";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getCategoryContent("RCBO", locale);
  const canonical = localizedPath("/products/category/rcbo", locale);

  return {
    title: pageTitle(content.seoTitle),
    description: content.seoDescription,
    keywords: content.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages("/products/category/rcbo"),
    },
    openGraph: {
      title: content.seoTitle,
      description: content.seoDescription,
      url: canonical,
      type: "website",
    },
  };
}

export default async function RcboCategoryPage({ params }: PageProps) {
  const { locale } = await params;
  const ru = locale === "ru";
  const t = await getTranslations("common");
  const category = "RCBO";
  const content = getCategoryContent(category, locale);
  const items = getProducts(locale).filter((p) => p.parentCategory === category);
  const heroImage = items[0]?.image;
  const pageUrl = (path: string) => site.url + localizedPath(path, locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: content.seoTitle,
    description: content.seoDescription,
    url: pageUrl("/products/category/rcbo"),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("home"), item: pageUrl("/") },
        { "@type": "ListItem", position: 2, name: t("products"), item: pageUrl("/products") },
        { "@type": "ListItem", position: 3, name: category, item: pageUrl("/products/category/rcbo") },
      ],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">{t("home")}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{t("products")}</Link>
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
            <div className="app-pill-row" aria-label="Typical applications">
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
        {heroImage && (
          <div className="category-hero-image">
            <Image src={heroImage} alt={`${category} products`} width={520} height={520} priority />
          </div>
        )}
      </section>

      <CategoryProductGrid
        category={category}
        products={items}
        seriesOptions={[]}
        categorySlug="rcbo"
      />

      {content.faq && content.faq.length > 0 && (
        <section className="section product-faq-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{ru ? "Частые вопросы" : "Frequently Asked Questions"}</h2>
          <div className="faq-list">
            <div className="button-row">
              <Link className="text-link" href="/blog/rcbo-australia-new-zealand-selection-guide#type-a">
                {ru ? "Сравнение дифавтоматов типов A и AC (англ.) →" : "Type A vs Type AC RCBO comparison →"}
              </Link>
              <Link className="text-link" href="/products/1pn-rcbo">
                {ru ? "Характеристики дифавтомата 1P+N, 18 мм →" : "1P+N 18mm RCBO specifications →"}
              </Link>
            </div>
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
