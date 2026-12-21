import { Link } from "@/i18n/navigation";
import { catalogUploadHref } from "@/lib/catalog-upload";
import type { ProductCategory } from "@/data/site";
import { InquiryModal } from "./InquiryModal";
import styles from "./ModelDocuments.module.css";

// Ask for documentation for the offer, without claiming a mark for an entire series.
const checks: Record<ProductCategory, [string, string]> = {
  MCB: ["Pole arrangement, supply and trip characteristics", "Число полюсов, питание и характеристика отключения"],
  MCCB: ["Frame, current rating and DC pole diagram", "Типоразмер, номинальный ток и схема полюсов DC"],
  RCBO: ["Trip curve, residual current type and sensitivity", "Характеристика отключения, тип и чувствительность дифзащиты"],
  SPD: ["Base, cartridge code and AC or DC rating", "Основание, код модуля и параметры AC или DC"],
  "Energy Meter": ["Measured quantities, current input and interface", "Измеряемые величины, токовый вход и интерфейс"],
  ATS: ["Source voltages, switching sequence and pole arrangement", "Напряжения источников, порядок переключения и полюса"],
  "Voltage Protector": ["Phase arrangement, thresholds and reset delay", "Число фаз, пороги и задержка включения"],
  "Combiner Box": ["Input groups, cable entries and parts list", "Группы вводов, кабельные вводы и перечень аппаратов"],
};

export function ModelDocuments({ slug, name, family, ru }: { slug?: string; name: string; family: ProductCategory; ru: boolean }) {
  const check = checks[family][ru ? 1 : 0];
  const items = ru ? [
    ["Маркировка образца", "Запросите фото с обозначением модели. Сверьте его с кодом в предложении."],
    ["Паспорт изделия", check + ". Уточните параметры выбранного исполнения."],
    ["Документы для поставки", "Укажите страну и стандарт из заявки. Запросите список доступных документов с областью действия."],
  ] : [
    ["Sample label", "Ask for a photo of the exact variant. Match its model code to the quotation."],
    ["Technical data", check + ". Check these details against the proposed datasheet."],
    ["Market documents", "Name the country and any required standard. Check which reports or declarations cover the quoted code."],
  ];
  const message = ru
    ? `Уточните доступные документы на ${name}.\nСтрана поставки: \nИсполнение и количество: \nТребования заказчика: \n\nПрошу указать код модели и доступность фото маркировки, паспорта и протоколов испытаний.\nДля проверки: ${check}.`
    : `Please confirm the documents available for ${name}.\nDestination country: \nVariant and quantity: \nRequired standard or customer specification: \n\nPlease identify the exact order code and confirm availability of a label photo, datasheet and relevant test reports.\nItems to verify: ${check}.`;
  return (
    <section id="model-documents" className={`section ${styles.review}`}>
      <p className="eyebrow">{ru ? "Проверка модели" : "Model verification"}</p>
      <h2 className="sub-section-title">{ru ? "Что проверить до заказа" : "What to check before ordering"} · {name}</h2>
      <dl>{items.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
      <div className="button-row">
        <InquiryModal triggerClassName="btn primary" intent="datasheet" product={name}
          triggerLabel={ru ? "Запросить документы на модель" : "Request model documents"}
          initialSubject={ru ? "Запрос документов на модель" : "Request model documents"}
          initialMessage={message} />
        <Link className="btn ghost dark" href={catalogUploadHref(slug)}>
          {ru ? "Прикрепить спецификацию" : "Attach a specification"}
        </Link>
      </div>
    </section>
  );
}
