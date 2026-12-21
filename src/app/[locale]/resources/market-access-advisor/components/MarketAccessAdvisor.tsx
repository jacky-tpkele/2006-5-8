"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { InquiryModal } from "@/components/InquiryModal";
import { advisorMarkup } from "./template";
import { advisorStyles } from "./styles";
import { initMarketAccessAdvisor, type AdvisorDraft } from "./initAdvisor";

const markup = { __html: advisorMarkup };

export default function MarketAccessAdvisor() {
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
  }, []);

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
@media (max-width: 1100px) {
  .market-access-advisor .hero h1 {
    white-space: normal !important;
  }
}`,
        }}
      />
      <div
        id="advisor"
        ref={rootRef}
        className="market-access-advisor"
        data-tpkele-market-access-advisor="checklist"
        dangerouslySetInnerHTML={markup}
      />
      {slot && draft && createPortal(
        <InquiryModal
          triggerClassName="action secondary"
          triggerLabel="Ask a TPKELE Engineer"
          intent="technical"
          title="Request a market and model check"
          product={draft.product}
          initialSubject="Market access document request"
          initialMessage={draft.message}
        />, slot,
      )}
    </>
  );
}
