import { SeriesHero } from "../ac-mcb/SeriesHero";
import { InquiryModal } from "@/components/InquiryModal";

export function rcboQuote(ru: boolean) {
  const title = ru ? "Запросить оптовые цены" : "Request a bulk quote";
  const lines = ru ? [
    "Страна и место поставки: ",
    "По каждой позиции TPK L6-40 укажите тип / номинальный ток (А) / чувствительность (мА) / характеристику / количество: ",
    "Количество образцов и срок поставки: ",
    "Нужные документы на конкретную модель: ",
    "Прошу указать артикул по каждой позиции и отдельно рассчитать цены и сроки для образцов и партии.",
  ] : [
    "Destination country and delivery point: ",
    "One TPK L6-40 line per variant — type / rated current (A) / sensitivity (mA) / trip curve / quantity: ",
    "Sample quantity and requested delivery date: ",
    "Documents needed for the exact model: ",
    "Please give the order code for each line and quote sample and bulk prices and lead times separately.",
  ];
  return {
    product: "RCBO Australia NZ", intent: "quote", triggerLabel: title, title,
    initialSubject: ru ? "Образцы и партия TPK L6-40" : "TPK L6-40 sample and bulk pricing",
    initialMessage: lines.join("\n"),
  };
}

export function HeroSection({ locale = "en" }: { locale?: string }) {
  const ru = locale === "ru";
  return (
    <SeriesHero slug="1pn-rcbo" alt={ru ? "Дифавтомат 1P+N с кнопкой проверки" : "Compact 1P+N RCBO with a test button and side markings"}>
      <h1>{ru ? "Закупка дифавтоматов типа A для Австралии и Новой Зеландии" : "Type A RCBOs for Australian and New Zealand buyers"}</h1>
      <p className="cb-hero-subtitle">
        {ru ? "Для расчёта цен на TPK L6-40 укажите страну поставки и количество по каждому номиналу. До заказа партии сверьте артикул образца с паспортом и перечнем моделей в протоколе испытаний."
          : "Send your destination and quantities by rating for a TPK L6-40 quote. Before a bulk order, match the sample code to the datasheet and the model list in the test report."}
      </p>
      <div className="cb-hero-params">
        <span className="cb-param-tag">1P+N (18 mm)</span>
        <span className="cb-param-tag">1–40 A</span>
        <span className="cb-param-tag">{ru ? "Тип A" : "Type A"}</span>
        <span className="cb-param-tag">10 / 30 / 50 / 100 mA</span>
        <span className="cb-param-tag">6 kA</span>
      </div>
      <div className="cb-hero-cta">
        <InquiryModal triggerClassName="btn primary" {...rcboQuote(ru)} />
        <InquiryModal triggerLabel={ru ? "Отправить спецификацию" : "Send Your Specifications"} triggerClassName="btn ghost dark" intent="specs" product="RCBO Australia NZ" />
      </div>
    </SeriesHero>
  );
}
