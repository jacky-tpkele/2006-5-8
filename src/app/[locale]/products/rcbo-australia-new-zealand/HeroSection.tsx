import { SeriesHero } from "../ac-mcb/SeriesHero";
import { InquiryModal } from "@/components/InquiryModal";

export function HeroSection({ locale = "en" }: { locale?: string }) {
  const ru = locale === "ru";
  return (
    <SeriesHero slug="1pn-rcbo" alt={ru ? "Дифавтомат 1P+N с кнопкой проверки" : "Compact 1P+N RCBO with a test button and side markings"}>
      <h1>{ru ? "Дифавтоматы для Австралии и Новой Зеландии" : "RCBO Manufacturer for Australia & New Zealand"}</h1>
      <p className="cb-hero-subtitle">
        {ru ? "Дифавтомат 1P+N шириной 18 мм совмещает защиту от токов утечки и сверхтоков. Уточните, какие документы по AS/NZS 61009.1 и IEC/EN 61009-1 доступны для выбранной модели."
          : "The 18 mm 1P+N RCBO combines residual current and overcurrent protection in one DIN rail module. Check which AS/NZS 61009.1 and IEC/EN 61009-1 documents cover your model."}
      </p>
      <div className="cb-hero-params">
        <span className="cb-param-tag">1P+N (18 mm)</span>
        <span className="cb-param-tag">1–40 A</span>
        <span className="cb-param-tag">{ru ? "Тип A / AC" : "Type A / AC"}</span>
        <span className="cb-param-tag">10 / 30 / 50 / 100 mA</span>
        <span className="cb-param-tag">6 kA</span>
      </div>
      <div className="cb-hero-cta">
        <InquiryModal triggerLabel={ru ? "Запросить цену" : "Request a Quote"} triggerClassName="btn primary" intent="quote" product="RCBO Australia NZ" />
        <InquiryModal triggerLabel={ru ? "Отправить спецификацию" : "Send Your Specifications"} triggerClassName="btn ghost dark" intent="specs" product="RCBO Australia NZ" />
      </div>
    </SeriesHero>
  );
}
