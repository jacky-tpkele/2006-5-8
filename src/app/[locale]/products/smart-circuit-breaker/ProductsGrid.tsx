import { CatalogueImage } from "@/components/CatalogueImage";
import { InquiryModal } from "@/components/InquiryModal";
import { catalogueViews } from "@/data/catalogue-views";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export function ProductsGrid() {
  const ru = useLocale() === "ru";
  const request = ru ? "Запросить характеристики образца" : "Request a sample feature list";
  const products = [
    {
      slug: "wifi-smart-mcb-1p",
      name: ru ? "Автомат Wi-Fi 1P, 18 мм" : "18mm Wi-Fi Smart Circuit Breaker",
      image: "/assets/products/smart-mcb-18mm.webp",
      summary: ru ? "Уточните глубину установки и запросите образец экрана с показаниями." : "Ask for a side drawing and an example of the energy history screen for the 18 mm model.",
      features: ["18 × 84 × 68 mm", ru ? "Одно реле" : "Single relay", "Tuya Smart"],
    },
    {
      slug: "wifi-smart-mcb-2p",
      name: ru ? "Автомат Wi-Fi 2P" : "2P Wi-Fi Smart Circuit Breaker",
      image: "/assets/products/smart-mcb-2p.webp",
      summary: ru ? "Укажите число реле в заказе и сверьте схему клемм для выбранной версии." : "Specify the relay version in your order and match its terminal drawing to the sample.",
      features: ["36 × 84 × 68 mm", "2P", ru ? "Одно или два реле" : "Single or dual relay"],
    },
    {
      slug: "wifi-earthleakage-mcb",
      name: ru ? "Модель Wi-Fi с контролем утечки" : "Wi-Fi Smart Earth Leakage Circuit Breaker",
      image: "/assets/products/smart-mcb-leakage.webp",
      summary: ru ? "Сравните показания тока утечки и энергии в приложении. Запросите протоколы для выбранной модели." : "Review leakage current and energy readings in the app. Request test documents for the intended application.",
      features: ["36 × 85 × 65 mm", ru ? "Ток утечки" : "Leakage display", ru ? "Температура" : "Temperature monitoring"],
    },
  ];

  return (
    <section className="section products-grid-section">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Модели" : "Product Range"}</p>
        <h2>{ru ? "Автоматы Wi-Fi для установки на DIN-рейку" : "Smart Wi-Fi Circuit Breaker Series"}</h2>
        <p style={{ color: "var(--muted)", marginTop: 12, maxWidth: 720, marginInline: "auto" }}>
          {ru
            ? "Сравните ширину на DIN-рейке и число полюсов. Перед заказом образца уточните, какое приложение используется, нужен ли шлюз и какие показания доступны для выбранной модели."
            : "Compare DIN rail width and pole count. Before ordering a sample, ask which app the model uses, whether it needs a gateway and which readings you can see on your phone."}
        </p>
        <div className="button-row" style={{ justifyContent: "center" }}>
          <InquiryModal
            triggerClassName="small-btn primary"
            triggerLabel={request}
            title={request}
            product="Smart Wi-Fi MCB"
            intent="technical"
            initialSubject={ru ? "Характеристики образца" : "Sample feature list"}
            initialMessage={ru
              ? "Модель или число полюсов и ширина на DIN-рейке: \nСтрана и напряжение сети: \nКоличество образцов: \nУточните код модели, название приложения и нужен ли шлюз. Пришлите снимок экрана с доступными показаниями, включая кВт·ч, если есть."
              : "Model or pole count and DIN rail width: \nDestination country and supply voltage: \nSample quantity: \nPlease confirm the order code, app name and gateway requirements. Please share a screenshot of the readings for this model, including kWh if available."}
          />
          <Link className="text-link" href="/guides/wifi-circuit-breaker-buying-guide#sample-request">
            {ru ? "Проверка образца (EN)" : "Sample checklist"} →
          </Link>
          <Link className="text-link" href="/products/category/mcb/smart-circuit-breaker#manufacturer-questions">
            {ru ? "Вопросы производителю" : "Manufacturer questions"} →
          </Link>
          <a className="text-link" href="#oem-order">
            {ru ? "Цены для дистрибьюторов" : "Distributor pricing and OEM orders"} ↓
          </a>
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
              <span className="product-card-cta">{ru ? "Характеристики" : "View Details"} →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
