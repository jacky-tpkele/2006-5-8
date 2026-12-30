"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { projectDraft } from "@/components/projects/project-inquiry";
import { trackInquiry } from "@/lib/inquiry-analytics";
import { site } from "@/data/site";
import { buyerFaq } from "../buyer-faq";
import { emptyRequirements, type RequirementState, selectionCount } from "@/lib/trade-support";

type SingleKey = "tradeTerm" | "paymentPreference" | "shippingMethod";
type MultiKey = "customization" | "documents";

const NAV_ITEMS = [
  ["overview", "How This Buyer Guide Works", "Как оформить запрос"],
  ["customization", "Customization & Packaging", "Упаковка и маркировка"],
  ["documents", "Export Documents", "Документы"],
  ["trade", "Trade Terms", "Условия поставки"],
  ["payment", "Payment Preferences", "Оплата"],
  ["shipping", "Shipping Methods", "Доставка"],
  ["leadtime", "Production & Lead Time", "Сроки"],
  ["upload", "Upload Files", "Прикрепить файлы"],
  ["request", "Review & Send Request", "Проверить и отправить"],
  ["faq", "Buyer FAQ", "Частые вопросы"],
] as const;

// Use the same API values in both languages, including the option values in conditional fields.
const summaryRu: Record<string, string> = {
  "Custom paper box packaging": "Фирменная картонная коробка",
  "Custom plastic packaging": "Пластиковая упаковка",
  "Logo, label and product marking customization": "Логотип, этикетка и маркировка",
  "Packing size, carton and pallet information": "Размеры упаковки, коробов и палет",
  "Customized datasheet, manual or catalog": "Паспорт, инструкция или каталог под своей маркой",
  "Sample approval before mass production": "Согласование образца до начала производства",
  "PI - Proforma Invoice": "Счёт-проформа (PI)",
  "CI - Commercial Invoice": "Коммерческий инвойс (CI)",
  "Packing List": "Упаковочный лист",
  "B/L, AWB or transport document": "Транспортный документ (B/L, AWB)",
  "Datasheet, test report or certification file": "Паспорт, протокол испытаний или сертификат",
  "Certificate of Origin": "Сертификат происхождения",
  "Not Sure - Please recommend": "Нужна рекомендация",
  "DDP - Subject to feasibility": "DDP при наличии возможности",
  "T/T Bank Transfer": "Банковский перевод (T/T)",
  "L/C - Subject to order review": "Аккредитив (L/C) по согласованию",
  "Other payment arrangement - Please discuss": "Обсудить другой способ оплаты",
  "Express Courier": "Курьерская доставка",
  "Air Freight": "Авиаперевозка",
  "Sea Freight LCL": "Морская перевозка сборного груза (LCL)",
  "Sea Freight FCL": "Морская перевозка целым контейнером (FCL)",
};

const Icon = ({ name }: { name: string }) => {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    "aria-hidden": true,
  } as const;
  const icons: Record<string, ReactNode> = {
    box: <svg {...common}><path d="M4 7l8-4 8 4-8 4-8-4z" /><path d="M4 7v10l8 4 8-4V7" /><path d="M12 11v10" /></svg>,
    plastic: <svg {...common}><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 7h8M8 11h8M8 15h5" /></svg>,
    tag: <svg {...common}><path d="M4 6h10l6 6-8 8-8-8V6z" /><circle cx="8" cy="10" r="1.2" /></svg>,
    carton: <svg {...common}><path d="M3 7h18M5 7v10h14V7M8 17v3M16 17v3M3 20h18" /></svg>,
    file: <svg {...common}><path d="M6 3h9l3 3v15H6z" /><path d="M15 3v4h4M9 11h6M9 15h6" /></svg>,
    check: <svg {...common}><path d="M5 4h14v16H5z" /><path d="M8 9l2 2 5-5M8 15h8" /></svg>,
    invoice: <svg {...common}><path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4" /></svg>,
    origin: <svg {...common}><circle cx="12" cy="9" r="5" /><path d="M9 14l-2 7 5-3 5 3-2-7" /></svg>,
    shipdoc: <svg {...common}><path d="M3 15h13V7H3zM16 10h3l2 3v2h-5zM7 18a2 2 0 1 0 0 .1M18 18a2 2 0 1 0 0 .1" /></svg>,
    question: <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M9.8 9a2.4 2.4 0 0 1 4.6 1c0 1.8-2.4 2-2.4 4M12 18h.01" /></svg>,
    bank: <svg {...common}><path d="M3 9h18M5 9v8M9 9v8M15 9v8M19 9v8M3 19h18M12 3l9 4H3z" /></svg>,
    truck: <svg {...common}><path d="M3 15h13V7H3zM16 10h3l2 3v2h-5zM7 18a2 2 0 1 0 0 .1M18 18a2 2 0 1 0 0 .1" /></svg>,
    plane: <svg {...common}><path d="M2 16l20-7-7 11-3-6-10 2zM12 14l3-9" /></svg>,
    ship: <svg {...common}><path d="M3 14h18l-3 5H6zM7 14V8h8v6M10 8V5h4v3" /></svg>,
    upload: <svg {...common}><path d="M12 16V4M7 9l5-5 5 5M5 20h14" /></svg>,
  };
  return <>{icons[name] || icons.file}</>;
};

function SelectCard({
  title,
  description,
  icon,
  selected,
  onSelect,
  children,
  tags,
}: {
  title: string;
  description: string;
  icon: string;
  selected: boolean;
  onSelect: () => void;
  children?: ReactNode;
  tags?: string[];
}) {
  const ru = useLocale() === "ru";
  return (
    <div className={`bts-select-card ${selected ? "selected" : ""}`}>
      <div className="bts-card-head">
        <span className="bts-icon-box">
          <Icon name={icon} />
        </span>
        <div className="bts-card-title">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <button className="bts-select-btn" type="button" onClick={onSelect} aria-pressed={selected} aria-label={ru ? (selected ? "Выбрано" : "Выбрать") + " — " + title : undefined}>
          {ru ? (selected ? "Выбрано" : "Выбрать") : (selected ? "Selected" : "Select")}
        </button>
      </div>
      {tags?.length ? (
        <div className="bts-tags">
          {tags.map((t) => (
            <span className="bts-tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export default function BuyerTradeSupport({ uploadLabels }: { uploadLabels?: Record<string, string> }) {
  const locale = useLocale();
  const ru = locale === "ru";
  const [draft, setDraft] = useState({ product: "", notes: "", productEdited: false });
  const [requirements, setRequirements] = useState<RequirementState>(emptyRequirements);
  const [active, setActive] = useState("overview");
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [tradeHelperOpen, setTradeHelperOpen] = useState(false);
  const [hasForwarder, setHasForwarder] = useState("");
  const [helperShipment, setHelperShipment] = useState("");
  const [supplierFreight, setSupplierFreight] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [destination, setDestination] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [reference, setReference] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  const summary = (value: string) => ru ? summaryRu[value] ?? value : value;
  const count = useMemo(() => selectionCount(requirements), [requirements]);

  useEffect(() => {
    const preset = projectDraft(window.location.search, locale);
    if (preset) {
      setDraft((current) => ({
        ...current,
        product: current.productEdited ? current.product : preset.product,
        notes: current.notes || preset.notes,
      }));
      return;
    }
    if (!uploadLabels || new URLSearchParams(window.location.search).has("from")) return;
    function prefillProduct() {
      const id = window.location.hash.match(/^#upload-([a-z0-9-]+)$/)?.[1];
      if (!id || !uploadLabels || !Object.prototype.hasOwnProperty.call(uploadLabels, id)) return;
      const product = uploadLabels[id];
      setDraft(current => current.productEdited || current.product === product ? current : { ...current, product });
    }
    prefillProduct();
    window.addEventListener("hashchange", prefillProduct);
    return () => window.removeEventListener("hashchange", prefillProduct);
  }, [locale, uploadLabels]);

  useEffect(() => {
    const sections = NAV_ITEMS.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function toggleMulti(key: MultiKey, value: string) {
    setRequirements((prev) => {
      const arr = prev[key];
      return { ...prev, [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value] };
    });
  }

  function chooseSingle(key: SingleKey, value: string) {
    setRequirements((prev) => ({ ...prev, [key]: prev[key] === value ? "" : value }));
  }

  function recommendTerm() {
    let suggestion = "Not Sure";
    let reason =
      ru ? "Сначала уточните пункт назначения, способ перевозки и кто будет работать с экспедитором."
        : "We recommend confirming the destination, freight mode and forwarder arrangement before choosing a term.";
    if (hasForwarder === "yes" && helperShipment === "sea") {
      suggestion = "FCA";
      reason =
        ru ? "У вас есть экспедитор, и вы планируете морскую перевозку. Рассмотрите FCA, особенно для контейнерной перевозки или маршрута с несколькими видами транспорта."
        : "You already have a forwarder and plan sea shipment. FCA is a practical starting point, especially for containerized or multimodal handover.";
    } else if (hasForwarder === "yes") {
      suggestion = "FCA";
      reason = ru ? "Вы работаете со своим экспедитором. Для начала можно рассмотреть FCA."
        : "You already control the main forwarder relationship, so FCA is a practical starting point.";
    } else if (supplierFreight === "yes" && helperShipment === "sea") {
      suggestion = "CIF";
      reason =
        ru ? "Вы хотите, чтобы TPKELE организовала морскую перевозку до порта назначения. Для расчёта цены можно рассмотреть CIF."
        : "You want TPKELE to arrange main sea freight. CIF is a useful quotation starting point when destination-port delivery is the goal.";
    } else if (supplierFreight === "yes") {
      suggestion = "DAP";
      reason =
        ru ? "Вы предпочитаете доставку силами поставщика. В зависимости от маршрута и места назначения можно рассмотреть DAP."
        : "You prefer supplier-arranged destination delivery. DAP is a useful starting point, subject to destination and route.";
    }
    const term = suggestion === "Not Sure" ? "Not Sure - Please recommend" : suggestion;
    setRecommendation(ru
      ? `${summary(term)} — ${reason} Окончательные условия поставки по Инкотермс согласуем в коммерческом предложении.`
      : `${suggestion} — ${reason} Final Incoterm® basis is confirmed in the quotation.`);
    setRequirements((prev) => ({
      ...prev,
      tradeTerm: term,
    }));
  }

  function handleFileChange(list: FileList | null) {
    if (!list?.length) return;
    const incoming = Array.from(list);
    const allowedExt = /\.(pdf|xlsx|xls|csv|png|jpe?g|webp)$/i;
    const next = [...files, ...incoming];
    if (next.length > 3) {
      setFileError(ru ? "Можно прикрепить до 3 файлов. Выберите меньше файлов." : "Choose fewer files. You can attach up to 3 in total.");
      return;
    }
    for (const file of incoming) {
      if (!allowedExt.test(file.name)) {
        setFileError(ru ? "Допустимые форматы — PDF, XLSX, XLS, CSV, PNG, JPG/JPEG и WebP." : "Use PDF, XLSX, XLS, CSV, PNG, JPG/JPEG or WebP.");
        return;
      }
      if (!file.size) {
        setFileError(ru ? `Файл ${file.name} пуст. Выберите другой файл.` : `${file.name} is empty. Choose another file.`);
        return;
      }
      if (file.size > 1024 * 1024) {
        setFileError(ru ? `Размер файла ${file.name} превышает 1 МБ. Сожмите его и повторите попытку.` : `${file.name} is larger than 1 MB. Please compress it before upload.`);
        return;
      }
    }
    if (next.reduce((sum, f) => sum + f.size, 0) > 3 * 1024 * 1024) {
      setFileError(ru ? "Общий размер файлов не должен превышать 3 МБ." : "The total file size cannot exceed 3 MB.");
      return;
    }
    setFiles(next);
    setFileError("");
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setFileError("");
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitState("sending");
    setSubmitMessage("");
    const form = new FormData(e.currentTarget);
    form.set("requirements", JSON.stringify(requirements));
    form.set("destination", destination);
    files.forEach((f) => form.append("files", f));
    const finish = trackInquiry("inquiry_submit", { surface: "trade_support", intent: "quote" });
    let confirmed = false;
    try {
      const res = await fetch("/api/trade-support", { method: "POST", body: form, redirect: "error" });
      const data = await res.json();
      if (!res.ok || data?.ok !== true) throw new Error(data?.error || (ru ? "Отправка не подтверждена." : "Submission could not be confirmed."));
      confirmed = true;
      setReference(data.reference || "");
      setSubmitState("success");
    } catch (err) {
      setSubmitState("error");
      setSubmitMessage(ru
        ? "Отправка не подтверждена. Проверьте обязательные поля и вложения или отправьте запрос на " + site.email + "."
        : err instanceof Error ? err.message : "Submission failed.");
    } finally {
      finish?.(confirmed);
    }
  }

  const customPaperSelected = requirements.customization.includes("Custom paper box packaging");
  const plasticSelected = requirements.customization.includes("Custom plastic packaging");
  const markingSelected = requirements.customization.includes("Logo, label and product marking customization");
  const originSelected = requirements.documents.includes("Certificate of Origin");

  return (
    <div className="bts-page">
      <div className="bts-breadcrumb">
        <div className="bts-container">
          <Link href="/">{ru ? "Главная" : "Home"}</Link> / <Link href="/resources">{ru ? "Ресурсы" : "Resources"}</Link> / <b>{ru ? "Помощь покупателям" : "Buyer Trade Support"}</b>
        </div>
      </div>

      <section className="bts-hero">
        <div className="bts-container">
          <div className="bts-eyebrow">{ru ? "Для закупщиков и дистрибьюторов" : "Buyer Resource Center"}</div>
          <h1>{ru ? "Запрос цены и условий поставки" : "Plan Your Order Before You Send the Inquiry"}</h1>
          <p className="bts-hero-copy">
            {ru ? "Приложите схему или перечень изделий и укажите количество и страну поставки. Файлы и дополнительные параметры заказа необязательны." : "Choose packaging, export documents and shipping preferences for your order. If you already have a drawing or parts list, you can attach it and go straight to the inquiry form."}
          </p>
          <div className="bts-hero-actions">
            <a className="bts-btn bts-btn-primary" href="#customization">
              {ru ? "Параметры заказа" : "Choose Order Options"}
            </a>
            <a className="bts-btn bts-btn-secondary" href="#upload">
              {ru ? "Прикрепить схему или список" : "Attach a Diagram or Parts List"}
            </a>
            <Link className="bts-btn bts-btn-secondary" href="/tools/electrical-rfq">
              {ru ? "Бланк запроса КП" : "RFQ worksheet"}
            </Link>
            <a className="bts-btn bts-btn-secondary" href="#request">
              {ru ? "Проверить запрос" : "Review My Request"}
            </a>
          </div>
          <div className="bts-hero-trust">
            <div className="bts-trust-item">
              <strong>OEM / ODM</strong>
              <span>{ru ? "Логотип, этикетки и упаковка под вашей маркой." : "Logo, label, paper box, plastic packaging and private-label support."}</span>
            </div>
            <div className="bts-trust-item">
              <strong>{ru ? "Документы" : "Export Support"}</strong>
              <span>{ru ? "Уточните, какие документы нужны для вашего заказа." : "Commercial, origin, transport and technical documents as applicable."}</span>
            </div>
            <div className="bts-trust-item">
              <strong>{ru ? "Вложения" : "Buyer Uploads"}</strong>
              <span>{ru ? "Спецификация, чертёж, логотип или образец упаковки." : "BOM, Excel, PDF, logo and packaging-reference files."}</span>
            </div>
            <div className="bts-trust-item">
              <strong>{ru ? "Один запрос" : "Structured Inquiry"}</strong>
              <span>{ru ? "Выбранные параметры отобразятся в форме запроса." : "Your selections are carried into one shorter final request."}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="bts-mobile-nav">
        <div className="bts-container">
          <select
            aria-label={ru ? "Разделы страницы" : "Page navigation"}
            value={`#${active}`}
            onChange={(e) => {
              location.hash = e.target.value;
            }}
          >
            {NAV_ITEMS.map(([id, label, labelRu], i) => (
              <option key={id} value={`#${id}`}>
                {String(i + 1).padStart(2, "0")} {ru ? labelRu : label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bts-container bts-layout">
        <main className="bts-main">
          <section id="overview">
            <div className="bts-kicker">{ru ? "01 / Инструкция" : "01 / Buyer Guide"}</div>
            <h2>{ru ? "Как оформить запрос" : "Understand \u2192 Configure \u2192 Upload \u2192 Send"}</h2>
            <p className="bts-lead">
              {ru ? "Отметьте нужные параметры в разделах 02–07. Если вы ещё не определились, пропустите эти разделы и задайте вопросы в комментарии к запросу в разделе 09." : "Select the options you know. You can skip the remaining sections and add questions in the notes before sending the request."}
            </p>
            <div className="bts-guide-flow">
              <div className="bts-guide-card">
                <div className="bts-guide-num">{ru ? "ШАГ 01" : "STEP 01"}</div>
                <h3>{ru ? "Подготовьте данные" : "Understand"}</h3>
                <p>{ru ? "Уточните модели, количество и место поставки." : "Read short explanations for packaging, documents, Incoterms and shipping."}</p>
              </div>
              <div className="bts-guide-card">
                <div className="bts-guide-num">{ru ? "ШАГ 02" : "STEP 02"}</div>
                <h3>{ru ? "Выберите параметры" : "Configure"}</h3>
                <p>{ru ? "При необходимости укажите требования к упаковке и документам." : "Choose requirements and reveal only the extra details relevant to that choice."}</p>
              </div>
              <div className="bts-guide-card">
                <div className="bts-guide-num">{ru ? "ШАГ 03" : "STEP 03"}</div>
                <h3>{ru ? "Приложите файлы" : "Upload"}</h3>
                <p>{ru ? "В разделе 08 можно приложить до трёх файлов." : "Add a BOM, Excel/PDF list, logo or packaging reference when useful."}</p>
              </div>
              <div className="bts-guide-card">
                <div className="bts-guide-num">{ru ? "ШАГ 04" : "STEP 04"}</div>
                <h3>{ru ? "Отправьте запрос" : "Send"}</h3>
                <p>{ru ? "В разделе 09 проверьте данные для связи и отправьте запрос в TPKELE." : "Review one structured brief and submit it directly to TPKELE sales."}</p>
              </div>
            </div>
          </section>

          <section id="customization">
            <div className="bts-kicker">{ru ? "02 / OEM и упаковка" : "02 / OEM & Packaging"}</div>
            <h2>{ru ? "Упаковка и маркировка под заказ" : "Customization & Packaging"}</h2>
            <p className="bts-lead">
              {ru ? "Выберите упаковку и маркировку. Ниже можно прикрепить макет или фотографию образца." : "Choose the packaging and marking you need. You can attach your artwork or a reference photo below."}
            </p>
            <div className="bts-grid-2">
              <SelectCard
                title={ru ? "Картонная коробка на заказ" : "Custom Paper Box"}
                description={ru ? "Для розничной продажи и индивидуальной упаковки под вашей маркой." : "For branded retail presentation or private-label unit packaging."}
                icon="box"
                selected={customPaperSelected}
                onSelect={() => toggleMulti("customization", "Custom paper box packaging")}
                tags={ru ? ["Логотип", "Модель", "Штрихкод / QR-код", "Цветная печать"] : ["Logo", "Model info", "Barcode / QR", "Color printing"]}
              >
                <details>
                  <summary>{ru ? "Что можно изменить" : "See what can be customized"}</summary>
                  <ul className="bts-detail-list">
                    <li>{ru ? "Логотип и фирменные цвета" : "Buyer logo and brand colors"}</li>
                    <li>{ru ? "Модель, напряжение, ток и описание изделия" : "Model, voltage/current and product wording"}</li>
                    <li>{ru ? "Размещение штрихкода или QR-кода и язык надписей" : "Barcode / QR area and market language"}</li>
                    <li>{ru ? "Размеры коробки после согласования изделия и вкладышей" : "Final box dimensions after product and inserts are confirmed"}</li>
                  </ul>
                </details>
                {customPaperSelected && (
                  <div className="bts-conditional">
                    <div className="bts-conditional-title">{ru ? "Параметры коробки" : "Paper box configuration"}</div>
                    <div className="bts-mini-grid">
                      <label>
                        {ru ? "Вид печати" : "Printing"}
                        <select
                          value={requirements.paperBox.printType}
                          onChange={(e) =>
                            setRequirements((p) => ({ ...p, paperBox: { ...p.paperBox, printType: e.target.value } }))
                          }
                        >
                          <option value="">{ru ? "Выберите" : "Select"}</option>
                          <option value="1-color printing">{ru ? "Одноцветная печать" : "1-color printing"}</option>
                          <option value="2-color printing">{ru ? "Двухцветная печать" : "2-color printing"}</option>
                          <option value="Full-color printing">{ru ? "Полноцветная печать" : "Full-color printing"}</option>
                        </select>
                      </label>
                      <label>
                        {ru ? "Язык надписей" : "Packaging language"}
                        <input
                          value={requirements.paperBox.language}
                          onChange={(e) =>
                            setRequirements((p) => ({ ...p, paperBox: { ...p.paperBox, language: e.target.value } }))
                          }
                          placeholder={ru ? "Например, русский" : "English / Arabic / Other"}
                        />
                      </label>
                    </div>
                    <div className="bts-check-row">
                      <label>
                        <input
                          type="checkbox"
                          checked={requirements.paperBox.barcode}
                          onChange={(e) =>
                            setRequirements((p) => ({ ...p, paperBox: { ...p.paperBox, barcode: e.target.checked } }))
                          }
                        />
                        {ru ? "Нужен штрихкод" : "Need barcode"}
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          checked={requirements.paperBox.qrCode}
                          onChange={(e) =>
                            setRequirements((p) => ({ ...p, paperBox: { ...p.paperBox, qrCode: e.target.checked } }))
                          }
                        />
                        {ru ? "Нужен QR-код" : "Need QR code"}
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          checked={requirements.paperBox.customBoxSize}
                          onChange={(e) =>
                            setRequirements((p) => ({
                              ...p,
                              paperBox: { ...p.paperBox, customBoxSize: e.target.checked },
                            }))
                          }
                        />
                        {ru ? "Нужна коробка нестандартного размера" : "Need custom box size"}
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          checked={requirements.paperBox.outerCartonMark}
                          onChange={(e) =>
                            setRequirements((p) => ({
                              ...p,
                              paperBox: { ...p.paperBox, outerCartonMark: e.target.checked },
                            }))
                          }
                        />
                        {ru ? "Нужна своя маркировка на транспортном коробе" : "Need custom outer-carton mark"}
                      </label>
                    </div>
                  </div>
                )}
              </SelectCard>

              <SelectCard
                title={ru ? "Пластиковая упаковка на заказ" : "Custom Plastic Packaging"}
                description={ru ? "Для выкладки товара, хранения или дополнительной защиты." : "For display, visibility, storage or added physical protection."}
                icon="plastic"
                selected={plasticSelected}
                onSelect={() => toggleMulti("customization", "Custom plastic packaging")}
                tags={ru ? ["Пластиковая коробка", "Блистер", "Защитная упаковка"] : ["Plastic box", "Blister-style", "Protective pack"]}
              >
                <details>
                  <summary>{ru ? "Что уточнить при заказе" : "See what the buyer should provide"}</summary>
                  <ul className="bts-detail-list">
                    <li>{ru ? "Желаемый вид упаковки или фото образца" : "Preferred packaging style or reference image"}</li>
                    <li>{ru ? "Основная задача упаковки — демонстрация или защита изделия" : "Whether display or protection is the main objective"}</li>
                    <li>{ru ? "Требования к этикетке или фирменному оформлению" : "Label or branding requirements"}</li>
                  </ul>
                </details>
                {plasticSelected && (
                  <div className="bts-conditional">
                    <div className="bts-conditional-title">{ru ? "Параметры пластиковой упаковки" : "Plastic packaging configuration"}</div>
                    <div className="bts-mini-grid">
                      <label>
                        {ru ? "Вид упаковки" : "Preferred style"}
                        <select
                          value={requirements.plasticPack.style}
                          onChange={(e) =>
                            setRequirements((p) => ({ ...p, plasticPack: { ...p.plasticPack, style: e.target.value } }))
                          }
                        >
                          <option value="">{ru ? "Выберите" : "Select"}</option>
                          <option value="Plastic box">{ru ? "Пластиковая коробка" : "Plastic box"}</option>
                          <option value="Blister-style pack">{ru ? "Блистерная упаковка" : "Blister-style pack"}</option>
                          <option value="Transparent protective pack">{ru ? "Прозрачная упаковка" : "Transparent protective pack"}</option>
                          <option value="Not sure">{ru ? "Нужна рекомендация" : "Not sure"}</option>
                        </select>
                      </label>
                      <label>
                        {ru ? "Назначение" : "Main purpose"}
                        <select
                          value={requirements.plasticPack.purpose}
                          onChange={(e) =>
                            setRequirements((p) => ({
                              ...p,
                              plasticPack: { ...p.plasticPack, purpose: e.target.value },
                            }))
                          }
                        >
                          <option value="">{ru ? "Выберите" : "Select"}</option>
                          <option value="Retail display">{ru ? "Выкладка в магазине" : "Retail display"}</option>
                          <option value="Product protection">{ru ? "Защита изделия" : "Product protection"}</option>
                          <option value="Storage / kit organization">{ru ? "Для хранения и наборов" : "Storage / kit organization"}</option>
                          <option value="Not sure">{ru ? "Нужна рекомендация" : "Not sure"}</option>
                        </select>
                      </label>
                    </div>
                    <label className="bts-single-check">
                      <input
                        type="checkbox"
                        checked={requirements.plasticPack.hangingDisplay}
                        onChange={(e) =>
                          setRequirements((p) => ({
                            ...p,
                            plasticPack: { ...p.plasticPack, hangingDisplay: e.target.checked },
                          }))
                        }
                      />
                      {ru ? "Нужен подвес или выкладка на полке" : "Need hanging / shelf display feature"}
                    </label>
                  </div>
                )}
              </SelectCard>

              <SelectCard
                title={ru ? "Логотип, этикетка и маркировка" : "Logo, Label & Product Marking"}
                description={ru ? "Нанесение вашей марки на изделие или этикетку." : "For customer brand identity directly on the product or label."}
                icon="tag"
                selected={markingSelected}
                onSelect={() => toggleMulti("customization", "Logo, label and product marking customization")}
                tags={ru ? ["Логотип на корпусе", "Этикетка", "Свой код модели"] : ["Housing logo", "Label", "Custom model code"]}
              >
                <details>
                  <summary>{ru ? "Что нужно согласовать" : "Typical items to confirm"}</summary>
                  <ul className="bts-detail-list">
                    <li>{ru ? "Макет и место нанесения логотипа" : "Logo artwork and desired position"}</li>
                    <li>{ru ? "Номинальные параметры и язык надписей" : "Electrical-rating text and language"}</li>
                    <li>{ru ? "Обозначение модели по вашей системе" : "Customer-specific model coding"}</li>
                  </ul>
                </details>
                {markingSelected && (
                  <div className="bts-conditional">
                    <div className="bts-conditional-title">{ru ? "Параметры маркировки" : "Marking configuration"}</div>
                    <div className="bts-mini-grid">
                      <label>
                        {ru ? "Место для логотипа" : "Preferred logo placement"}
                        <input
                          value={requirements.marking.logoPlacement}
                          onChange={(e) =>
                            setRequirements((p) => ({ ...p, marking: { ...p.marking, logoPlacement: e.target.value } }))
                          }
                          placeholder={ru ? "Например, на корпусе" : "Front / side / label / not sure"}
                        />
                      </label>
                      <label>
                        {ru ? "Язык этикетки" : "Label language"}
                        <input
                          value={requirements.marking.labelLanguage}
                          onChange={(e) =>
                            setRequirements((p) => ({ ...p, marking: { ...p.marking, labelLanguage: e.target.value } }))
                          }
                          placeholder={ru ? "Например, русский" : "English / Arabic / Other"}
                        />
                      </label>
                    </div>
                    <label className="bts-single-check">
                      <input
                        type="checkbox"
                        checked={requirements.marking.customModelCode}
                        onChange={(e) =>
                          setRequirements((p) => ({
                            ...p,
                            marking: { ...p.marking, customModelCode: e.target.checked },
                          }))
                        }
                      />
                      {ru ? "Нужен собственный код модели" : "Need customer-specific model code"}
                    </label>
                  </div>
                )}
              </SelectCard>

              <SelectCard
                title={ru ? "Размеры и масса упаковки" : "Carton & Packing Data"}
                description={ru ? "Для расчёта стоимости перевозки, планирования хранения и загрузки контейнера." : "For freight calculation, warehouse planning and container loading."}
                icon="carton"
                selected={requirements.customization.includes("Packing size, carton and pallet information")}
                onSelect={() => toggleMulti("customization", "Packing size, carton and pallet information")}
                tags={ru ? ["Упаковка изделия", "Транспортный короб", "Брутто / нетто", "Палета"] : ["Unit box", "Master carton", "G.W. / N.W.", "Pallet"]}
              >
                <details>
                  <summary>{ru ? "Какие данные можно запросить" : "Data buyers may request"}</summary>
                  <ul className="bts-detail-list">
                    <li>{ru ? "Размеры индивидуальной коробки и транспортного короба" : "Unit-box and master-carton dimensions"}</li>
                    <li>{ru ? "Количество изделий в коробе, масса брутто и нетто" : "Pieces per carton and gross/net weight"}</li>
                    <li>{ru ? "Маркировка короба и сведения о палетах, если они используются" : "Carton marking and pallet information where applicable"}</li>
                  </ul>
                </details>
              </SelectCard>

              <SelectCard
                title={ru ? "Инструкция, паспорт и каталог" : "Manual, Datasheet & Catalog"}
                description={ru ? "Для дистрибьюторов, которым нужна документация под своей маркой." : "For distributors building a branded documentation package."}
                icon="file"
                selected={requirements.customization.includes("Customized datasheet, manual or catalog")}
                onSelect={() => toggleMulti("customization", "Customized datasheet, manual or catalog")}
                tags={ru ? ["Паспорт", "Инструкция", "Каталог"] : ["Datasheet", "Manual", "Catalog"]}
              />
              <SelectCard
                title={ru ? "Согласование образца" : "Sample Approval"}
                description={ru ? "Перед запуском серийного производства под вашей маркой можно согласовать образец." : "Useful for new private-label programs before larger production."}
                icon="check"
                selected={requirements.customization.includes("Sample approval before mass production")}
                onSelect={() => toggleMulti("customization", "Sample approval before mass production")}
                tags={ru ? ["Образец OEM", "Проверка макета", "Согласование до запуска"] : ["OEM sample", "Artwork check", "Pre-production confirmation"]}
              />
            </div>
            <div className="bts-tip">
              {ru ? "Ещё нет готового макета? Выберите нужный вариант, а ниже на этой странице прикрепите логотип или фото образца." : "No finished artwork yet? Select the relevant option now and upload a logo or reference image later on this page."}
            </div>
          </section>

          <section id="documents">
            <div className="bts-kicker">{ru ? "03 / Документы" : "03 / Documentation"}</div>
            <h2>{ru ? "Документы для заказа и экспорта" : "Export & Order Documents"}</h2>
            <p className="bts-lead">
              {ru ? "Документы сгруппированы по этапам заказа. Выберите те, которые вам понадобятся." : "Documents are grouped by order stage so buyers can understand when they are normally used."}
            </p>
            <div className="bts-stage-band">
              <div className="bts-stage-item">
                <strong>{ru ? "До заказа" : "Before Order"}</strong>
                <span>{ru ? "Счёт-проформа, паспорт изделия, сертификат или проверка технических требований" : "PI, datasheet, certificate or technical review"}</span>
              </div>
              <div className="bts-stage-item">
                <strong>{ru ? "Перед отгрузкой" : "Before Shipment"}</strong>
                <span>{ru ? "Коммерческий инвойс, упаковочный лист и подготовка к отгрузке" : "CI, packing list and shipment preparation"}</span>
              </div>
              <div className="bts-stage-item">
                <strong>{ru ? "При ввозе и таможенном оформлении" : "Import / Clearance"}</strong>
                <span>{ru ? "При необходимости — документы о происхождении товара и перевозке" : "Origin and transport documents where applicable"}</span>
              </div>
            </div>
            <div className="bts-grid-3">
              {(
                [
                  [
                    "PI - Proforma Invoice",
                    ru ? "Счёт-проформа (PI)" : "PI",
                    ru ? "Для согласования цены и коммерческих условий." : "Proforma Invoice for quotation and commercial confirmation.",
                    "invoice",
                  ],
                  [
                    "CI - Commercial Invoice",
                    ru ? "Коммерческий инвойс (CI)" : "CI",
                    ru ? "Входит в комплект отгрузочных документов." : "Commercial Invoice for the formal shipment document set.",
                    "invoice",
                  ],
                  [
                    "Packing List",
                    ru ? "Упаковочный лист" : "Packing List",
                    ru ? "Сведения об упаковке для перевозки, таможни и приёмки." : "Packing data for logistics, customs and receiving.",
                    "file",
                  ],
                  [
                    "B/L, AWB or transport document",
                    ru ? "Транспортный документ" : "B/L / AWB",
                    ru ? "Коносамент (B/L), авианакладная (AWB) или другой документ в зависимости от вида перевозки." : "Transport document according to shipment mode.",
                    "shipdoc",
                  ],
                  [
                    "Datasheet, test report or certification file",
                    ru ? "Технические документы и сертификаты" : "Technical / Certification Files",
                    ru ? "При наличии — паспорт, протокол испытаний или сертификат для проверки требований проекта или рынка." : "Supporting files for product, project or market review where available.",
                    "file",
                  ],
                ] as const
              ).map(([value, title, description, icon]) => (
                <SelectCard
                  key={value}
                  title={title}
                  description={description}
                  icon={icon}
                  selected={requirements.documents.includes(value)}
                  onSelect={() => toggleMulti("documents", value)}
                />
              ))}
              <SelectCard
                title={ru ? "Сертификат происхождения" : "Certificate of Origin"}
                description={ru ? "Если в стране назначения требуется подтвердить происхождение товара." : "Origin-related support where required by the destination market."}
                icon="origin"
                selected={originSelected}
                onSelect={() => toggleMulti("documents", "Certificate of Origin")}
              >
                <details>
                  <summary>{ru ? "Что важно учесть" : "Important scope note"}</summary>
                  <ul className="bts-detail-list">
                    <li>{ru ? "Вид сертификата зависит от страны назначения и правил определения происхождения товара" : "Exact certificate type depends on destination and applicable origin rules"}</li>
                    <li>{ru ? "Право на тарифные преференции нужно подтвердить отдельно" : "Preferential origin treatment requires separate eligibility confirmation"}</li>
                  </ul>
                </details>
                {originSelected && (
                  <div className="bts-conditional">
                    <div className="bts-conditional-title">{ru ? "Для чего нужен сертификат происхождения?" : "Why do you need the origin document?"}</div>
                    <select
                      aria-label={ru ? "Цель запроса сертификата происхождения" : "Certificate of Origin purpose"}
                      value={requirements.origin.purpose}
                      onChange={(e) => setRequirements((p) => ({ ...p, origin: { purpose: e.target.value } }))}
                    >
                      <option value="">{ru ? "Выберите цель" : "Select purpose"}</option>
                      <option value="Customs clearance">{ru ? "Для таможни" : "Customs clearance"}</option>
                      <option value="Preferential tariff / FTA review">{ru ? "Льготы по пошлине" : "Preferential tariff / FTA review"}</option>
                      <option value="Customer or tender requirement">{ru ? "Заказчик или тендер" : "Customer or tender requirement"}</option>
                      <option value="Not sure">{ru ? "Нужна рекомендация" : "Not sure"}</option>
                    </select>
                    <div className="bts-micro-note">
                      {ru ? "Для проверки льгот по соглашению о свободной торговле выберите «Льготы по пошлине». Вид сертификата и право на льготы зависят от страны назначения, кода товара по Гармонизированной системе (HS) и правил определения происхождения товара." : "Certificate type and eligibility depend on destination, HS classification and applicable rules of origin."}
                    </div>
                  </div>
                )}
              </SelectCard>
            </div>
          </section>

          <section id="trade">
            <div className="bts-kicker">{ru ? "04 / Инкотермс" : "04 / Incoterms"}</div>
            <div className="bts-heading-row">
              <div>
                <h2>{ru ? "Сравните и выберите условия поставки" : "Compare & Select a Trade Term"}</h2>
                <p className="bts-lead">{ru ? "Выберите один вариант. Если сомневаетесь, ответьте на три вопроса, чтобы получить рекомендацию." : "Choose one preferred term, or use the compact helper if you are not sure."}</p>
              </div>
              <button
                type="button"
                className="bts-btn bts-btn-secondary small"
                onClick={() => setTradeHelperOpen((v) => !v)}
                aria-expanded={tradeHelperOpen}
              >
                <Icon name="question" /> {ru ? "Помогите выбрать" : "Help Me Choose"}
              </button>
            </div>
            {tradeHelperOpen && (
              <div className="bts-helper">
                <div className="bts-helper-head">
                  <strong>{ru ? "Подбор условий поставки" : "Trade-term starting point"}</strong>
                  <span>{ru ? "3 коротких вопроса" : "3 quick questions"}</span>
                </div>
                <div className="bts-helper-grid">
                  <label>
                    {ru ? "У вас есть свой экспедитор?" : "Do you have your own freight forwarder?"}
                    <select value={hasForwarder} onChange={(e) => setHasForwarder(e.target.value)}>
                      <option value="">{ru ? "Выберите ответ" : "Select"}</option>
                      <option value="yes">{ru ? "Да" : "Yes"}</option>
                      <option value="no">{ru ? "Нет" : "No"}</option>
                    </select>
                  </label>
                  <label>
                    {ru ? "Как планируете доставить груз?" : "Expected shipment mode"}
                    <select value={helperShipment} onChange={(e) => setHelperShipment(e.target.value)}>
                      <option value="">{ru ? "Выберите способ" : "Select"}</option>
                      <option value="sea">{ru ? "Морем" : "Sea freight"}</option>
                      <option value="air">{ru ? "Самолётом или курьером" : "Air / courier"}</option>
                      <option value="unknown">{ru ? "Пока не знаю" : "Not sure"}</option>
                    </select>
                  </label>
                  <label>
                    {ru ? "Поручить TPKELE международную перевозку?" : "Do you want TPKELE to arrange international freight?"}
                    <select value={supplierFreight} onChange={(e) => setSupplierFreight(e.target.value)}>
                      <option value="">{ru ? "Выберите ответ" : "Select"}</option>
                      <option value="yes">{ru ? "Да" : "Yes"}</option>
                      <option value="no">{ru ? "Нет, через экспедитора" : "No / my forwarder"}</option>
                    </select>
                  </label>
                </div>
                <button className="bts-btn bts-btn-primary small" type="button" onClick={recommendTerm}>
                  {ru ? "Получить рекомендацию" : "Suggest a starting point"}
                </button>
                {recommendation && <div className="bts-helper-result">{recommendation}</div>}
              </div>
            )}
            <div className="bts-grid-2">
              {(
                [
                  [
                    "Not Sure - Please recommend",
                    ru ? "Нужна рекомендация" : "Not Sure",
                    ru ? "TPKELE предложит условия с учётом места назначения и способа доставки." : "Let TPKELE review your destination and logistics context.",
                    "question",
                  ],
                  ["EXW", "EXW", ru ? "Покупатель организует самовывоз и большую часть дальнейшей перевозки." : "Buyer controls pickup and most onward logistics.", "truck"],
                  ["FCA", "FCA", ru ? "Продавец передаёт товар перевозчику покупателя в согласованном месте." : "Seller hands goods to the buyer's carrier at the agreed named place.", "truck"],
                  ["FOB", "FOB", ru ? "При морской перевозке продавец отвечает за экспортное оформление и погрузку на судно." : "Common sea term with seller-side export and loading responsibility.", "ship"],
                  ["CFR", "CFR", ru ? "Продавец организует морскую перевозку до указанного порта назначения." : "Seller arranges ocean freight to the named destination port.", "ship"],
                  ["CIF", "CIF", ru ? "Продавец организует морскую перевозку и страхование груза по условиям CIF." : "Seller arranges ocean freight and term-required insurance.", "ship"],
                  ["DAP", "DAP", ru ? "Продавец доставляет товар в указанный пункт. Покупатель оформляет импорт и платит пошлины." : "Delivery to named destination; buyer handles import clearance and duties.", "truck"],
                  [
                    "DDP - Subject to feasibility",
                    "DDP",
                    ru ? "Продавец берёт на себя больше обязанностей по доставке. Доступность зависит от маршрута и условий ввоза." : "More complete destination delivery, subject to route and import feasibility.",
                    "truck",
                  ],
                ] as const
              ).map(([value, title, description, icon]) => (
                <SelectCard
                  key={value}
                  title={title}
                  description={description}
                  icon={icon}
                  selected={requirements.tradeTerm === value}
                  onSelect={() => chooseSingle("tradeTerm", value)}
                />
              ))}
            </div>
            <div className="bts-comparison">
              <details>
                <summary>{ru ? "Сравнить обязанности продавца и покупателя" : "Open practical trade-term comparison"}</summary>
                <div className="bts-table-wrap">
                  <table className="bts-compare">
                    <thead>
                      <tr>
                        <th>{ru ? "Условие" : "Term"}</th>
                        <th>{ru ? "Обязанности продавца (кратко)" : "Seller Scope (Simplified)"}</th>
                        <th>{ru ? "Обязанности покупателя (кратко)" : "Buyer Scope (Simplified)"}</th>
                        <th>{ru ? "Кому подходит" : "Typical Buyer"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>EXW</td>
                        <td>{ru ? "Предоставить товар для вывоза" : "Goods made available"}</td>
                        <td>{ru ? "Забрать товар, организовать перевозку и оформить импорт" : "Pickup, main logistics and import"}</td>
                        <td>{ru ? "Опытным импортёрам" : "Experienced importer"}</td>
                      </tr>
                      <tr>
                        <td>FCA</td>
                        <td>{ru ? "Оформить экспорт и передать товар перевозчику" : "Export clearance + carrier handover"}</td>
                        <td>{ru ? "Организовать основную перевозку и оформить импорт" : "Main freight onward + import"}</td>
                        <td>{ru ? "Покупателям со своим экспедитором" : "Buyer with own forwarder"}</td>
                      </tr>
                      <tr>
                        <td>FOB</td>
                        <td>{ru ? "Оформить экспорт и погрузить товар на судно" : "Export + load on board"}</td>
                        <td>{ru ? "Организовать морскую перевозку и оформить импорт" : "Ocean freight onward + import"}</td>
                        <td>{ru ? "Импортёрам, которые перевозят груз морем" : "Sea-freight importer"}</td>
                      </tr>
                      <tr>
                        <td>CFR</td>
                        <td>{ru ? "Оформить экспорт и организовать морскую перевозку" : "Export + ocean freight"}</td>
                        <td>{ru ? "Оформить импорт и организовать обработку груза в порту назначения" : "Import + destination handling"}</td>
                        <td>{ru ? "Покупателям, принимающим груз в порту" : "Port-based buyer"}</td>
                      </tr>
                      <tr>
                        <td>CIF</td>
                        <td>{ru ? "Оформить экспорт, организовать морскую перевозку и предусмотренное условиями страхование" : "Export + ocean freight + required insurance"}</td>
                        <td>{ru ? "Оформить импорт и организовать обработку груза в порту назначения" : "Import + destination handling"}</td>
                        <td>{ru ? "Покупателям, принимающим груз в порту" : "Port-based buyer"}</td>
                      </tr>
                      <tr>
                        <td>DAP</td>
                        <td>{ru ? "Доставить товар в указанный пункт" : "Delivery to named destination"}</td>
                        <td>{ru ? "Оформить импорт и уплатить пошлины" : "Import clearance and duties"}</td>
                        <td>{ru ? "Покупателям, которым нужна доставка до места назначения" : "Destination-delivery buyer"}</td>
                      </tr>
                      <tr>
                        <td>DDP</td>
                        <td>{ru ? "По возможности взять на себя основную часть обязанностей по поставке" : "Broad seller-side responsibility where feasible"}</td>
                        <td>{ru ? "Принять товар" : "Receive goods"}</td>
                        <td>{ru ? "Для отдельных маршрутов и проектов" : "Selected routes / projects"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </details>
            </div>
          </section>

          <section id="payment">
            <div className="bts-kicker">{ru ? "05 / Оплата" : "05 / Payment"}</div>
            <h2>{ru ? "Способ оплаты" : "Payment Preference"}</h2>
            <p className="bts-lead">
              {ru ? "Выберите вариант для обсуждения. Окончательные сроки и условия оплаты указываются в счёте-проформе (PI)." : "Select a preference for discussion. Final schedule and conditions are confirmed in the PI."}
            </p>
            <div className="bts-grid-3">
              {(
                [
                  [
                    "T/T Bank Transfer",
                    ru ? "Банковский перевод (T/T)" : "T/T Bank Transfer",
                    ru ? "Распространённый способ оплаты международных заказов." : "Common bank-transfer method for international orders.",
                    "bank",
                  ],
                  [
                    "L/C - Subject to order review",
                    ru ? "Аккредитив (L/C)" : "L/C",
                    ru ? "Возможность оплаты зависит от параметров заказа и условий банка." : "Can be discussed for qualifying orders and banking conditions.",
                    "file",
                  ],
                  [
                    "Other payment arrangement - Please discuss",
                    ru ? "Другой способ" : "Other / Discuss",
                    ru ? "Предложите свой вариант оплаты для обсуждения." : "Use this to propose another arrangement for review.",
                    "question",
                  ],
                ] as const
              ).map(([value, title, description, icon]) => (
                <SelectCard
                  key={value}
                  title={title}
                  description={description}
                  icon={icon}
                  selected={requirements.paymentPreference === value}
                  onSelect={() => chooseSingle("paymentPreference", value)}
                />
              ))}
            </div>
          </section>

          <section id="shipping">
            <div className="bts-kicker">{ru ? "06 / Логистика" : "06 / Logistics"}</div>
            <h2>{ru ? "Способ доставки" : "Shipping Method"}</h2>
            <p className="bts-lead">
              {ru ? "Выберите один способ доставки или пропустите этот шаг. TPKELE предложит вариант с учётом объёма заказа, срочности и места назначения."
                  : "Choose one preferred method, or leave it unselected and let TPKELE recommend after reviewing quantity, urgency and destination."}
            </p>
            <div className="bts-grid-2">
              <SelectCard
                title={ru ? "Курьерская доставка" : "Express Courier"}
                description={ru ? "Подходит для образцов и небольших срочных заказов." : "Best for samples and small urgent orders."}
                icon="truck"
                tags={ru ? ["Быстро", "Небольшая партия", "Удобное отслеживание"] : ["Fast", "Small shipment", "Easy tracking"]}
                selected={requirements.shippingMethod === "Express Courier"}
                onSelect={() => chooseSingle("shippingMethod", "Express Courier")}
              />
              <SelectCard
                title={ru ? "Авиаперевозка" : "Air Freight"}
                description={ru ? "Для срочных коммерческих партий, слишком крупных для курьерской доставки." : "For time-sensitive commercial orders larger than a courier shipment."}
                icon="plane"
                tags={ru ? ["Срочно", "Средний объём"] : ["Urgent", "Medium volume"]}
                selected={requirements.shippingMethod === "Air Freight"}
                onSelect={() => chooseSingle("shippingMethod", "Air Freight")}
              />
              <SelectCard
                title={ru ? "Сборный груз морем (LCL)" : "Sea Freight — LCL"}
                description={ru ? "Для коммерческих партий, которые не занимают целый контейнер." : "For commercial orders that do not fill an entire container."}
                icon="ship"
                tags={ru ? ["Общий контейнер", "Коммерческая партия"] : ["Shared container", "Commercial order"]}
                selected={requirements.shippingMethod === "Sea Freight LCL"}
                onSelect={() => chooseSingle("shippingMethod", "Sea Freight LCL")}
              />
              <SelectCard
                title={ru ? "Целый контейнер (FCL)" : "Sea Freight — FCL"}
                description={ru ? "Для крупных партий дистрибьюторов и проектных заказов с полной загрузкой контейнера." : "For larger distributor, project or container-load orders."}
                icon="ship"
                tags={ru ? ["Большая партия", "Планирование загрузки"] : ["High volume", "Container planning"]}
                selected={requirements.shippingMethod === "Sea Freight FCL"}
                onSelect={() => chooseSingle("shippingMethod", "Sea Freight FCL")}
              />
            </div>
          </section>

          <section id="leadtime">
            <div className="bts-kicker">{ru ? "07 / Планирование поставки" : "07 / Delivery Planning"}</div>
            <h2>{ru ? "Производство и сроки поставки" : "Production & Lead Time"}</h2>
            <p className="bts-lead">
              {ru
                ? "Уточним срок поставки после проверки модели, количества и требований к доработке. На график могут повлиять согласование упаковки, специальная маркировка, проверка качества, оформление документов и перевозка."
                : "A realistic delivery estimate is confirmed after reviewing the exact product, quantity and customization scope. Packaging approval, special marking, inspection, documents and shipping can influence the final schedule."}
            </p>
            <div className="bts-flow">
              <div className="bts-flow-step">
                <b>01</b>
                <strong>{ru ? "Проверка заявки" : "Requirement Review"}</strong>
                <span>{ru ? "Уточняем модель, количество, место поставки и требования рынка." : "Product, quantity, destination and market needs."}</span>
              </div>
              <div className="bts-flow-step">
                <b>02</b>
                <strong>{ru ? "Макет и образец" : "Artwork / Sample"}</strong>
                <span>{ru ? "При необходимости согласуем логотип, этикетку, упаковку и образец." : "Logo, label, packaging and sample confirmation if needed."}</span>
              </div>
              <div className="bts-flow-step">
                <b>03</b>
                <strong>{ru ? "Счёт-проформа (PI) и заказ" : "PI & Order"}</strong>
                <span>{ru ? "Подтверждаем цену, условия заказа и объём производства." : "Commercial basis, terms and production scope confirmed."}</span>
              </div>
              <div className="bts-flow-step">
                <b>04</b>
                <strong>{ru ? "Производство и контроль качества (QC)" : "Production & QC"}</strong>
                <span>{ru ? "Изготавливаем и проверяем продукцию, готовим её к упаковке." : "Manufacturing, inspection and packing preparation."}</span>
              </div>
              <div className="bts-flow-step">
                <b>05</b>
                <strong>{ru ? "Документы и отгрузка" : "Documents & Dispatch"}</strong>
                <span>{ru ? "Оформляем документы и передаём груз перевозчику." : "Shipment documentation and logistics handover."}</span>
              </div>
            </div>
          </section>

          <section id="upload" tabIndex={-1}>
            {/* Native fragment links keep the same upload target even before hydration. */}
            {Object.keys(uploadLabels ?? {}).map(slug => (
              <span key={slug} className="bts-upload-anchor" aria-hidden="true" id={`upload-${slug}`} />
            ))}
            <div className="bts-kicker">{ru ? "08 / Файлы" : "08 / Files"}</div>
            <h2>{ru ? "Прикрепите схему или список оборудования" : "Attach a Drawing or Parts List"}</h2>
            {draft.product && !draft.productEdited && (
              <p className="bts-model">
                <strong>{draft.product}</strong>{" · "}
                <a href="#request">{ru ? "Изменить в запросе" : "Edit in the inquiry form"}</a>
              </p>
            )}
            <p className="bts-lead">
              {ru
                ? "Выберите однолинейную схему, спецификацию или образец упаковки. Если файла нет, перейдите к форме. Вложения отправятся только вместе с запросом."
                : "Choose a single-line diagram, bill of materials or packaging reference. Files are optional and will be sent only when you submit the form."}
            </p>
            <p>
              {ru ? "Файл больше 1 МБ? Прикрепите его вручную к письму на " : "File over 1 MB? Attach it manually to an email to "}
              <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <div className="bts-upload-shell">
              <label className="bts-dropzone">
                <span className="bts-upload-icon">
                  <Icon name="upload" />
                </span>
                <strong>{ru ? "Выбрать файлы" : "Choose files"}</strong>
                <span>PDF, XLSX, XLS, CSV, PNG, JPG/JPEG, WebP</span>
                <small>{ru ? "До 3 файлов, не более 1 МБ каждый и 3 МБ всего." : "Up to 3 files, 1 MB each, 3 MB total."}</small>
                <input
                  type="file"
                  multiple
                  aria-invalid={Boolean(fileError)}
                  aria-describedby={fileError ? "bts-file-error" : undefined}
                  accept=".pdf,.xlsx,.xls,.csv,.png,.jpg,.jpeg,.webp"
                  onChange={(e) => {
                    handleFileChange(e.currentTarget.files);
                    e.currentTarget.value = "";
                  }}
                />
              </label>
              {fileError && (
                <div className="bts-file-error" id="bts-file-error" role="alert">
                  {fileError} {ru ? "Новые файлы не добавлены." : "No new files were added."}
                  <button type="button" onClick={() => setFileError("")}>
                    {ru ? "Продолжить без этих файлов" : "Continue without these new files"}
                  </button>
                </div>
              )}
              {files.length > 0 && (
                <div className="bts-file-list">
                  {files.map((f, i) => (
                    <div className="bts-file-row" key={`${i}-${f.name}`}>
                      <div>
                        <strong>{f.name}</strong>
                        <span>{(f.size / 1024).toFixed(0)} {ru ? "КБ" : "KB"}</span>
                      </div>
                      <button type="button" onClick={() => removeFile(i)} aria-label={`${ru ? "Удалить" : "Remove"} ${f.name}`}>
                        {ru ? "Удалить" : "Remove"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <a className="bts-btn bts-btn-primary bts-continue" href="#request">
                {ru ? "Перейти к форме" : "Continue to the Inquiry Form"} ↓
              </a>
            </div>
          </section>

          <section id="request" tabIndex={-1}>
            <div className="bts-kicker">{ru ? "09 / Запрос" : "09 / Inquiry"}</div>
            <h2>{ru ? "Проверьте и отправьте запрос" : "Review and Send Your Inquiry"}</h2>
            <p className="bts-lead">
              {ru ? "Укажите контактные данные и примерное количество. Перед отправкой можно изменить название изделия и комментарий."
                : "Enter your contact details and estimated quantity. Edit the product or notes to match your project before sending."}
            </p>
            <form className="bts-form-shell" onSubmit={submit}>
              <div className="bts-form-top">
                <strong>{ru ? "Контакты и продукция" : "Buyer & Product Information"}</strong>
                <span>{ru ? "* Обязательные поля" : "* Required fields"}</span>
              </div>
              <div className="bts-form-body">
                <input className="bts-hp-field" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="bts-form-grid">
                  <div className="bts-field">
                    <label htmlFor="bts-company">{ru ? "Компания" : "Company Name"} *</label>
                    <input id="bts-company" name="company" required autoComplete="organization" />
                  </div>
                  <div className="bts-field">
                    <label htmlFor="bts-country">{ru ? "Страна поставки" : "Country / Market"} *</label>
                    <input id="bts-country" name="country" required autoComplete="country-name" />
                  </div>
                  <div className="bts-field">
                    <label htmlFor="bts-contact-name">{ru ? "Контактное лицо" : "Contact Name"} *</label>
                    <input id="bts-contact-name" name="contactName" required autoComplete="name" />
                  </div>
                  <div className="bts-field">
                    <label htmlFor="bts-contact">{ru ? "Эл. почта или WhatsApp" : "Email / WhatsApp"} *</label>
                    <input id="bts-contact" name="contact" required />
                  </div>
                  <div className="bts-field">
                    <label htmlFor="bts-product">{ru ? "Изделие или модель" : "Product / Model"} *</label>
                    <input id="bts-product" name="product" required placeholder={ru ? "Например, щит АВР или УЗИП" : "DC MCB / SPD / ATS"}
                      value={draft.product} onChange={(e) => setDraft({ ...draft, product: e.target.value, productEdited: true })} />
                  </div>
                  <div className="bts-field">
                    <label htmlFor="bts-qty">{ru ? "Примерное количество" : "Estimated Quantity"} *</label>
                    <input id="bts-qty" name="qty" required placeholder={ru ? "Например, 2 щита" : "e.g. 2 boxes or 500 pcs"} />
                  </div>
                  <div className="bts-field">
                    <label htmlFor="bts-destination">{ru ? "Порт или город назначения" : "Destination Port / City"}</label>
                    <input
                      id="bts-destination"
                      name="destinationVisible"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>
                  <div className="bts-field">
                    <label htmlFor="bts-target-date">{ru ? "Желаемая дата поставки" : "Target Delivery Date"}</label>
                    <input id="bts-target-date" name="targetDate" />
                  </div>
                  <div className="bts-field full">
                    <label htmlFor="bts-notes">{ru ? "Комментарий к запросу" : "Additional Notes"}</label>
                    <textarea
                      id="bts-notes"
                      name="notes"
                      maxLength={5000}
                      value={draft.notes}
                      onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                      placeholder={ru ? "Требования к проекту, документам и упаковке" : "Project requirements, documents or packaging details"}
                    />
                  </div>
                </div>

                <div className="bts-review">
                  <div className="bts-review-title">
                    <h3>{ru ? "Условия и вложения" : "Order Options and Attachments"}</h3>
                    <a href="#customization">{ru ? "Изменить условия" : "Edit options"} ↑</a>
                  </div>
                  <div className="bts-review-grid">
                    <div className="bts-review-item">
                      <b>{ru ? "Оформление и упаковка" : "Customization & Packaging"}</b>
                      <span>
                        {requirements.customization.length ? requirements.customization.map(summary).join(", ") : "—"}
                      </span>
                    </div>
                    <div className="bts-review-item">
                      <b>{ru ? "Документы" : "Documents"}</b>
                      <span>{requirements.documents.length ? requirements.documents.map(summary).join(", ") : "—"}</span>
                    </div>
                    <div className="bts-review-item">
                      <b>{ru ? "Условия поставки" : "Trade Term"}</b>
                      <span>{summary(requirements.tradeTerm) || "—"}</span>
                    </div>
                    <div className="bts-review-item">
                      <b>{ru ? "Оплата" : "Payment"}</b>
                      <span>{summary(requirements.paymentPreference) || "—"}</span>
                    </div>
                    <div className="bts-review-item">
                      <b>{ru ? "Доставка" : "Shipping"}</b>
                      <span>{summary(requirements.shippingMethod) || "—"}</span>
                    </div>
                    <div className="bts-review-item">
                      <b>{ru ? "Пункт назначения" : "Destination"}</b>
                      <span>{destination || "—"}</span>
                    </div>
                    <div className="bts-review-item">
                      <b>{ru ? "Вложения" : "Attachments"}</b>
                      <span>{files.length ? files.map((f) => f.name).join(", ") : (ru ? "Нет файлов" : "No files")}</span>
                      <a href="#upload">{ru ? "Изменить файлы" : "Edit files"} ↑</a>
                    </div>
                    <div className="bts-review-item">
                      <b>{ru ? "Выбрано опций" : "Selected Items"}</b>
                      <span>{count}</span>
                    </div>
                  </div>
                </div>

                <div className="bts-submit-row">
                  <div className="bts-submit-note">
                    {fileError ? (
                      <a href="#upload">{ru ? "Проверьте отклонённые файлы перед отправкой." : "Review the rejected files before sending."} ↑</a>
                    ) : (ru
                      ? "Проверьте контактные данные и вложения. Ответ поступит на указанный адрес или в WhatsApp."
                      : "Check the attachments and your email or WhatsApp number so our sales team can reply.")}
                  </div>
                  <button className="bts-btn bts-btn-primary" type="submit" disabled={submitState === "sending" || !!fileError}>
                    {submitState === "sending" ? (ru ? "Отправка…" : "Sending…") : (ru ? "Отправить запрос в TPKELE" : "Send Inquiry to TPKELE")}
                  </button>
                </div>

                {submitState === "success" && (
                  <div className="bts-success" role="status">
                    <div className="bts-success-mark">✓</div>
                    <div>
                      <strong>{ru ? "Запрос получен" : "Request received"}</strong>
                      {reference && <p>{ru ? "Номер запроса" : "Reference"} {reference}</p>}
                      <span>{ru ? "Сохраните номер для дальнейшей переписки." : "Keep this reference for follow-up questions."}</span>
                    </div>
                  </div>
                )}
                {submitState === "error" && (
                  <div className="bts-error" role="alert">
                    {submitMessage || (ru ? "Не удалось отправить запрос. Повторите попытку." : "Could not send the request. Please try again.")}
                  </div>
                )}
              </div>
            </form>
            <div className="bts-after-submit">
              <div className="bts-after-card">
                <strong>{ru ? "1. Проверка заявки" : "1. Requirement Review"}</strong>
                <span>{ru ? "Уточним изделие, количество и место поставки." : "We review product, quantity, destination and selected trade needs."}</span>
              </div>
              <div className="bts-after-card">
                <strong>{ru ? "2. Расчёт стоимости" : "2. Commercial Reply"}</strong>
                <span>{ru ? "Согласуем состав предложения и условия поставки." : "We confirm quotation basis, trade terms and missing information."}</span>
              </div>
              <div className="bts-after-card">
                <strong>{ru ? "3. Упаковка и маркировка" : "3. Customization Check"}</strong>
                <span>{ru ? "Проверим требования к оформлению и документам." : "OEM, packaging, labels and document feasibility are reviewed."}</span>
              </div>
              <div className="bts-after-card">
                <strong>{ru ? "4. План заказа" : "4. Order Plan"}</strong>
                <span>{ru ? "Обсудим сроки производства, отгрузку и подготовку документов." : "You receive the next steps for PI, lead time, shipment and document preparation."}</span>
              </div>
            </div>
          </section>

          <section id="faq" className="bts-faq">
            <div className="bts-kicker">{ru ? "10 / Вопросы и ответы" : "10 / FAQ"}</div>
            <h2>{ru ? "Частые вопросы покупателей" : "Buyer FAQ"}</h2>
            <p className="bts-lead">
              {ru ? "Упаковка, условия поставки, документы и вложения." : "Find answers about packaging, shipping terms, export documents and file attachments."}
            </p>
            {buyerFaq(ru).map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
        </main>

        <aside className="bts-side">
          <div className="bts-navbox">
            <h3>{ru ? "Разделы страницы" : "PAGE NAVIGATION"}</h3>
            <ul className="bts-page-nav">
              {NAV_ITEMS.map(([id, label, labelRu], i) => (
                <li className={active === id ? "active" : ""} key={id}>
                  <a href={`#${id}`}>
                    <span className="bts-num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{ru ? labelRu : label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="bts-request-widget">
            <h4>{ru ? "Ваш запрос" : "Your Request"}</h4>
            <p>{ru ? "При переходе между разделами этой страницы выбранные параметры сохраняются." : "Your choices are saved while you read this page."}</p>
            <div className="bts-widget-line">
              <span>{ru ? "Выбрано опций" : "Selected items"}</span>
              <b>{count}</b>
            </div>
            <div className="bts-widget-line">
              <span>{ru ? "Файлы" : "Files"}</span>
              <b>{files.length}</b>
            </div>
            <a className="bts-btn bts-btn-primary" href="#request">
              {ru ? "Проверить запрос" : "Review Request"}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
