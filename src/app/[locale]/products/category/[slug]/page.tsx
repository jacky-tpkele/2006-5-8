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
  const voltage = slug === "voltage-protector" && locale === "en";
  const title = voltage ? "Voltage Protectors | DIN Rail and Plug-in Models" : content.seoTitle;
  const description = voltage
    ? "Compare DIN rail and plug-in voltage protectors for overvoltage and undervoltage. View PN2 and CZVA models, request datasheets or get a bulk quote."
    : content.seoDescription;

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
  const heroImage = items[0]?.image;
  const voltage = slug === "voltage-protector";
  const ru = locale === "ru";
  const categoryUrl = site.url + localizedPath(`/products/category/${slug}`, locale);
  const heroTitle = voltage
    ? (ru ? "Реле напряжения на DIN-рейку и в розетку" : "DIN rail and plug-in voltage protectors")
    : content.hero;
  const intro = voltage
    ? (ru ? "Сравните модели для электрощита и отдельного прибора. Укажите напряжение сети, ток нагрузки и количество при запросе цены."
      : "Compare overvoltage and undervoltage protection for a distribution panel or a single appliance. For a quote, send the supply voltage, load current and quantity.")
    : content.intro;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: heroTitle,
    description: intro,
    url: categoryUrl,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url + localizedPath("/", locale) },
        { "@type": "ListItem", position: 2, name: "Products", item: site.url + localizedPath("/products", locale) },
        { "@type": "ListItem", position: 3, name: category, item: categoryUrl },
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

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">Products</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{category}</span>
      </nav>

      <section className="section category-hero">
        <div>
          <p className="eyebrow">{category}</p>
          <h1>{heroTitle}</h1>
          <p className="detail-copy">{intro}</p>
          {voltage ? (
            <div className="button-row">
              <Link className="text-link" href="/products/pn2-va2">{ru ? "На DIN-рейку" : "DIN rail"} · PN2-VA2 →</Link>
              <Link className="text-link" href="/products/czva1">{ru ? "В розетку" : "Plug-in"} · CZVA1 →</Link>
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
            />
            <InquiryModal
              triggerLabel={t("downloadCatalog")}
              triggerClassName="btn ghost dark"
              product={category}
              intent="catalog"
              title={t("requestCatalog")}
            />
          </div>
        </div>
        {heroImage && (
          <div className="detail-visual">
            <Image src={heroImage} alt={`${category} product family`} width={360} height={390} priority />
          </div>
        )}
      </section>

      {!voltage && <CategorySeoContent slug={slug} />}

      <CategoryProductGrid
        category={category}
        products={items}
        seriesOptions={hasSubs ? [] : (menuGroup?.children ?? [])}
        initialSeries={series ?? ""}
        hasSubs={hasSubs}
        subs={subs.map((s) => ({
          slug: s.slug,
          label: s.label,
          count: items.filter((p) => p.subCategorySlug === s.slug).length,
          image: items.find((p) => p.subCategorySlug === s.slug)?.image ?? heroImage ?? "",
        }))}
        categorySlug={slug}
      />

      {voltage && <CategorySeoContent slug={slug} />}

      {content.faq.length > 0 && (
        <section className="section category-faq">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="category-faq-title">Frequently Asked Questions</h2>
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

      <section className="section related-categories">
        <span className="section-mark" aria-hidden="true" />
        <h2 className="related-title">Other Categories</h2>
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
