import type { Metadata } from "next";
import { SeriesBreadcrumb, seriesCopy, seriesLabel, seriesMetadata, SpdOrder } from "../spd/SpdOrder";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { Link } from "@/i18n/navigation";
import { InquiryModal } from "@/components/InquiryModal";
import { getTranslations } from "next-intl/server";
import { getProducts, getSubCategories, getSubCategory } from "@/lib/i18n";
import { ApplicationLinks } from "@/components/distribution-boxes/ApplicationLinks";
import { ApplicationsSection } from "./ApplicationsSection";
import { SelectionGuide } from "./SelectionGuide";
import { FAQSection } from "./FAQSection";
import { RelatedArticles } from "./RelatedArticles";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return seriesMetadata("ac-spd", locale);
}

export default async function AcSpdPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("common");
  const subCat = getSubCategory("ac-spd", locale);
  if (!subCat) notFound();
  const items = getProducts(locale).filter((p) => p.subCategorySlug === "ac-spd");
  const cover = catalogueViews("ac-spd", items[0]?.image ?? "")[0].src;
  const category = "SPD";

  const otherSubs = getSubCategories(locale).filter((s) => s.parent === category && s.slug !== "ac-spd");

  return (
    <main>
      <SeriesBreadcrumb slug="ac-spd" locale={locale} />
      <section className="section category-hero">
        <SpdOrder slug="ac-spd" locale={locale} />
        {cover && (
          <div className="detail-visual">
            <Image src={cover} alt={locale === "ru" ? "Серия " + seriesLabel("ac-spd", locale) : `${subCat.label} product family`} width={360} height={390} priority />
          </div>
        )}
      </section>

      <section className="section category-grid-section">
        <div className="category-grid-head">
          <div>
            <span className="section-mark" aria-hidden="true" />
            <h2 className="category-grid-title">{locale === "ru" ? `Модели ${seriesLabel("ac-spd", locale)}` : `${subCat.label} Products`}</h2>
          </div>
          <p className="muted">
            {locale === "ru" ? `Моделей в каталоге — ${items.length}` : `${items.length} ${items.length === 1 ? "product" : "products"}`}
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
          <h2 className="sub-section-title">{locale === "ru" ? "Другие серии УЗИП" : `More in ${category}`}</h2>
          <div className="sub-category-grid">
            {otherSubs.map((sub) => (
              <Link key={sub.slug} href={`/products/${sub.slug}`} className="sub-category-card">
                <h3>{sub.slug === "dc-spd" ? seriesLabel(sub.slug, locale) : sub.label}</h3>
                <p>{sub.slug === "dc-spd" ? seriesCopy(sub.slug, locale).description : sub.intro}</p>
                <span className="text-link">{locale === "ru" ? "Смотреть серию" : `View ${sub.label}`} →</span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <ApplicationLinks context="ac" locale={locale} item="ac-spd" />
      <ApplicationsSection ru={locale === "ru"} />
      <SelectionGuide ru={locale === "ru"} />
      <FAQSection ru={locale === "ru"} />
      <RelatedArticles ru={locale === "ru"} />
    </main>
  );
}
