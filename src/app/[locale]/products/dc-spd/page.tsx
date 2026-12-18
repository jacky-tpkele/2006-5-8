import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { Link } from "@/i18n/navigation";
import { InquiryModal } from "@/components/InquiryModal";
import { getTranslations } from "next-intl/server";
import {
  site,
} from "@/data/site";
import { getProducts, getSubCategories, getSubCategory } from "@/lib/i18n";
import { ApplicationLinks } from "@/components/distribution-boxes/ApplicationLinks";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { ApplicationsSection } from "./ApplicationsSection";
import { SelectionGuide } from "./SelectionGuide";
import { FAQSection } from "./FAQSection";
import { RelatedArticles } from "./RelatedArticles";


type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const subCat = getSubCategory("dc-spd", locale);
  if (!subCat) return {};

  const canonical = localizedPath("/products/dc-spd", locale);

  return {
    title: pageTitle(subCat.seoTitle),
    description: subCat.seoDescription,
    keywords: subCat.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages("/products/dc-spd"),
    },
    openGraph: {
      title: subCat.seoTitle,
      description: subCat.seoDescription,
      url: canonical,
      type: "website",
    },
  };
}

export default async function DcSpdPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("common");
  const subCat = getSubCategory("dc-spd", locale);
  if (!subCat) notFound();
  const items = getProducts(locale).filter((p) => p.subCategorySlug === "dc-spd");
  const cover = catalogueViews("dc-spd", items[0]?.image ?? "")[0].src;
  const category = "SPD";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: subCat.seoTitle,
    description: subCat.seoDescription,
    url: `${site.url}/products/dc-spd`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
        { "@type": "ListItem", position: 3, name: category, item: `${site.url}/products/spd` },
        { "@type": "ListItem", position: 4, name: subCat.label, item: `${site.url}/products/dc-spd` },
      ],
    },
  };

  const otherSubs = getSubCategories(locale).filter((s) => s.parent === category && s.slug !== "dc-spd");

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">Products</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products/spd">{category}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{subCat.label}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{category} / {subCat.label}</p>
          <h1>{subCat.hero}</h1>
          <p className="detail-copy">{subCat.intro}</p>
          <div className="button-row">
            <InquiryModal
              triggerLabel={t("requestQuote")}
              triggerClassName="btn primary"
              product={subCat.label}
              intent="quote"
            />
            <Link className="btn ghost dark" href="/products/spd">
              ← {category}
            </Link>
          </div>
        </div>
        {cover && (
          <div className="detail-visual">
            <Image src={cover} alt={`${subCat.label} product family`} width={360} height={390} priority />
          </div>
        )}
      </section>

      <section className="section category-grid-section">
        <div className="category-grid-head">
          <div>
            <span className="section-mark" aria-hidden="true" />
            <h2 className="category-grid-title">{subCat.label} Products</h2>
          </div>
          <p className="muted">
            {items.length} {items.length > 1 ? "products" : "product"}
          </p>
        </div>

        <div className="product-grid">
          {items.map((product) => (
            <article className="product-card" key={product.slug}>
              <div className="product-card-image">
                <CatalogueImage view={catalogueViews(product.slug, product.image)[0]} alt={product.name} />
              </div>
              <div className="product-card-body">
                <h3>{product.name}</h3>
                <div className="product-card-actions">
                  {product.slug === subCat.slug ? (
                    <a className="small-btn outline" href="#selection-guide">
                      {locale === "ru" ? "Как выбрать" : "Selection Guide"}
                    </a>
                  ) : (
                    <Link className="small-btn outline" href={`/products/${product.slug}`}>
                      {t("viewDetails")}
                    </Link>
                  )}
                  <InquiryModal
                    triggerLabel={t("inquireNow")}
                    triggerClassName="small-btn primary"
                    product={product.name}
                    intent="quote"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {otherSubs.length > 0 && (
        <section className="section related-categories">
          <h2 className="sub-section-title">More in {category}</h2>
          <div className="sub-category-grid">
            {otherSubs.map((sub) => (
              <Link key={sub.slug} href={`/products/${sub.slug}`} className="sub-category-card">
                <h3>{sub.label}</h3>
                <p>{sub.intro}</p>
                <span className="text-link">View {sub.label} →</span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <ApplicationLinks context="dc" locale={locale} item="dc-spd" />
      <ApplicationsSection />
      <section className="section">
        <Link className="text-link" href="/products/category/spd/dc-spd#replacement">
          {locale === "ru" ? "Как запросить сменный модуль УЗИП DC" : "Check a DC SPD replacement cartridge"} →
        </Link>
      </section>
      <SelectionGuide />
      <FAQSection />
      <RelatedArticles />
    </main>
  );
}
