import { SeriesHero } from "../ac-mcb/SeriesHero";
import { InquiryModal } from "@/components/InquiryModal";
import { useLocale } from "next-intl";

export function HeroSection() {
  const ru = useLocale() === "ru";
  return (
    <SeriesHero slug="wifi-smart-mcb-2p" alt={ru ? "Автомат Wi-Fi на DIN-рейку с зелёной кнопкой включения и отключения" : "DIN rail Wi-Fi smart switch with a green on/off button"}>
      <h1>{ru ? "Производитель автоматов Wi-Fi" : "Wi-Fi Circuit Breaker Manufacturer"}</h1>
      <p className="cb-hero-subtitle">
        {ru
          ? "Сравните модели 1P шириной 18 мм и 2P шириной 36 мм с управлением Tuya Smart. Запросите цены на образцы и партии под своей маркой."
          : "Compare 18 mm 1P and 36 mm 2P smart breakers for DIN rail panels. Ask TPKELE for OEM sample prices, minimum order quantities and bulk pricing under your own brand."}
      </p>
      <div className="cb-hero-params">
        <span className="cb-param-tag">Tuya Smart</span>
        <span className="cb-param-tag">{ru ? "Учёт энергии, кВт·ч" : "kWh monitoring"}</span>
        <span className="cb-param-tag">{ru ? "Одно или два реле (2P)" : "2P single or dual relay"}</span>
      </div>
      <div className="cb-hero-cta">
        <InquiryModal triggerLabel={ru ? "Запросить цены OEM" : "Get OEM pricing"} triggerClassName="btn primary" intent="quote" product="Smart Wi-Fi MCB"
          initialSubject={ru ? "Цены на образцы и партии OEM" : "OEM sample and bulk pricing"}
          initialMessage={ru
            ? "Страна поставки, напряжение и частота: \nМодель, число реле и нужные функции: \nКоличество образцов и объём первой партии: \nМаркировка и упаковка: \nПрошу указать артикул и минимальный заказ по каждой модели, цену образца, цену за единицу в партии и сроки. Приложите схему клемм."
            : "Destination, supply voltage and frequency: \nModel, relay option and required functions: \nSamples and first order quantity: \nBrand and packaging: \nPlease quote each order code separately with the sample price, minimum order, bulk unit price and lead time. Include the terminal drawing."} />
        <InquiryModal triggerLabel={ru ? "Отправить требования" : "Send your specifications"} triggerClassName="btn ghost dark" intent="specs" product="Smart Wi-Fi MCB" />
      </div>
      <a href="#us-wifi-sample" className="text-link" style={{ display: "inline-block", marginTop: 18 }}>
        {ru ? "Закупки для США и таблица сравнения цен" : "US buyers · Compare supplier quotes"} ↓
      </a>
    </SeriesHero>
  );
}
