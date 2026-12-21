"use client";

import { useEffect, useState } from "react";
import { InquiryModal } from "@/components/InquiryModal";
import { findProduct } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { checklist, exportReview, quoteMessage, statusNames, variants, type Model, type Review, type Status } from "./checklist";
import styles from "./checklist.module.css";

export function SampleReview({ ru }: { ru: boolean }) {
  const [model, setModel] = useState<Model>(variants[0].slug);
  const [records, setRecords] = useState<Partial<Record<Model, Review>>>({});
  useEffect(() => {
    const selectFromLink = () => {
      const target = variants.find(v => "#" + v.slug === window.location.hash);
      if (target) setModel(target.slug);
    };
    selectFromLink();
    window.addEventListener("hashchange", selectFromLink);
    return () => window.removeEventListener("hashchange", selectFromLink);
  }, []);
  const review = records[model] ?? {};
  const items = checklist(model, ru);
  const states = statusNames(ru);
  const checked = items.filter(item => review[item.id] && review[item.id] !== "pending").length;
  const ask = items.filter(item => review[item.id] === "clarify").length;
  const subject = ru ? "Запрос цены и условий OEM" : "OEM sample and bulk pricing";
  const current = variants.find(v => v.slug === model)!;
  const name = ru ? current.ru : current.en;
  const file = "tpkele-" + model + (ru ? "-ru.csv" : "-en.csv");

  function download() {
    const fileUrl = URL.createObjectURL(new Blob([exportReview(model, review, ru)], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = fileUrl;
    anchor.download = file;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 15000);
  }

  return (
    <section aria-label={ru ? "Сверка поставки" : "Shipment review"}>
      <div className={styles.panel}>
        <div>
          <label htmlFor="sample-model">{ru ? "Исполнение" : "Sample version"}</label>
          <select id="sample-model" value={model} onChange={e => setModel(e.target.value as Model)}>
            {variants.map(v => <option key={v.slug} value={v.slug}>{ru ? v.ru : v.en}</option>)}
          </select>
        </div>
        <Link href={"/products/" + model}>{ru ? "Карточка модели" : "View model"} →</Link>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={download}>{ru ? "Скачать CSV" : "Download CSV"}</button>
          <button type="button" className={styles.secondary} onClick={() => window.print()}>{ru ? "Печать" : "Print"}</button>
        </div>
      </div>
      <p className={styles.help}>{ru
        ? "Отметки для каждой модели хранятся до перезагрузки страницы. Скачайте CSV для записи номеров документов и результатов проверки."
        : "Each model keeps its own selections until you reload or leave. Download the CSV to add evidence references and shipment notes."}</p>
      <h2 className={styles.printModel}>{name} · {ru ? "Партия" : "Batch"} __________________ · {ru ? "Дата" : "Date"} ______________</h2>
      <div className={styles.totals} aria-live="polite">
        <strong>{ru ? "Рассмотрено" : "Reviewed"} {checked} / {items.length}</strong>
        <progress max={items.length} value={checked} aria-label={ru ? "Ход проверки" : "Items reviewed"} />
        <span>{ru ? "Уточнить" : "Ask supplier"} · {ask}</span>
      </div>
      <ol className={styles.rows}>
        {items.map(({ id, name: label, detail }) => {
          const status = review[id] ?? "pending";
          return (
            <li key={id} data-status={status}>
              <label htmlFor={"review-" + id}>{label}</label>
              <p id={"detail-" + id}>{detail}</p>
              <select id={"review-" + id} aria-describedby={"detail-" + id} value={status}
                onChange={e => {
                  const value = e.target.value as Status;
                  setRecords(previous => ({ ...previous, [model]: { ...previous[model], [id]: value } }));
                }}>
                {Object.entries(states).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
              <span className={styles.printStatus}>{status === "pending" ? "______________" : states[status]}</span>
            </li>
          );
        })}
      </ol>
      <div className={styles.request}>
        <div>
          <h2>{ru ? "Цены на образец и партию" : "Sample and bulk pricing"}</h2>
          <p>{ru
            ? "Пункты со статусом «Уточнить» попадут в черновик запроса. Проверьте текст перед отправкой."
            : "Items marked “Ask supplier” will appear in your quote request. You can edit the message before sending."}</p>
        </div>
        <InquiryModal key={model} triggerClassName={styles.primary} triggerLabel={ru ? "Подготовить запрос" : "Prepare quote request"}
          intent="quote" title={subject} initialSubject={subject} product={findProduct(model)?.name ?? "Smart Wi-Fi MCB"}
          initialMessage={quoteMessage(model, review, ru)} />
      </div>
    </section>
  );
}
