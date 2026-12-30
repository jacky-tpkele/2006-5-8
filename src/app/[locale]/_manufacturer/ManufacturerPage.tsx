import { localizeManufacturer } from "./localize";
import { Link } from "@/i18n/navigation";
import { catalogUploadHref } from "@/lib/catalog-upload";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import { McbQuoteExampleRu } from "./McbQuoteExampleRu";
import { MarketBrief } from "@/components/MarketBrief";
import GuidePhoto from "@/components/technical-guide/GuidePhoto";
import type { ManufacturerData } from "./types";
import { checksRu } from "./checks-ru";
import { purchaseReferences } from "./purchase-reference";
import "./manufacturer.css";

export async function ManufacturerPage({ data: source, locale }: { data: ManufacturerData; locale: string }) {
  const data = localizeManufacturer(source, locale);
  const t = await getTranslations({ locale, namespace: "manufacturer" });
  const ru = locale === "ru";
  const reference = purchaseReferences[data.slug];
  const checklist = ru ? checksRu[data.slug].map(([title, text]) => ({ title, text })) : data.checklist;
  const imageLabel = ru && data.slug === "combiner-box-manufacturer" ? "Пустые корпуса · MS / MF" :
    ru && data.slug === "energy-meter-manufacturer" ? "Серия DDS · кВт·ч" : reference.label;
  const quoteTemplate = data.quoteTemplate?.[ru ? "ru" : "en"] ?? (ru
    ? "Модель и применение: \nНужные характеристики: \nОбразцы и объём партии: \nСтрана поставки: "
    : "Model and application: \nRequired specifications: \nSamples and order quantity: \nDestination country: ");
  const documentTitle = ru ? "Запрос документов на модель" : "Request model documents";

  return (
    <main className="mfr-page">

      {/* ── 1. HERO ──────────────────────────────────────────────── */}
      <section className="mfr-hero">
        <div className="mfr-hero-inner">
          <div className="mfr-hero-left">
            <p className="eyebrow">TPKELE · {ru ? "Оптовые поставки и OEM" : "Wholesale and OEM supply"}</p>
            <h1>{ru ? reference.titleRu : data.heroTitle}</h1>
            <p className="mfr-hero-sub">{reference.question[ru ? 1 : 0]}</p>
            <div className="mfr-hero-cta">
              <InquiryModal
                triggerLabel={t("requestQuote")}
                triggerClassName="btn primary"
                intent="quote"
                initialMessage={quoteTemplate}
                product={source.productLabel}
              />
              <InquiryModal
                triggerLabel={t("sendSpecs")}
                triggerClassName="btn ghost dark"
                intent="specs"
                product={source.productLabel}
              />
            </div>
            <nav className="mfr-jumps" aria-label={ru ? "Разделы страницы" : "On this page"}>
              <a href="#product-scope">{ru ? "Подбор продукции" : "Compare options"} ↓</a>
              <a href="#documents">{ru ? "Документы" : "Documents"} ↓</a>
              <Link href={catalogUploadHref(data.slug)}>{ru ? "Приложить файл" : "Attach a drawing"} →</Link>
            </nav>
          </div>
          <figure className="mfr-example" data-product-silhouette={data.slug}>
            <GuidePhoto photo={ru ? { ...reference.photo, alt: imageLabel } : reference.photo} view="showcase" ru={ru} />
            <figcaption>
              <Link href={reference.href}>{imageLabel} <span aria-hidden="true">→</span></Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {ru && data.slug === "mcb-manufacturer" && <McbQuoteExampleRu />}

      <section className="section mfr-checks" id="buyer-checks">
        <div className="mfr-check-intro">
          <p className="eyebrow">{ru ? "Перед заказом" : "Before you order"}</p>
          <h2>{ru ? "Что проверить перед запросом цены" : data.checklistTitle}</h2>
          {[reference.guide, reference.secondGuide].map(link => link && (
            <Link key={link[0]} href={link[0]}>
              {ru ? link[2] : link[1]} →
            </Link>
          ))}
        </div>
        <div className="mfr-checklist">
          {checklist.map((item, index) => (
            <details key={item.title} open={index === 0}>
              <summary>{item.title}</summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </section>

      {data.slug === "voltage-protector-manufacturer" && <MarketBrief market="gb" ru={ru} />}

      <section className="section mfr-questions" id="buyer-questions"
        aria-label={ru ? "Вопросы по выбору модели" : "Product selection questions"}>
        {reference.buyerQuestions[ru ? "ru" : "en"].map(({ q, a, href, label }) => (
          <article key={href}>
            <h2>{q}</h2>
            <p>{a}</p>
            <Link href={href}>{label} <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </section>

      {/* ── 2. WHY DEDICATED MANUFACTURER ───────────────────────── */}
      <section className="section mfr-section">
        <div className="section-heading">
          <p className="eyebrow">{t("whyItMatters")}</p>
          <h2>{data.whyTitle}</h2>
          <p className="mfr-intro">{data.whyIntro}</p>
        </div>
        <div className="mfr-cards-3">
          {data.whyCards.map((c) => (
            <div className="mfr-card" key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. MANUFACTURER VS TRADER TABLE ─────────────────────── */}
      <section className="mfr-section-wash">
        <div className="section mfr-section">
          <div className="section-heading">
            <p className="eyebrow">{t("vsTrader")}</p>
            <h2>{data.compare.title}</h2>
          </div>
          <div className="mfr-table-wrap">
            <table className="mfr-table">
              <thead>
                <tr>
                  <th>{data.compare.headers[0]}</th>
                  <th>{data.compare.headers[1]}</th>
                </tr>
              </thead>
              <tbody>
                {data.compare.rows.map((row, i) => (
                  <tr key={i}>
                    <td><span className="mfr-td-good">✔</span>{row.left}</td>
                    <td><span className="mfr-td-bad">✗</span>{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 4. PRODUCT SCOPE BY SERIES ───────────────────────────── */}
      <section className="section mfr-section" id="product-scope">
        <div className="section-heading">
          <p className="eyebrow">{t("productScope")}</p>
          <h2>{data.scopeTitle}</h2>
          <p className="mfr-intro">{data.scopeIntro}</p>
        </div>
        <div className="mfr-series-grid">
          {data.series.map((s, i) => (
            <Link href={s.href} className="mfr-series-card" key={`${s.href}-${i}`}>
              <div className="mfr-series-content">
                <strong>{s.label}</strong>
                <span className="mfr-series-meta">{s.meta}</span>
                {s.desc && <p className="mfr-series-desc">{s.desc}</p>}
                <span className="mfr-series-cta">{ru ? "Подробнее" : "View details"} →</span>
              </div>
            </Link>
          ))}
        </div>
        {data.scopeNote && (
          <p className="mfr-scope-note">
            <span className="mfr-note-label">{t("note")}</span>
            {data.scopeNote}
          </p>
        )}
      </section>

      {/* ── 5. WHAT EXPORT BUYERS NEED ───────────────────────────── */}
      <section className="mfr-section-wash">
        <div className="section mfr-section">
          <div className="section-heading">
            <p className="eyebrow">{t("buyerRequirements")}</p>
            <h2>{data.buyerTitle}</h2>
            <p className="mfr-intro">{data.buyerIntro}</p>
          </div>
          <div className="mfr-list-grid">
            {data.buyerBlocks.map((b) => (
              <div className="mfr-list-block" key={b.title}>
                <h3>{b.title}</h3>
                <ul>
                  {b.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. OEM WORKFLOW ──────────────────────────────────────── */}
      <section className="section mfr-section">
        <div className="section-heading">
          <p className="eyebrow">{t("oemWorkflow")}</p>
          <h2>{data.oemTitle}</h2>
          <p className="mfr-intro">{data.oemIntro}</p>
        </div>
        <div className="mfr-cards-3">
          {data.oemCards.map((c) => (
            <div className="mfr-card mfr-card-step" key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. FACTORY CAPABILITY + QC ───────────────────────────── */}
      <section className="mfr-section-wash">
        <div className="section mfr-section">
          <div className="section-heading">
            <p className="eyebrow">{t("factoryQuality")}</p>
            <h2>{data.factoryTitle}</h2>
            <p className="mfr-intro">{data.factoryIntro}</p>
          </div>
          <div className="mfr-list-grid mfr-list-grid-2">
            {data.factoryBlocks.map((b) => (
              <div className="mfr-list-block" key={b.title}>
                <h3>{b.title}</h3>
                <ul>
                  {b.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. DOCUMENTATION TABLE ───────────────────────────────── */}
      <section className="section mfr-section" id="documents">
        <div className="section-heading">
          <p className="eyebrow">{t("documentation")}</p>
          <h2>{data.docsTitle}</h2>
          <p className="mfr-intro">{data.docsIntro}</p>
        </div>
        <div className="mfr-evidence">
          <p>{ru
            ? "Укажите артикул и страну поставки. Уточните, какие чертежи, протоколы испытаний и записи о проверке партии доступны для этой модели."
            : "Include your model code and destination country. Ask which drawings, test reports and batch inspection records cover the quoted version."}</p>
          <InquiryModal
            triggerLabel={documentTitle}
            triggerClassName="btn primary"
            intent="datasheet"
            product={source.productLabel}
            title={documentTitle}
            initialSubject={documentTitle}
            initialMessage={ru
              ? "Какие документы и фотографии доступны для указанного исполнения?\nМодель и параметры: \nСтрана поставки: \nНужные документы: "
              : "Which documents and product photos are available for this version?\nModel and ratings: \nDestination country: \nDocuments needed: "}
          />
        </div>
        <div className="mfr-table-wrap">
          <table className="mfr-table">
            <thead>
              <tr>
                <th>{data.docsTable.headers[0]}</th>
                <th>{data.docsTable.headers[1]}</th>
              </tr>
            </thead>
            <tbody>
              {data.docsTable.rows.map((row, i) => (
                <tr key={i}>
                  <td>{row.left}</td>
                  <td>{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 9. STANDARDS TABLE ───────────────────────────────────── */}
      <section className="mfr-section-wash">
        <div className="section mfr-section">
          <div className="section-heading">
            <p className="eyebrow">{t("standards")}</p>
            <h2>{data.standardsTitle}</h2>
            <p className="mfr-intro">{data.standardsIntro}</p>
          </div>
          <div className="mfr-table-wrap">
            <table className="mfr-table">
              <thead>
                <tr>
                  <th>{data.standardsTable.headers[0]}</th>
                  <th>{data.standardsTable.headers[1]}</th>
                </tr>
              </thead>
              <tbody>
                {data.standardsTable.rows.map((row, i) => (
                  <tr key={i}>
                    <td><strong>{row.left}</strong></td>
                    <td>{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 10. COMMERCIAL POINTS TABLE ──────────────────────────── */}
      <section className="section mfr-section">
        <div className="section-heading">
          <p className="eyebrow">{t("commercial")}</p>
          <h2>{data.commercialTitle}</h2>
          <p className="mfr-intro">{data.commercialIntro}</p>
        </div>
        <div className="mfr-table-wrap">
          <table className="mfr-table">
            <thead>
              <tr>
                <th>{data.commercialTable.headers[0]}</th>
                <th>{data.commercialTable.headers[1]}</th>
              </tr>
            </thead>
            <tbody>
              {data.commercialTable.rows.map((row, i) => (
                <tr key={i}>
                  <td><strong>{row.left}</strong></td>
                  <td>{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 11. FAQ ──────────────────────────────────────────────── */}
      <section className="mfr-section-wash" id="faq">
        <div className="section mfr-section">
          <div className="section-heading">
            <p className="eyebrow">{t("faq")}</p>
            <h2>{data.faqTitle}</h2>
          </div>
          <div className="mfr-faq">
            {data.faq.map((item) => (
              <div className="mfr-faq-item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 12. CTA ──────────────────────────────────────────────── */}
      <section className="section cta-section">
        <div>
          <p className="eyebrow">{t("ctaEyebrow", { category: data.category })}</p>
          <h2>{t("ctaTitle", { product: data.productLabel })}</h2>
        </div>
        <InquiryModal
          triggerLabel={t("requestQuote")}
          triggerClassName="btn primary"
          intent="quote"
          initialMessage={quoteTemplate}
          product={source.productLabel}
        />
      </section>

    </main>
  );
}
