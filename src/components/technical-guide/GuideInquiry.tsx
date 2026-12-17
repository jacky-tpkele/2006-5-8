"use client";

import { useState } from "react";
import { InquiryModal } from "@/components/InquiryModal";
import { guideInquiries, guideMessage } from "@/data/guide-inquiries";
import styles from "./GuideInquiry.module.css";

export default function GuideInquiry({ section, product }: { section: string; product: string }) {
  const [selected, setSelected] = useState<string[]>([]);
  const list = guideInquiries[section];
  if (!list) return null;

  return (
    <fieldset className={styles.list}>
      <legend>What should the quote include?</legend>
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
          title={list.subject} initialSubject={list.subject} initialMessage={guideMessage(list, selected)}
          triggerLabel="Review quote request" />
        <span aria-live="polite">{selected.length ? `${selected.length} item${selected.length === 1 ? "" : "s"} selected. ` : ""}
          You can edit your message before sending.</span>
      </div>
    </fieldset>
  );
}
