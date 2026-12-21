import { Link } from "@/i18n/navigation";
import styles from "./QuoteComparison.module.css";

export function QuoteComparison({ ru }: { ru: boolean }) {
  const example = ru ? [
    ["Требование", "Щит в сборе с внутренней разводкой"],
    ["Поставщик A", "Только корпус"],
    ["Поставщик B", "Щит в сборе с внутренней разводкой"],
  ] : [
    ["Requested", "Assembled and wired box"],
    ["Supplier A", "Empty enclosure only"],
    ["Supplier B", "Assembled and wired box"],
  ];
  const file = "/resources/tpkele-solar-quote-comparison-";
  return (
    <section id="quote-comparison" aria-labelledby="quote-comparison-heading" className={`section ${styles.target}`}>
      <div className={styles.sheet}>
        <div>
          <p className="eyebrow">{ru ? "Таблица для закупок" : "Buyer worksheet"}</p>
          <h2 id="quote-comparison-heading">
            {ru ? "Сравните два предложения на оборудование для СЭС" : "Compare two solar protection quotes"}
          </h2>
          <p className={styles.body}>
            {ru
              ? "Внесите требования к автоматам DC MCB и DC MCCB, УЗИП DC SPD и щитам объединения строк. Для каждой позиции сравните коды заказа, комплектацию и сроки. Сверьте валюту и место поставки."
              : "Enter your requirements for DC MCBs, DC MCCBs, DC SPDs and PV combiner boxes. Compare order codes, inclusions and lead times side by side. Check the currency and delivery point before comparing prices."}
          </p>
          <div className={styles.downloads}>
            <a className={`btn primary ${styles.download}`} download href={file + (ru ? "ru.csv" : "en.csv")}>
              {ru ? "Скачать таблицу (CSV)" : "Download sheet (CSV)"}
            </a>
            <a className={styles.link} download href={file + (ru ? "en.csv" : "ru.csv")} hrefLang={ru ? "en" : "ru"} lang={ru ? "en" : "ru"}>
              {ru ? "English CSV" : "CSV на русском"}
            </a>
          </div>
        </div>
        <div className={styles.example}>
          <h3>{ru ? "Пример для щита объединения строк" : "PV combiner box example"}</h3>
          <dl>
            {example.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className={styles.body}>
            {ru
              ? "Попросите поставщика A включить аппараты, сборку и разводку в расчёт."
              : "Ask Supplier A to include the components, assembly and wiring before comparing unit prices."}
          </p>
          <div className={styles.next}>
            <Link className={styles.link} href="/guides/pv-combiner-box-guide#combiner-box-rfq">
              {ru ? "Запрос на щит (EN)" : "Combiner box checklist"} →
            </Link>
            <a className={styles.link} href="#solar-inquiry">
              {ru ? "Запросить расчёт" : "Request a quote"} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
