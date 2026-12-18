import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { Link } from "@/i18n/navigation";

export function ProductsGrid() {
  const products = [
    {
      slug: "wifi-smart-mcb-1p",
      name: "18mm Wi-Fi Smart Circuit Breaker",
      image: "/assets/products/smart-mcb-18mm.webp",
      summary: "Ultra-compact 18mm smart MCB with WiFi remote control and real-time monitoring.",
      features: ["18×84×68mm", "Single relay", "1-63A configurable", "WiFi + Tuya Smart"],
    },
    {
      slug: "wifi-smart-mcb-2p",
      name: "2P Wi-Fi Smart Circuit Breaker",
      image: "/assets/products/smart-mcb-2p.webp",
      summary: "Dual-pole smart MCB with single/dual relay options for commercial applications.",
      features: ["36×84×68mm", "2P", "Single/Dual relay", "kWh monitoring"],
    },
    {
      slug: "wifi-earthleakage-mcb",
      name: "Wi-Fi Smart Earth Leakage Circuit Breaker",
      image: "/assets/products/smart-mcb-leakage.webp",
      summary: "Review leakage current and energy readings in the app. Request test documents for the intended application.",
      features: ["36×85×65mm", "2P", "Leakage display", "Temperature monitoring"],
    },
  ];

  return (
    <section className="section products-grid-section">
      <div className="section-heading centered">
        <p className="eyebrow">Product Range</p>
        <h2>Smart Wi-Fi Circuit Breaker Series</h2>
        <p style={{ color: "var(--muted)", marginTop: 12, maxWidth: 720, marginInline: "auto" }}>
          Compare the space available on your DIN rail, the required number of poles and the monitoring functions for each model.
        </p>
        <div className="button-row" style={{ justifyContent: "center" }}>
          <Link className="text-link" href="/guides/wifi-circuit-breaker-buying-guide">
            Compare models with kWh metering →
          </Link>
          <Link className="text-link" href="/products/category/mcb/smart-circuit-breaker#manufacturer-questions">
            Request a sample feature list →
          </Link>
        </div>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <Link key={product.slug} href={`/products/${product.slug}`} className="product-card">
            <div className="product-card-image">
              <CatalogueImage view={catalogueViews(product.slug, product.image)[0]} alt={product.name} />
            </div>
            <div className="product-card-body">
              <h3>{product.name}</h3>
              <p className="product-summary">{product.summary}</p>
              <ul className="product-features">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <span className="product-card-cta">View Details →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
