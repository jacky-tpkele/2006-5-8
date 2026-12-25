import { useLocale } from "next-intl";
import { MarketBrief } from "@/components/MarketBrief";
import { InquiryModal } from "@/components/InquiryModal";
import { Link } from "@/i18n/navigation";

export function FeaturesGrid() {
  const ru = useLocale() === "ru";
  const steps = ru ? [
    ["Модель и схема", "Сверьте ширину корпуса и число реле с чертежом. Запишите код заказа, чтобы в партии пришло согласованное исполнение."],
    ["Приложение и учёт", "Запросите снимки экрана Tuya Smart с показаниями в кВт·ч для вашего региона. Уточните, какие данные сохраняются при потере связи."],
    ["Таймеры и управление", "Попросите показать расписание для вашего часового пояса и состояние устройства при восстановлении связи."],
    ["Документация", "Согласуйте список документов для вашей страны. Сверьте коды моделей в паспорте и протоколах испытаний."],
    ["Маркировка и упаковка", "Уточните стоимость макета, язык инструкции и минимальный тираж по каждому дизайну коробки."],
    ["Цена и повторный заказ", "Запросите цену образца и партии отдельно. Уточните срок поставки и порядок согласования замены компонентов или прошивки."],
  ] : [
    ["Model and drawing", "Match the housing width and relay version to the drawing. Record the order code so the bulk order specifies the same version."],
    ["App and metering", "Request Tuya Smart screenshots of the kWh history for your region. Check which readings are retained when the connection drops."],
    ["Schedules and controls", "Ask for a timer demonstration in your time zone and a record of the device status after reconnection."],
    ["Market documents", "List the documents your importer requires. Check the model references on the datasheet and test records."],
    ["Private label packaging", "Request artwork charges, manual languages and the minimum print run for each carton design."],
    ["Pricing and reorders", "Compare sample and quantity prices separately. Confirm lead time and how the supplier will flag hardware or firmware changes."],
  ];
  return (
    <>
    <MarketBrief market="us" ru={ru} />
    <section className="section features-grid-section" id="oem-order" style={{ scrollMarginTop: 110 }}>
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Закупка для дистрибьюторов" : "Distributor purchasing"}</p>
        <h2>{ru ? "Как согласовать образец Wi-Fi перед заказом партии OEM" : "What to confirm with a Wi-Fi circuit breaker manufacturer before a bulk order"}</h2>
      </div>
      <div className="features-grid">
        {steps.map(([title, description]) => (
          <div className="feature-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
      <div className="button-row" style={{ justifyContent: "center", marginTop: 24 }}>
        <Link className="text-link" href="/tools/wifi-breaker-oem-checklist">
          {ru ? "Чек-лист для образца и первой партии" : "Open the OEM sample checklist"} →
        </Link>
        <InquiryModal triggerLabel={ru ? "Запросить цены" : "Get sample and bulk prices"}
          triggerClassName="btn primary" intent="quote" product="Smart Wi-Fi MCB"
          initialSubject={ru ? "Образцы и партия OEM" : "OEM sample and bulk order"}
          initialMessage={ru
            ? "Исполнение и число реле: \nСтрана поставки и напряжение сети: \nКоличество образцов и объём первой партии: \nЯзык маркировки и упаковка: \nУкажите минимальный заказ по каждой модели, стоимость макета, цену образца и партии, сроки поставки."
            : "Model and relay option: \nDestination and supply voltage: \nSamples and first order quantities: \nLabel language and carton artwork: \nPlease separate minimums by model, artwork charges, sample and bulk unit prices, and lead times."} />
      </div>
    </section>
    </>
  );
}
