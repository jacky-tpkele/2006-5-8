import type { ReactNode } from "react";
import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { findProduct } from "@/data/site";
import styles from "./SeriesSections.module.css";

type SeriesHeroProps = {
  slug: "ac-mcb-2p" | "dc-mcb-3p" | "wifi-smart-mcb-2p" | "1pn-rcbo";
  alt: string;
  children: ReactNode;
};

export function SeriesHero({ slug, alt, children }: SeriesHeroProps) {
  const product = findProduct(slug);
  return (
    <section className={styles.hero}>
      <div className={`section ${styles.inner}`}>
        <div className="cb-hero-content">{children}</div>
        {product && (
          <div className={styles.product}>
            <CatalogueImage view={catalogueViews(slug, product.image)[0]} alt={alt} size="main" priority />
          </div>
        )}
      </div>
    </section>
  );
}
