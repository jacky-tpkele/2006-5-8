import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { InquiryModal } from "@/components/InquiryModal";
import { dcMcbQuote } from "./quote";
import { options } from "./data";
import { Link } from "@/i18n/navigation";
import { findProduct } from "@/data/site";
import styles from "./models.module.css";

export function OptionsGrid({ locale = "en" }: { locale?: string }) {
  const ru = locale === "ru";
  return (
    <section className={`section ${styles.models}`} id="dc-models">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Исполнения" : "Available models"}</p>
        <h2>{ru ? "Сравнение DC MCB по числу полюсов" : "DC MCB pole configurations"}</h2>
        <p>
          <Link className="text-link" href="/guides/dc-mcb-selection-guide#dc-mcb-vs-mccb">
            {ru ? "Сравнить DC MCB и DC MCCB (EN)" : "DC MCB vs MCCB"}
          </Link>
          {" · "}
          <Link className="text-link" href="/products/dc-mccb">
            {ru ? "Автомат в литом корпусе PVM3" : "PVM3 DC molded case breaker"}
          </Link>
          {" · "}
          <Link className="text-link" href="/guides/dc-mcb-selection-guide#battery-breaker-rfq">
            {ru ? "Данные для запроса по аккумуляторам (EN)" : "Battery breaker RFQ checklist"}
          </Link>
        </p>
      </div>
      <div className="cb-options-grid">
        {options.map((o) => (
          <article key={o.slug} className={styles.model}>
            <Link href={`/products/${o.slug}`}>
              <div className="cb-option-media">
                <CatalogueImage view={catalogueViews(o.slug, o.image)[0]} alt={o.name} />
              </div>
              <div className="cb-option-body">
                <h3>{o.name} →</h3>
                <p>{ru ? o.ru : o.description}</p>
              </div>
            </Link>
            <InquiryModal
              triggerLabel={ru ? "Запросить цену" : "Request a quote"}
              triggerAriaLabel={`${ru ? "Запросить цену" : "Request a quote"} · ${o.name}`}
              triggerClassName={styles.request}
              {...dcMcbQuote(ru, findProduct(o.slug)?.name ?? o.name)}
            />
            <InquiryModal triggerLabel={ru ? "Техпаспорт" : "Datasheet"}
              triggerAriaLabel={`${ru ? "Техпаспорт" : "Datasheet"} · ${o.name}`}
              triggerClassName={styles.request} product={findProduct(o.slug)?.name ?? o.name}
              title={`${o.name} · ${ru ? "Техпаспорт" : "Datasheet"}`} intent="datasheet" />
          </article>
        ))}
      </div>
    </section>
  );
}
