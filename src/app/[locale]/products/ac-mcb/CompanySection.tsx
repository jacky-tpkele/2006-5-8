import { useLocale } from "next-intl";
import { InquiryModal } from "@/components/InquiryModal";
import { Link } from "@/i18n/navigation";
import styles from "./SeriesSections.module.css";

interface CompanySectionProps {
  locale?: string;
  eyebrow?: string;
  title?: string;
  intros?: string[];
  highlights?: string[];
  ctaLabel?: string;
  ctaProduct?: string;
}

export function CompanySection({
  locale, eyebrow, title, intros, highlights, ctaLabel, ctaProduct = "AC MCB",
}: CompanySectionProps = {}) {
  const currentLocale = useLocale();
  const ru = (locale ?? currentLocale) === "ru";
  const description = intros ?? [ru
    ? "TPKELE производит низковольтную защитную аппаратуру в Вэньчжоу, Китай. Пришлите перечень моделей, количество и страну поставки, чтобы уточнить условия изготовления образцов и серийной партии."
    : "TPKELE manufactures low-voltage protection equipment in Wenzhou, China. Send the model numbers, quantities and destination country so we can review your sample and production requirements."];
  const items = highlights ?? (ru ? [
    "Чертёж и маркировка выбранной модели",
    "Протоколы испытаний с перечнем моделей",
    "Порядок контроля и идентификации партии",
    "Варианты упаковки, стоимость образцов и сроки",
  ] : [
    "Model drawing and sample markings",
    "Test reports and the models they cover",
    "Inspection records and batch identification",
    "Packaging options, sample costs and lead times",
  ]);
  const subject = ru ? "Сведения о производстве и образцы" : "Factory profile and samples";

  return (
    <section className={`section ${styles.company}`}>
      <div>
        <p className={styles.label}>{eyebrow ?? (ru ? "О компании TPKELE" : "About TPKELE")}</p>
        <h2>{title ?? (ru ? "От образца до серийной партии" : "From sample approval to a production order")}</h2>
        {description.map((text) => <p key={text}>{text}</p>)}
        <div className="button-row">
          <InquiryModal
            triggerLabel={ctaLabel ?? (ru ? "Запросить сведения о заводе" : "Request a factory profile")}
            triggerClassName="btn primary"
            intent="factory"
            product={ctaProduct}
            title={subject}
            initialSubject={subject}
            initialMessage={ru
              ? "Какие документы, фотографии сборки и записи о проверках доступны для выбранной модели? Уточните стоимость образцов, сроки и варианты упаковки."
              : "Which documents, recent assembly photos and inspection records can you share for this model? Please confirm sample pricing, lead times and packing options."}
          />
          <Link className={styles.link} href="/about#factory-review">{ru ? "Как проверить производство" : "Factory review checklist"}</Link>
        </div>
      </div>
      <div className={styles.checks}>
        <h3>{ru ? "Что уточнить до заказа" : "What to confirm before ordering"}</h3>
        <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
  );
}
