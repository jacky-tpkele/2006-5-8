"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { InquiryModal } from "@/components/InquiryModal";
import { buildRequest, quoteSheet, destinations, examples, preset, productLines, type Destination, type Item } from "./brief";
import styles from "./rfq.module.css";
import { additionalExamples } from "./additionalExamples";

type Details = { quantity: string; spec: string };

export default function Builder({ ru }: { ru: boolean }) {
  const lines = productLines(ru);
  const additional = additionalExamples(ru);
  const [item, setItem] = useState<Item>("mcb");
  const [country, setCountry] = useState<Destination>("other");
  const [places, setPlaces] = useState<Partial<Record<Destination, string>>>({});
  const [drafts, setDrafts] = useState<Partial<Record<Item, Details>>>({});
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    const start = preset(new URLSearchParams(window.location.search));
    setItem(start.item);
    setCountry(start.country);
  }, []);

  const line = lines.find(p => p.id === item)!;
  const destination = destinations.find(d => d.id === country)!;
  const details = drafts[item] ?? { quantity: "", spec: "" };
  const place = places[country] ?? "";
  const message = buildRequest({ ...details, place, item, country }, ru);
  const subject = (ru ? "Запрос КП" : "RFQ") + (country === "other" ? "" : " · " + destination[ru ? "ru" : "en"]);
  const update = (part: Partial<Details>) => {
    setDrafts(prev => ({ ...prev, [item]: { ...details, ...part } }));
    setFeedback("");
  };
  function choose(destination: Destination, product: Item) {
    setCountry(destination);
    setItem(product);
    setFeedback("");
    document.getElementById("rfq-place")?.focus({ preventScroll: true });
  }
  const fileName = "TPKELE-RFQ-" + item + "-" + country + (ru ? "-ru.csv" : "-en.csv");
  function download() {
    const file = new Blob([quoteSheet({ ...details, place, item, country }, ru)], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
  async function copyText() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback(ru ? "Текст скопирован" : "Text copied");
    } catch {
      setFeedback(ru ? "Выделите текст запроса и скопируйте вручную." : "Select the request text and copy it manually.");
    }
  }
  return (
    <>
      <section id="request" className={styles.builder} aria-label={ru ? "Составить запрос" : "Prepare your request"}>
        <div className={styles.editor}>
          <h2>{ru ? "Параметры закупки" : "Purchase details"}</h2>
          <label className={styles.field}>
            <span>{ru ? "Оборудование" : "Equipment"}</span>
            <select id="rfq-item" value={item} onChange={e => { setItem(e.target.value as Item); setFeedback(""); }}>
              {lines.map(p => <option key={p.id} value={p.id}>{"label" in p ? p.label : p.name}</option>)}
            </select>
          </label>
          <div className={styles.fields}>
            <label className={styles.field}>
              <span>{ru ? "Страна поставки" : "Destination"}</span>
              <select id="rfq-country" value={country} onChange={e => { setCountry(e.target.value as Destination); setFeedback(""); }}>
                {destinations.map(d => <option key={d.id} value={d.id}>{d[ru ? "ru" : "en"]}</option>)}
              </select>
            </label>
            <label className={styles.field}>
              <span>{country === "other" ? (ru ? "Страна и город" : "Country and city") : (ru ? "Город" : "City")}</span>
              <input id="rfq-place" maxLength={80} value={place} onChange={e => {
                setPlaces({ ...places, [country]: e.target.value }); setFeedback("");
              }} placeholder={destination.city[ru ? 0 : 1]} />
            </label>
          </div>
          <label className={styles.field}>
            <span>{ru ? "Общее количество, шт." : "Total quantity, units"}</span>
            <input id="rfq-qty" inputMode="numeric" maxLength={8} value={details.quantity}
              placeholder={ru ? "Укажите количество" : "Enter quantity"}
              onChange={e => { if (/^(?:[1-9]\d{0,7})?$/.test(e.target.value)) update({ quantity: e.target.value }); }} />
          </label>
          <label className={styles.field}>
            <span>{ru ? "Модели и требования" : "Models and specifications"}</span>
            <small id="rfq-hint">{line.hint}</small>
            <textarea id="rfq-spec" value={details.spec} rows={4} maxLength={1100} aria-describedby="rfq-hint"
              onChange={e => update({ spec: e.target.value })} placeholder={ru ? "По одной позиции на строку" : "One line per item"} />
          </label>
          <Link className={styles.textLink} href={line.href}>{ru ? "Сверить с каталогом" : "Check the catalogue"} →</Link>
        </div>
        <div className={styles.preview}>
          <div className={styles.caption}>
            <span>TPKELE</span>
            <span>{ru ? "Черновик" : "Draft"}</span>
          </div>
          <h2>{subject}</h2>
          <p id="rfq-preview" className={styles.letter}>{message}</p>
          <div className={styles.actions}>
            <button type="button" onClick={download}>{ru ? "Скачать CSV" : "Download CSV"}</button>
            <button type="button" onClick={copyText}>{ru ? "Скопировать" : "Copy text"}</button>
          </div>
          <span className={styles.status} role="status">{feedback}</span>
          <InquiryModal triggerClassName={styles.quote} triggerLabel={ru ? "Проверить запрос и указать контакты" : "Review request and add contact details"}
            product={line.product} intent="quote" title={ru ? "Запрос коммерческого предложения" : "Request for quotation"}
            initialSubject={subject} initialMessage={message} />
          <p className={styles.help}>{ru
            ? "Для отправки подтвердите запрос в форме. Для вложений скачайте таблицу и добавьте её вместе с чертежом на странице поддержки."
            : "Confirm the request in the form to send it. For attachments, download the spreadsheet and include it with your drawing on the support page."}</p>
          <Link className={styles.textLink} href="/resources/buyer-support#upload">{ru ? "Перейти к загрузке файлов" : "Go to file upload"} →</Link>
        </div>
      </section>
      <section className={styles.examples} id="examples" aria-labelledby="sample-title">
        <h2 id="sample-title">{ru ? "Образцы запросов по странам" : "Sample requests by destination"}</h2>
        <p className={styles.intro}>{ru
          ? "Ссылки выбирают только страну и товар. Город и количество из примера не переносятся. До заказа согласуйте возможность поставки, условия и документы."
          : "Links select only the destination and item. Sample cities and quantities stay out of your draft. Confirm availability, terms and documentation before ordering."}</p>
        <div className={styles.cards}>
          {examples(ru).map(example => {
            const extra = additional[example.country];
            return (
              <article id={"example-" + example.country} key={example.country}>
                <h3>{example.title}</h3>
                <p>{example.note}</p>
                <blockquote>{example.spec}</blockquote>
                <a className={styles.textLink} href="#request" onClick={() => choose(example.country, example.item)}>
                  {ru ? "Выбрать страну и товар" : "Select market and item"} ↑
                </a>
                <details>
                  <summary>{extra.title}</summary>
                  <blockquote>{extra.spec}</blockquote>
                  <a className={styles.textLink} href="#request" onClick={() => choose(example.country, extra.item)}>
                    {extra.action} ↑
                  </a>
                </details>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
