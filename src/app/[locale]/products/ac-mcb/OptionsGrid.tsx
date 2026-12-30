import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { findProduct } from "@/data/site";
import { InquiryModal } from "@/components/InquiryModal";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { options as enRows } from "./data";
import { options as ruRows } from "./data.ru";

export function OptionsGrid() {
  const ru = useLocale() === "ru";
  const options = ru ? ruRows : enRows;
  const quote = ru ? "Запросить цены по списку" : "Request a line-by-line quote";
  const details = ru
    ? "Страна и напряжение сети: \nПолюса / ток (А) / характеристика / отключающая способность (кА) / количество: \nУкажите для каждой позиции код заказа, цену и отличия от запроса. Приложите технический паспорт предлагаемой модели."
    : "Destination country and supply voltage: \nPoles / current (A) / trip curve / breaking capacity (kA) / quantity: \nPlease quote each line with its order code, unit price and any differences from my request. Include the matching datasheet.";
  return (
    <section className="section">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Варианты исполнения" : "Available Options"}</p>
        <h2>{ru ? "Число полюсов автоматов переменного тока" : "AC MCB Pole Configurations"}</h2>
        <p style={{ maxWidth: 720, margin: "12px auto", color: "var(--muted)" }}>
          {ru
            ? "Выберите число полюсов ниже или вставьте несколько позиций в один запрос. Для каждой укажите ток, характеристику срабатывания, отключающую способность и количество."
            : "Choose a pole count below or paste several items into one request. List the current, trip curve, breaking capacity and quantity for each AC MCB."}
        </p>
        <div className="button-row">
          <InquiryModal triggerClassName="small-btn primary" triggerLabel={quote} title={quote}
            product="AC MCB" intent="quote" initialMessage={details}
            initialSubject={ru ? "Цены по позициям" : "Line-by-line quotation"} />
          <Link className="text-link" href="/guides/ac-mcb-selection-guide#c-curve-quote">
            {ru ? "Пример заявки для характеристики C" : "C-curve quote request example"} →
          </Link>
        </div>
      </div>
      <div className="cb-options-grid">
        {options.map((o) => (
          <InquiryModal
            key={o.name}
            triggerLabel={o.name}
            triggerClassName="cb-option-card"
            triggerContent={
              <>
                <div className="cb-option-media">
                  <CatalogueImage view={catalogueViews(o.slug, o.image)[0]} alt={o.name} />
                </div>
                <div className="cb-option-body">
                  <h3>{o.name}</h3>
                  <p>{o.description}</p>
                </div>
              </>
            }
            product={findProduct(o.slug)?.name ?? o.name}
            intent="quote"
            initialMessage={details}
          />
        ))}
      </div>
    </section>
  );
}
