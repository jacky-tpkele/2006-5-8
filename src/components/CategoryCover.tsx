import { catalogueViews } from "@/data/catalogue-views";
import type { Product } from "@/data/site";
import { CatalogueImage } from "./CatalogueImage";

// The 1P artwork has printed callout lines. Use the existing clean 2P photo
// for general MCB category covers, keeping individual models on their own art.
export function categoryCoverProduct(items: Product[]) {
  return items.find(item => item.slug === "ac-mcb-2p") ?? items[0];
}

export function CategoryCover({ product }: { product: Product | undefined }) {
  if (!product) return null;
  const [view] = catalogueViews(product.slug, product.image);
  return (
    <div className="detail-visual">
      <div style={{ height: "clamp(244px, 29vw, 370px)" }}>
        <CatalogueImage view={view} alt={product.name} size="main" priority />
      </div>
    </div>
  );
}
