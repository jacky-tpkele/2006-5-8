"use client";

import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { LeadForm } from "@/components/LeadForm";
import { ConfiguratorNudge } from "@/components/box-configurator/ConfiguratorNudge";
import { trackInquiry } from "@/lib/inquiry-analytics";

type InquiryModalProps = {
  triggerLabel: string;
  triggerClassName?: string;
  triggerAriaLabel?: string;
  triggerContent?: ReactNode;
  product?: string;
  intent?: string;
  title?: string;
  initialSubject?: string;
  initialMessage?: string;
  modelOem?: boolean;
};

export function InquiryModal({
  triggerLabel,
  triggerClassName,
  triggerAriaLabel,
  triggerContent,
  product,
  intent,
  title,
  initialSubject,
  initialMessage,
  modelOem,
}: InquiryModalProps) {
  const t = useTranslations("form");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        aria-label={triggerAriaLabel ?? triggerLabel}
        onClick={() => {
          setOpen(true);
          if (!open) trackInquiry("inquiry_open", { surface: "modal", intent }, product);
        }}
      >
        {triggerContent ?? triggerLabel}
      </button>
      {open && mounted
        ? createPortal(
            <div
              className="inquiry-modal-backdrop"
              role="presentation"
              onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}
            >
              <div className="inquiry-modal" role="dialog" aria-modal="true" aria-label={title || t("modalTitle")}>
                <div className="inquiry-modal-header">
                  <h2>{title || t("modalTitle")}</h2>
                  <button
                    type="button"
                    className="inquiry-modal-close"
                    aria-label={t("close")}
                    onClick={() => setOpen(false)}
                  >
                    ×
                  </button>
                </div>
                <div className="inquiry-modal-body">
                  <LeadForm
                    initialProduct={product}
                    initialIntent={intent}
                    initialSubject={initialSubject}
                    initialMessage={initialMessage}
                    modelOem={modelOem}
                    surface="modal"
                  />
                  <ConfiguratorNudge locale={locale} onNavigate={() => setOpen(false)} className="configurator-nudge configurator-nudge--modal" />
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
