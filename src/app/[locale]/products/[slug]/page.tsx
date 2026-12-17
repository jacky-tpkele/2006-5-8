import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { CertIcon } from "@/components/CertIcon";
import { InquiryModal } from "@/components/InquiryModal";
import { ProductGallery } from "@/components/ProductGallery";
import { getTranslations } from "next-intl/server";
import {
  categorySlugMap,
  certifications,
  getProductGallery,
  getProductKeyFeatures,
  getProductTechnicalSpecs,
  getRelatedProducts,
  oemCapabilities,
  products,
  site,
} from "@/data/site";
import { getCategoryContent, getProduct, getProducts, getSubCategory } from "@/lib/i18n";
import { modelSearchCopy, selectionReading } from "@/data/product-discovery";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { ApplicationLinks, appContextForProduct } from "@/components/distribution-boxes/ApplicationLinks";
import { ConfiguratorCta, ctaItemForProduct } from "@/components/box-configurator/ConfiguratorLink";

type ProductPageProps = {
  params: Promise<{ slug: string; locale: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const product = getProduct(slug, locale);
  if (!product) return {};

  const canonical = localizedPath(`/products/${product.slug}`, locale);
  const { title, description } = modelSearchCopy(product, locale);

  return {
    title,
    description,
    keywords: product.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages(`/products/${product.slug}`),
    },
    openGraph: {
      title: `${title} | TPKELE`,
      description,
      url: canonical,
      images: [{ url: product.image, width: 600, height: 600, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug, locale } = await params;
  const product = getProduct(slug, locale);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "common" });

  const categorySlug = categorySlugMap[product.parentCategory];
  const subCat = product.subCategorySlug ? getSubCategory(product.subCategorySlug, locale) : undefined;
  const categoryPath = `/products/category/${categorySlug}`;
  const collectionPath = !subCat
    ? categoryPath
    : subCat.slug === "ac-mcb" || subCat.slug === "dc-mcb"
      ? `/products/${subCat.slug}`
      : `${categoryPath}/${subCat.slug}`;
  const productPath = `/products/${product.slug}`;
  const pageUrl = (path: string) => `${site.url}${localizedPath(path, locale)}`;

  const gallery = getProductGallery(product);
  const keyFeatures = getProductKeyFeatures(product, 5);
  const technicalSpecs = getProductTechnicalSpecs(product);
  const related = getRelatedProducts(product, 8, getProducts(locale));
  const reading = selectionReading(product, locale);
  const relatedScopeLabel = subCat ? subCat.label : product.parentCategory;
  const catContent = getCategoryContent(product.parentCategory, locale);

  // This is a quote-only specification page. There is no published price or stock feed.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    url: pageUrl(productPath),
    name: product.name,
    image: gallery.map((src) => new URL(src, site.url).href),
    description: product.description,
  };

  const breadcrumbs = [
    { name: t("home"), path: "/" },
    { name: t("products"), path: "/products" },
    { name: product.parentCategory, path: categoryPath },
    ...(subCat ? [{ name: subCat.label, path: collectionPath }] : []),
    { name: product.name, path: productPath },
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: pageUrl(path),
    })),
  };

  const faqJsonLd = catContent?.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: catContent.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <nav className="slim-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">{t('home')}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{t('products')}</Link>
        <span aria-hidden="true">/</span>
        <Link href={categoryPath}>{product.parentCategory}</Link>
        {subCat && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={collectionPath}>{subCat.label}</Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="current">{product.name}</span>
      </nav>

      <section className="section product-detail-hero">
        <ProductGallery
          images={gallery}
          alt={product.name}
          productName={product.name}
          category={product.parentCategory}
        />
        <div className="product-detail-info">
          <p className="eyebrow">{product.category}{subCat ? ` / ${subCat.label}` : ""}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-description">{product.description}</p>
          <div className="product-detail-features">
            <h2 className="features-heading">{t('keyFeatures')}</h2>
            <ul>
              {keyFeatures.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>
          <div className="button-row">
            <InquiryModal
              triggerLabel={t('requestQuotation')}
              triggerClassName="btn primary"
              product={product.name}
              intent="quote"
            />
            <InquiryModal
              triggerLabel={t('askTechnical')}
              triggerClassName="btn ghost dark"
              product={product.name}
              intent="technical"
              title={t('askTechnical')}
            />
          </div>
          <div className="inline-cta-card">
            <p>{t('needDatasheet')}</p>
            <InquiryModal
              triggerLabel={t('getDatasheet')}
              triggerClassName="btn primary"
              product={product.name}
              intent="datasheet"
              title={t('getDatasheet')}
            />
          </div>
        </div>
      </section>

      {catContent?.applications && catContent.applications.length > 0 && (
        <section className="section product-application-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{t('typicalApplications')}</h2>
          <div className="app-pill-row">
            {catContent.applications.map((a) => (
              <span className="app-pill" key={a}>{a}</span>
            ))}
          </div>
        </section>
      )}

      {subCat?.specTable ? (
        <>
          <section className="section product-spec-section">
            <h2 className="product-spec-title">{subCat.specTable.title}</h2>
            <div className="product-spec-table-wrap">
              <table className="product-spec-table spec-table-grouped">
                <thead>
                  <tr>
                    <th scope="col" className="spec-col-no">No.</th>
                    <th scope="col" className="spec-col-cat">{t('parameterCategory')}</th>
                    <th scope="col" className="spec-col-key">{t('keySpecifications')}</th>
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
        </>
      ) : product.specMatrices && product.specMatrices.length > 0 ? (
        <>
          {product.specMatrices.map((matrix) => (
            <section className="section product-spec-section" key={matrix.title}>
              <h2 className="product-spec-title">{matrix.title}</h2>
              <div className="product-spec-table-wrap">
                <table className="product-spec-table spec-table-matrix">
                  <thead>
                    <tr>
                      {matrix.headers.map((head) => (
                        <th scope="col" key={head}>{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {matrix.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={ci === 0 ? "spec-matrix-rowhead" : "spec-matrix-cell"}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {matrix.note && <p className="spec-matrix-note">{matrix.note}</p>}
            </section>
          ))}
        </>
      ) : technicalSpecs.length > 0 ? (
        <section className="section product-spec-section">
          <h2 className="product-spec-title">{t('technicalSpecifications')}</h2>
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
      ) : null}

      {product.diagrams && product.diagrams.length > 0 && (
        <section className="section product-diagram-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="product-spec-title">Technical Diagrams</h2>
          <div className="product-diagram-grid">
            {product.diagrams.map((d) => (
              <figure className="product-diagram-card" key={d.src}>
                <Image src={d.src} alt={d.alt} width={700} height={700} sizes="(max-width: 768px) 100vw, 50vw" style={{ width: "100%", height: "auto" }} />
                {d.caption && <figcaption>{d.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="trust-band-head">
          <div>
            <p className="eyebrow" style={{ marginBottom: 6 }}>Certifications & Standards</p>
            <h2 className="sub-section-title">Verified to international standards for global tenders</h2>
          </div>
        </div>
        <div className="cert-row">
          {certifications.map((cert) => (
            <div className="cert-chip" key={cert.code}>
              <CertIcon code={cert.code} className="cert-chip-icon" />
              <strong>{cert.label}</strong>
              <span>
                {cert.code === "IEC" && product.certIecDescription
                  ? product.certIecDescription
                  : cert.description}
              </span>
            </div>
          ))}
        </div>
      </section>

      {reading.length > 0 && (
        <section className="section product-related-reading">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{locale === "ru" ? "Материалы по подбору" : "Selection guides"}</h2>
          <div className="product-reading-grid">
            {reading.map((item) => (
              <Link key={item.href} href={item.href} className="product-reading-card">
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <span className="text-link">{locale === "ru" ? "Читать на английском" : "Read the guide"} →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section muted">
        <div className="oem-band">
          <div>
            <p className="eyebrow">OEM / ODM Available</p>
            <h2 className="sub-section-title">Private label this {product.parentCategory} for your brand</h2>
            <p style={{ color: "var(--muted)", marginTop: 10 }}>
              Logo, color housing, packaging and certificate documentation tailored to distributor and brand-owner programs.
            </p>
            <div className="button-row" style={{ marginTop: 16 }}>
              <InquiryModal
                triggerLabel="Get OEM Proposal"
                triggerClassName="btn primary"
                product={product.name}
                intent="factory"
              />
            </div>
          </div>
          <ul>
            {oemCapabilities.map((cap) => (
              <li key={cap}>{cap}</li>
            ))}
          </ul>
        </div>
      </section>

      {catContent?.faq?.length > 0 && (
        <section className="section product-faq-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {catContent.faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {(() => {
        const appCtx = appContextForProduct(product);
        if (appCtx) return <ApplicationLinks context={appCtx} locale={locale} item={product.parentCategory === "SPD" && appCtx !== "ats" ? `${appCtx}-spd` : undefined} />;
        const ctaItem = ctaItemForProduct(product);
        return ctaItem ? <ConfiguratorCta locale={locale} item={ctaItem} /> : null;
      })()}

      {related.length > 0 && (
        <section className="section product-related-section">
          <div className="product-related-head">
            <h2 className="product-related-title">{locale === "ru" ? "Другие модели" : "More in"} {relatedScopeLabel}</h2>
            <Link
              className="text-link"
              href={collectionPath}
            >
              {locale === "ru" ? "Смотреть все" : "View all"}
            </Link>
          </div>
          <div className="product-related-grid">
            {related.map((item) => (
              <Link
                key={item.slug}
                className="product-related-card"
                href={`/products/${item.slug}`}
              >
                <div className="product-related-image">
                  <Image src={item.image} alt={item.name} width={220} height={220} />
                </div>
                <div className="product-related-body">
                  <h3>{item.name}</h3>
                  <p>{item.application}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
