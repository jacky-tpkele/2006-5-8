"use client";

import { FormEvent, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { products, site } from "@/data/site";
import { oemRequest } from "@/data/model-oem";
import { transferModels, transferName } from "@/data/transfer-models";
import { useLeadSubmission } from "./useLeadSubmission";
import { inquiryIntent } from "@/lib/inquiry-analytics";

type LeadFormProps = {
  initialProduct?: string;
  initialIntent?: string;
  initialSubject?: string;
  initialMessage?: string;
  modelOem?: boolean;
  surface?: "modal" | "contact";
};

export function LeadForm({ initialProduct, initialIntent, initialSubject, initialMessage, modelOem, surface = "contact" }: LeadFormProps) {
  const t = useTranslations("form");
  const labels = useTranslations();
  const ru = useLocale() === "ru";
  const choices = useMemo(() => products.map(item => {
    const transfer = transferModels.find(m => m.slug === item.slug);
    return { slug: item.slug, name: transfer ? transferName(transfer.code, ru) : item.name };
  }), [ru]);
  const { status, reference, send, invalidate, clearStatus } = useLeadSubmission({ surface, intent: initialIntent });
  const sending = status === "sending";
  const preset = typeof initialProduct === "string" ? initialProduct.trim() : "";
  const [product, setProduct] = useState(preset);
  const [customSubject, setCustomSubject] = useState<string | null>(null);
  const [editedOemMessage, setEditedOemMessage] = useState<string | null>(null);
  const intent = typeof initialIntent === "string" ? initialIntent : "";
  const intentLabel = (() => {
    switch (intent) {
      case "factory": return labels("about.requestFactoryProfile");
      case "catalog": return labels("common.requestCatalog");
      case "datasheet": return labels("common.getDatasheet");
      case "specs": return labels("manufacturerPage.sendSpecs");
      case "technical":
      case "technical-support":
      case "support": return labels("common.askTechnical");
      default: return "";
    }
  })();
  const subjectLabel = initialSubject ?? intentLabel;
  const defaultSubject = subjectLabel
    ? [subjectLabel, product].filter(Boolean).join(" — ")
    : product ? t("quotationFor", { product }) : t("productInquiry");
  const subject = customSubject ?? defaultSubject;
  const presetMessage = modelOem && product !== preset
    ? oemRequest(choices.find(item => item.name === product)?.slug ?? "", ru).initialMessage
    : initialMessage;
  const defaultMessage = presetMessage ?? (() => {
    if (intent === "factory") return t("messageFactory");
    if (intent === "catalog") return t("messageCatalog");
    if (intent === "datasheet") return ru ? "Пришлите, пожалуйста, техническую документацию на изделие." : "Please send the product datasheet.";
    if (intentLabel) return "";
    if (intent && intent !== "quote") return t("messageGeneric", { intent });
    return t("messageQuote");
  })();
  const messageHint = intent === "specs"
    ? (ru ? "Опишите требования к проекту." : "Describe your project requirements.")
    : (ru ? "Напишите свой технический вопрос." : "Enter your technical question.");

  const whatsappLink = useMemo(() => {
    const text = ru
      ? `Здравствуйте, TPKELE! Меня интересует ${product || "ваша продукция"}. Тема: ${subject || t("productInquiry")}`
      : `Hello TPKELE, I am interested in ${product || "your products"}. Subject: ${subject || "Product inquiry"}`;
    const message = reference ? `${text} (ID ${reference})` : text;
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
  }, [product, subject, reference, ru, t]);
  const fallbackMail = `mailto:${site.email}${reference ? "?subject=" + encodeURIComponent("TPKELE ID " + reference) : ""}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      invalidate();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const confirmed = await send({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      product,
      subject,
    });
    if (!confirmed) return;
    form.reset();
    setProduct(preset);
    setCustomSubject(null);
    setEditedOemMessage(null);
  }

  return (
    <form className="lead-form" data-inquiry-intent={inquiryIntent(intent)} onSubmit={handleSubmit} onInput={clearStatus} aria-busy={sending} noValidate>
      <div className="form-grid">
        <label>
          <span className="label-text">{t("name")} <span className="required">*</span></span>
          <input name="name" type="text" autoComplete="name" placeholder={t("namePlaceholder")} readOnly={sending} required />
        </label>
        <label>
          <span className="label-text">{t("email")} <span className="required">*</span></span>
          <input name="email" type="email" autoComplete="email" placeholder={t("emailPlaceholder")} readOnly={sending} required />
        </label>
      </div>
      <label>
        <span className="label-text">{t("product")}</span>
        <select name="product" value={product} disabled={sending} onChange={(event) => setProduct(event.target.value)}>
          <option value="">{t("productPlaceholder")}</option>
          {preset && preset !== t("oemOption") && !choices.some((item) => item.name === preset) && (
            <option value={preset}>{preset}</option>
          )}
          {choices.map((item) => (
            <option value={item.name} key={item.slug}>
              {item.name}
            </option>
          ))}
          <option>{t("oemOption")}</option>
        </select>
      </label>
      <label>
        <span className="label-text">{t("subject")} <span className="required">*</span></span>
        <input
          name="subject"
          type="text"
          value={subject}
          onChange={(event) => setCustomSubject(event.target.value)}
          placeholder={defaultSubject}
          readOnly={sending}
          required
        />
      </label>
      <label>
        <span className="label-text">{t("message")} <span className="required">*</span></span>
        <textarea
          name="message"
          rows={initialMessage ? Math.min(8, initialMessage.split("\n").length + 2) : 2}
          {...(modelOem ? {
            value: editedOemMessage ?? defaultMessage,
            onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => setEditedOemMessage(event.target.value),
          } : { defaultValue: defaultMessage })}
          placeholder={defaultMessage ? undefined : messageHint}
          readOnly={sending}
          required
        />
      </label>
      <div className="form-actions">
        <button className="btn primary" type="submit" disabled={sending}>
          {sending ? t("sending") : t("submit")}
        </button>
        <a className="btn ghost dark" href={whatsappLink} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </div>
      {status === "success" && <p className="form-status" role="status">{t("success")}</p>}
      {(status === "invalid" || status === "error") && (
        <p className="form-status" role="alert" style={{ color: "#a11b1b" }}>
          {status === "invalid" ? t("validationError") : (
            <>
              {t("error")} <a href={fallbackMail}>{site.email}</a>
              {reference && <small style={{ overflowWrap: "anywhere" }}> ID {reference}</small>}
            </>
          )}
        </p>
      )}
    </form>
  );
}
