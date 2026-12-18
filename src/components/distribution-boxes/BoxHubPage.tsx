import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { InquiryModal } from "@/components/InquiryModal";
import { site } from "@/data/site";
import { boxLocale, boxTypes, hubContent } from "@/data/distribution-boxes";
import { localizedPath } from "@/lib/locale-path";
import { ui } from "./BoxTypePage";
import styles from "./boxes.module.css";
import { ConfiguratorLink } from "@/components/box-configurator/ConfiguratorLink";

export function getBoxHubContent(locale: string) {
  const lang = boxLocale(locale);
  const h = hubContent[lang];
  return lang === "ru" ? {
    ...h,
    seoTitle: "Распределительные щиты на заказ по вашей схеме",
    seoDescription: "Сравните щиты для солнечных панелей, аккумуляторов и выходов инверторов, а также щиты АВР. Пришлите однолинейную схему или перечень линий для расчёта цены.",
    hero: "Щиты для солнечных станций и накопителей энергии",
    intro: "Укажите, что подключается ко входам и выходам каждого щита. Если однолинейная схема ещё не готова, начните с моделей оборудования, напряжения и количества линий.",
    typesTitle: "Какой щит нужен на каждом участке схемы?",
    upload: "Прикрепить схему",
    quoteTemplate: "Тип и количество щитов: \nВводы и отходящие линии: \nНапряжение и модели оборудования: \nСтрана поставки: ",
  } : {
    ...h,
    seoTitle: "Custom Power Distribution Box Manufacturer",
    seoDescription: "Compare PV combiners, battery DC boxes, AC distribution panels and ATS panels. Request pricing with a single-line diagram or a list of circuits and quantities.",
    eyebrow: "Built to your single-line diagram",
    hero: "Custom Power Distribution Boxes for Solar and Battery Storage",
    intro: "Tell us what feeds each box and which circuits it supplies. If your drawing is still in progress, start with the equipment models, supply voltage and number of incoming and outgoing circuits.",
    typesTitle: "Which box belongs on your drawing?",
    upload: "Attach a drawing",
    quoteTemplate: "Box type and quantity: \nIncoming and outgoing circuits: \nVoltage and equipment models: \nDestination country: ",
  };
}

export function BoxHubPage({ locale }: { locale: string }) {
  const lang = boxLocale(locale);
  const ru = lang === "ru";
  const h = getBoxHubContent(locale);
  const t = ui[lang];
  const pageUrl = (path: string) => site.url + localizedPath(path, lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: h.seoTitle,
    description: h.seoDescription,
    url: pageUrl("/products/distribution-boxes"),
    inLanguage: lang,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home, item: pageUrl("/") },
        { "@type": "ListItem", position: 2, name: t.products, item: pageUrl("/products") },
        { "@type": "ListItem", position: 3, name: t.hub, item: pageUrl("/products/distribution-boxes") },
      ],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="slim-breadcrumb" aria-label={ru ? "Навигационная цепочка" : "Breadcrumb"}>
        <Link href="/">{t.home}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{t.products}</Link>
        <span aria-hidden="true">/</span>
        <span className="current">{t.hub}</span>
      </nav>

      <section className={`section ${styles.hero}`}>
        <div>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1>{h.hero}</h1>
          <p className="detail-copy">{h.intro}</p>
          <div className="button-row">
            <InquiryModal triggerLabel={t.quote} triggerClassName="btn primary" product={t.hub} intent="quote" initialMessage={h.quoteTemplate} />
            <Link className="btn ghost dark" href="/resources/buyer-support#upload">{h.upload}</Link>
            <ConfiguratorLink locale={locale} />
          </div>
        </div>
        <div>
          <div className={styles.heroImage}>
            <Image src="/assets/projects/mongolia-layout-1.webp" alt={h.mongoliaCase} width={560} height={260} priority />
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="sub-section-title">{h.typesTitle}</h2>
        <div className={styles.cardGrid}>
          <Link className={styles.card} href="/products/combiner-box">
            <h3>{h.pvCombinerLabel}</h3>
            <p>{h.pvCombinerSummary}</p>
            <span className={styles.cardLink}>→</span>
          </Link>
          {boxTypes.map((b) => (
            <Link className={styles.card} href={`/products/${b.slug}`} key={b.slug}>
              <h3>{b.content[lang].label}</h3>
              <p>{b.content[lang].summary}</p>
              <span className={styles.cardLink}>→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="inline-cta-card">
          <p>{lang === "ru" ? "Нужен только пустой корпус? Пластиковые IP65 / IP50 и металлические щиты PZ30, от 2 до 60 модулей." : "Only need the empty box? Plastic IP65 / IP50 and PZ30 metal enclosures, 2 to 60 ways."}</p>
          <Link className="btn primary" href="/products/enclosures">{lang === "ru" ? "Корпуса щитов →" : "View enclosures →"}</Link>
        </div>
      </section>

      <section className="section">
        <h2 className="sub-section-title">{h.processTitle}</h2>
        <div className={styles.steps}>
          {h.process.map((s, i) => (
            <div className={styles.step} key={s.title}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="sub-section-title">{h.checklistTitle}</h2>
        <ul className={styles.checklist}>
          {h.checklist.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className={styles.pillRow}>
          <Link className={styles.pill} href="/guides/solar-pv-protection-system-guide#distribution-box-rfq">
            {ru ? "Данные для расчёта щита (EN)" : "Custom distribution box RFQ checklist"} →
          </Link>
          <Link className={styles.pill} href="/guides/pv-combiner-box-guide#combiner-box-rfq">
            {ru ? "Пример запроса на щит для солнечных панелей (EN)" : "PV combiner box quote example"} →
          </Link>
        </div>
      </section>

      <section className="section">
        <h2 className="sub-section-title">{h.casesTitle}</h2>
        <div className={styles.caseList}>
          <Link className={styles.caseItem} href="/projects/mongolia-ulaanbaatar-battery-storage">
            {h.mongoliaCase}
            <span>{t.caseLink}</span>
          </Link>
          <Link className={styles.caseItem} href="/projects/zimbabwe-sirdc-solar-project">
            {h.zimbabweCase}
            <span>{ru ? "Смотреть закупочную спецификацию" : "View procurement brief"} →</span>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className={styles.ctaBox}>
          <h2>{t.ctaTitle}</h2>
          <p>{ru ? "Отправьте схему и спецификацию через форму или по адресу " : "Send your drawing and parts list through the form or email them to "}<a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <div className="button-row">
            <Link className="btn primary" href="/resources/buyer-support#upload">{h.upload}</Link>
            <InquiryModal triggerLabel={t.technical} triggerClassName="btn ghost dark" product={t.hub} intent="technical" title={t.technical} />
          </div>
        </div>
      </section>
    </main>
  );
}
