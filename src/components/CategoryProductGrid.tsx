"use client";

import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { productSeriesPath } from "@/lib/series-path";
import { Suspense, useEffect, useMemo, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { InquiryModal } from "@/components/InquiryModal";
import type { Product, ProductCategory } from "@/data/site";

const subCover: Record<string, string> = {
  "ac-mcb": "ac-mcb-2p", "dc-mcb": "dc-mcb-3p", "smart-circuit-breaker": "wifi-smart-mcb-2p",
};

type SeriesOption = { label: string; href: string };

type SubItem = {
  slug: string;
  label: string;
  count: number;
  image: string;
};

type Props = {
  category: ProductCategory;
  categoryTitle?: string;
  productHeading?: string;
  products: Product[];
  seriesOptions: SeriesOption[];
  initialSeries?: string;
  hasSubs?: boolean;
  subs?: SubItem[];
  categorySlug: string;
};

// The menu uses "ATS-ST Series", the directory uses "ats-st" and the
// Russian catalog translates the series name. Model codes remain unchanged.
function atsFamily(value: string) {
  const match = /^(?:Серия )?(ATS-ST|ATS-W2R|STQ[12])(?: Series)?$/i.exec(value);
  return match ? match[1].toLowerCase() : value;
}

export function CategoryProductGrid(props: Props) {
  return (
    <Suspense fallback={null}>
      <CategoryProductGridInner {...props} />
    </Suspense>
  );
}

function CategoryProductGridInner({
  category,
  categoryTitle = category,
  productHeading,
  products,
  seriesOptions,
  initialSeries = "",
  hasSubs = false,
  subs = [],
  categorySlug,
}: Props) {
  const t = useTranslations("categoryGrid");
  const tc = useTranslations("common");
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [series, setSeries] = useState(initialSeries);
  const gridRef = useRef<HTMLElement>(null);
  const isInitialMount = useRef(true);

  // Read series from URL on mount and when URL changes
  useEffect(() => {
    const urlSeries = searchParams.get("series") ?? "";
    setSeries(urlSeries);

    // Auto-scroll to product grid only on initial page load with series parameter
    if (urlSeries && isInitialMount.current && gridRef.current) {
      setTimeout(() => {
        const yOffset = -120; // 向上偏移，留出导航栏空间
        const element = gridRef.current;
        if (element) {
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 150);
    }

    // Mark that we've passed the initial mount
    isInitialMount.current = false;
  }, [searchParams]);

  // Update URL when series changes
  const updateSeriesUrl = (newSeries: string) => {
    setSeries(newSeries);

    const params = new URLSearchParams(searchParams.toString());
    if (newSeries) {
      params.set("series", newSeries);
    } else {
      params.delete("series");
    }

    const newUrl = params.toString() ? `${pathname}?${params.toString()}` : pathname;
    router.replace(newUrl, { scroll: false });
  };

  const selected = category === "ATS" ? atsFamily(series) : series;
  const visible = useMemo(
    () =>
      selected
        ? products.filter((p) => p.series === selected || p.seriesAliases?.includes(selected))
        : products,
    [products, selected],
  );

  if (hasSubs) {
    return (
      <section className="section category-grid-section">
        <div className="category-grid-head">
          <div>
            <span className="section-mark" aria-hidden="true" />
            <h2 className="category-grid-title">{t("seriesHeading", { category: categoryTitle })}</h2>
          </div>
          <p className="muted">
            {t("seriesCount", { count: subs.length })}
          </p>
        </div>

        <div className="sub-card-grid">
          {subs.map((s) => (
            <Link key={s.slug} className="sub-card" href={productSeriesPath(categorySlug, s.slug)}>
              <div className="sub-card-image">
                {s.image && <CatalogueImage view={catalogueViews(subCover[s.slug] ?? s.slug, s.image)[0]} alt={s.label} />}
              </div>
              <div className="sub-card-body">
                <h3>{s.label}</h3>
                <p>{t("productCount", { count: s.count })}</p>
                <span className="sub-card-cta">{t("exploreSeries")}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  const showSeriesBar = seriesOptions.length > 1;

  return (
    <section className="section category-grid-section" ref={gridRef}>
      <div className="category-grid-head">
        <div>
          <span className="section-mark" aria-hidden="true" />
          <h2 className="category-grid-title">{productHeading ?? t("productsHeading", { category: categoryTitle })}</h2>
        </div>
        <p className="muted">
          {t("productsAvailable", { count: category === "ATS" ? visible.length : products.length })}
        </p>
      </div>

      {showSeriesBar && (
        <div className="series-strip" aria-label={t("subSeriesAria")}>
          <button
            type="button"
            className={`series-chip ${series === "" ? "active" : ""}`}
            onClick={() => updateSeriesUrl("")}
          >
            {t("allFilter", { category: categoryTitle })}
          </button>
          {seriesOptions.map((opt) => {
            const value = decodeURIComponent(opt.href.split("series=")[1] || "");
            const active = selected === (category === "ATS" ? atsFamily(value) : value);
            return (
              <button
                key={opt.label}
                type="button"
                className={`series-chip ${active ? "active" : ""}`}
                onClick={() => updateSeriesUrl(value)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="product-grid">
        {visible.map((product) => (
          <article className="product-card" key={product.slug}>
            <div className="product-card-image">
              <CatalogueImage view={catalogueViews(product.slug, product.image)[0]} alt={product.name} />
            </div>
            <div className="product-card-body">
              <h3>{product.name}</h3>
              <div className="product-card-actions">
                <Link className="small-btn outline" href={`/products/${product.slug}`}>
                  {tc("viewDetails")}
                </Link>
                <InquiryModal
                  triggerLabel={tc("inquireNow")}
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
  );
}
