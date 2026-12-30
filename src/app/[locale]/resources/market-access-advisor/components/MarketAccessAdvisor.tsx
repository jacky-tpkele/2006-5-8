"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { InquiryModal } from "@/components/InquiryModal";
import { advisorMarkup } from "./template";
import messages from "./messages.ru.json";
import { advisorStyles } from "./styles";
import { initMarketAccessAdvisor, type AdvisorDraft } from "./initAdvisor";

const markup = { __html: advisorMarkup };

// Translate the static shell before rendering. Keep original option values for saved links.
const labels: Record<string, string> = messages;
const ruMarkup = {
  __html: advisorMarkup
    .replace(/<option>([^<]+)</g, '<option value="$1">$1<')
    .replace(/>(\s*)([^<>]*?\S)(\s*)</g, (_, before, text, after) =>
      ">" + before + (labels[text] ?? text) + after + "<")
    .replace(/placeholder="([^"]+)"/g, (_, text) => 'placeholder="' + (labels[text] ?? text) + '"'),
};

export default function MarketAccessAdvisor({ ru = false }: { ru?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  const [draft, setDraft] = useState<AdvisorDraft>();
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    setSlot(rootRef.current.querySelector<HTMLElement>("#advisorInquiry"));
    const cleanup = initMarketAccessAdvisor(rootRef.current, setDraft);
    return () => {
      if (typeof cleanup === "function") cleanup();
    };
  }, [ru]);

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `${advisorStyles}
.market-access-advisor { scroll-margin-top: 104px; }
.market-access-advisor .hero {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  color: #111;
  background: #fff;
}
.market-access-advisor .hero h1 {
  display: block !important;
  width: 100%;
  max-width: none !important;
  white-space: nowrap !important;
}
.market-access-advisor .hero p:not(.eyebrow) {
  display: block !important;
  width: 100%;
  max-width: 1100px;
  margin: 0;
  color: #111 !important;
}
.market-access-advisor:lang(ru) { overflow-wrap: anywhere; }
.market-access-advisor:lang(ru) .hero h1,
.market-access-advisor:lang(ru) .badge,
.market-access-advisor:lang(ru) .product-button-main strong,
.market-access-advisor:lang(ru) .country-button .left span {
  white-space: normal !important;
}
.market-access-advisor:lang(ru) .parameter-field { min-width: 0; }
.market-access-advisor:lang(ru) .parameter-field select { width: 100%; }
.market-access-advisor:lang(ru) .parameter-grid { grid-template-columns: minmax(0,1fr); }
@media (max-width: 1100px) {
  .market-access-advisor .hero h1 {
    white-space: normal !important;
  }
}`,
        }}
      />
      <div
        key={ru ? "ru" : "en"}
        lang={ru ? "ru" : "en"}
        id="advisor"
        ref={rootRef}
        className="market-access-advisor"
        data-tpkele-market-access-advisor="checklist"
        dangerouslySetInnerHTML={ru ? ruMarkup : markup}
      />
      {slot && draft && createPortal(
        <InquiryModal
          triggerClassName="action secondary"
          triggerLabel={ru ? "Спросить инженера TPKELE" : "Ask a TPKELE Engineer"}
          intent="technical"
          title={ru ? "Запрос проверки модели и требований рынка" : "Request a market and model check"}
          product={draft.product}
          initialSubject={ru ? "Запрос документов для выхода на рынок" : "Market access document request"}
          initialMessage={draft.message}
        />, slot,
      )}
    </>
  );
}
