"use client";

import { useState } from "react";
import { InquiryModal } from "@/components/InquiryModal";
import { guideInquiries, guideMessage } from "@/data/guide-inquiries";
import { guideInquiriesRu } from "@/data/guides/inquiries.ru";
import styles from "./GuideInquiry.module.css";

export default function GuideInquiry({ section, product, ru = false }: { ru?: boolean; section: string; product: string }) {
  const [selected, setSelected] = useState<string[]>([]);
  const list = (ru ? guideInquiriesRu : guideInquiries)[section];
  if (!list) return null;

  return (
    <fieldset className={styles.list}>
      <legend>{ru ? "Что включить в предложение?" : "What should the quote include?"}</legend>
      {list.documents.map((line) => (
        <label key={line}>
          <input type="checkbox" checked={selected.includes(line)} onChange={(e) => {
            const checked = e.currentTarget.checked;
            setSelected((prev) => checked ? [...prev, line] : prev.filter((s) => s !== line));
          }} />
          {line}
        </label>
      ))}
      <div className={styles.review}>
        <InquiryModal triggerClassName="tpk-guide__button" product={product} intent="quote"
          title={list.subject} initialSubject={list.subject} initialMessage={guideMessage(list, selected, ru)}
          triggerLabel={ru ? "Проверить запрос" : "Review quote request"} />
        <span aria-live="polite">{ru ? (selected.length ? `Выбрано пунктов — ${selected.length}. ` : "") : selected.length ? `${selected.length} item${selected.length === 1 ? "" : "s"} selected. ` : ""}
          {ru ? "Перед отправкой сообщение можно изменить." : "You can edit your message before sending."}</span>
      </div>
    </fieldset>
  );
}
