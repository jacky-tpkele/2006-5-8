import GuidePhoto from "@/components/technical-guide/GuidePhoto";
import Link from "next/link";
import type { Guide } from "@/data/guides";
import { getGuideVisual, guideVisuals } from "@/data/guides/images";
import OnThisPage from "@/components/technical-guide/OnThisPage";
import QuickSupportCard from "@/components/technical-guide/QuickSupportCard";
import GuideInquiry from "@/components/technical-guide/GuideInquiry";
import RelatedSidebar from "@/components/technical-guide/RelatedSidebar";
import { NextStep } from "@/components/resources/NextStep";
import { ctaHref, guideCtaItem } from "@/components/box-configurator/ConfiguratorLink";
import "./guide.css";
import "./tpkele-guide.css";

type GuideTemplateProps = {
  guide: Guide;
  ru?: boolean;
};

// Reuse the same framing in the article and the product list.
const ac = guideVisuals["ac-mcb-selection-guide"].cover;
const dc = guideVisuals["dc-mcb-selection-guide"].cover;
const spd = guideVisuals["dc-spd-selection-guide"];
const wifi = guideVisuals["wifi-circuit-breaker-buying-guide"];
const products = {
  ac: { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", photo: ac },
  dc: { name: "DC MCB", href: "/products/dc-mcb", desc: "PV string and combiner box protection", photo: dc },
  dcSpd: { name: "DC SPD", href: "/products/dc-spd", desc: "Surge protection for PV circuits", photo: spd.cover },
  acSpd: { name: "AC SPD", href: "/products/ac-spd", desc: "AC distribution surge protection", photo: spd.detail },
  box: { name: "Combiner Box", href: "/products/combiner-box", desc: "PV string inputs and protection options" },
  rcbo: { name: "1P+N RCBO", href: "/products/1pn-rcbo", desc: "Residual current and overcurrent protection", photo: guideVisuals["rccb-rcbo-selection-guide"].cover },
  ats: { name: "ATS", href: "/products/ats", desc: "Automatic source transfer", photo: guideVisuals["ats-selection-guide"].cover },
  voltage: { name: "Voltage Protector", href: "/products/voltage-protector", desc: "Overvoltage and undervoltage protection", photo: guideVisuals["voltage-protector-selection-guide"].cover },
  meter: { name: "Energy Meter", href: "/products/energy-meter", desc: "DIN rail energy metering", photo: guideVisuals["din-rail-energy-meter-guide"].cover },
  smart1: { name: "18 mm Wi-Fi 1P", href: "/products/wifi-smart-mcb-1p", desc: "Compact single-relay model", photo: wifi.detail },
  smart2: { name: "2P Wi-Fi", href: "/products/wifi-smart-mcb-2p", desc: "Single or dual relay options", photo: wifi.cover },
  leakage: { name: "Wi-Fi earth leakage model", href: "/products/wifi-earthleakage-mcb", desc: "Leakage current and temperature monitoring" },
};
const productLabelsRu: Record<keyof typeof products, [string, string]> = {
  ac: ["Автоматы переменного тока", "Защита электрических цепей зданий и промышленных объектов"],
  dc: ["Автоматы постоянного тока", "Защита цепочек фотомодулей и объединительных щитов"],
  dcSpd: ["УЗИП постоянного тока", "Защита цепей фотомодулей от импульсных перенапряжений"],
  acSpd: ["УЗИП переменного тока", "Защита распределительных сетей от импульсных перенапряжений"],
  box: ["Объединительный щит", "Входы цепочек фотомодулей и варианты защиты"],
  rcbo: ["Дифавтомат 1P+N", "Дифференциальная защита и защита от сверхтока"],
  ats: ["АВР", "Автоматическое переключение между источниками питания"],
  voltage: ["Защита по напряжению", "Защита от повышения и понижения напряжения"],
  meter: ["Счётчик электроэнергии", "Учёт электроэнергии на DIN-рейке"],
  smart1: ["1P с Wi-Fi, 18 мм", "Компактная модель с одним реле"],
  smart2: ["2P с Wi-Fi", "Исполнения с одним или двумя реле"],
  leakage: ["Модель с Wi-Fi и контролем утечки", "Контроль тока утечки и температуры"],
};

const related: Record<string, (keyof typeof products)[]> = {
  "wifi-circuit-breaker-buying-guide": ["smart1", "smart2", "leakage"],
  "dc-mcb-selection-guide": ["dc", "dcSpd", "box"],
  "dc-spd-selection-guide": ["dcSpd", "dc", "acSpd", "box"],
  "ac-mcb-selection-guide": ["ac", "rcbo", "acSpd", "meter"],
  "ats-selection-guide": ["ats", "ac", "acSpd", "meter"],
  "voltage-protector-selection-guide": ["voltage", "acSpd", "ac", "meter"],
  "din-rail-energy-meter-guide": ["meter", "ac", "voltage", "ats"],
  "pv-combiner-box-guide": ["box", "dc", "dcSpd"],
  "dc-isolator-selection-guide": ["dc", "dcSpd", "box"],
  "rccb-rcbo-selection-guide": ["rcbo", "ac", "voltage", "acSpd"],
  "solar-pv-protection-system-guide": ["dc", "dcSpd", "box", "ac"],
};

export default function GuideTemplate({ guide, ru = false }: GuideTemplateProps) {
  const prefix = ru ? "/ru" : "";
  const marketAccessUrl = guide.marketAccessAdvisor?.enabled
    ? `/resources/market-access-advisor?product=${guide.marketAccessAdvisor.product}&application=${guide.marketAccessAdvisor.application}${
        guide.marketAccessAdvisor.market ? `&market=${guide.marketAccessAdvisor.market}` : ""
      }${guide.marketAccessAdvisor.buyer ? `&buyer=${guide.marketAccessAdvisor.buyer}` : ""}`
    : null;

  const configItem = guideCtaItem[guide.slug];
  const configuratorUrl = configItem ? prefix + ctaHref(configItem) : null;

  const visual = getGuideVisual(guide.slug, ru);
  const relatedProducts = related[guide.slug].map(key => {
    if (!ru) return products[key];
    const [name, desc] = productLabelsRu[key];
    return { ...products[key], name, desc };
  });

  return (
    <main className="tpk-guide" lang={ru ? "ru" : undefined}>
      <div className="tpk-guide__container">
        <aside className="tpk-guide__left">
          <OnThisPage ru={ru} items={guide.sections.map((s) => ({ id: s.id, title: s.title }))} />
          <QuickSupportCard ru={ru} product={guide.product} />
        </aside>

        <article className="tpk-guide__article">
          <div className="tpk-guide__breadcrumbs">
            <Link href={ru ? "/ru" : "/"}>{ru ? "Главная" : "Home"}</Link>
            <span>›</span>
            <Link href={prefix + "/resources/technical-guides"}>{ru ? "Технические руководства" : "Technical Guides"}</Link>
            <span>›</span>
            <span>{guide.title}</span>
          </div>

          <section className="tpk-guide__hero">
            <div className="tpk-guide__heroContent">
              <div className="tpk-guide__eyebrow">
                {guide.product} | {guide.application}
              </div>
              <h1>{guide.title}</h1>
              <p className="tpk-guide__intro">{guide.description}</p>
              <a className="tpk-guide__jump" href="#model-details">{visual.heading} ↓</a>
            </div>
            <figure className="tpk-guide__cover">
              <GuidePhoto ru={ru} photo={visual.cover} view="cover" />
              <figcaption><Link href={prefix + visual.href}>{visual.label} →</Link></figcaption>
            </figure>
          </section>

          <details className="tpk-guide__contents">
            <summary>{ru ? "Содержание" : "In this guide"}</summary>
            {guide.sections.map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
          </details>

          {guide.sections.map((section, index) => (
            <section id={section.id} key={section.id} className="tpk-guide__section">
              <h2>{index + 1}. {section.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: section.content }} />
              {section.id === visual.section && (
                <figure id="model-details" className="tpk-guide__detail">
                  <GuidePhoto ru={ru} photo={visual.detail} view="detail" />
                  <figcaption>
                    <h3>{visual.heading}</h3>
                    <dl>
                      {visual.notes.map(([term, note]) => (
                        <div key={term}><dt>{term}</dt><dd>{note}</dd></div>
                      ))}
                    </dl>
                    <Link href={prefix + visual.link}>{visual.action} →</Link>
                  </figcaption>
                </figure>
              )}
              <GuideInquiry ru={ru} section={section.id} product={guide.product} />
            </section>
          ))}

          {configuratorUrl && (
            <section className="tpk-guide__advisorBlock" style={{ marginBottom: 18 }}>
              <div>
                <h2>{ru ? "Нужен щит в сборе?" : "Need it pre-assembled in a box?"}</h2>
                <p>{ru ? "Выберите корпус, компоненты и количество в онлайн-конфигураторе. Инженер TPKELE проверит комплектацию перед расчётом цены." : "Use the online configurator to pick the enclosure, components and quantity. A TPKELE engineer checks the configuration before quoting."}</p>
              </div>
              <Link href={configuratorUrl} className="tpk-guide__button">
                {ru ? "Подобрать щит" : "Configure a Box Online"}
              </Link>
            </section>
          )}

          {guide.relatedReading && guide.relatedReading.length > 0 && (
            <section className="tpk-guide__section">
              <h2>{ru ? "Читайте также" : "Related Reading"}</h2>
              <div className="tpk-guide__relatedReading">
                {guide.relatedReading.map((item) => (
                  <Link key={item.href} href={item.href} className="tpk-guide__relatedCard">
                    {item.meta ? <span className="tpk-guide__relatedMeta">{item.meta}</span> : null}
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                    <span className="tpk-guide__relatedCta">{ru ? "Читать руководство →" : "Read the guide →"}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <NextStep
            title={ru ? "Материалы для проекта" : "Project resources"}
            description={ru ? "Проверьте местные требования или отправьте спецификацию для расчёта цены." : "Check local requirements or send your specifications for a quote."}
            actions={ru ? [
              {
                title: "Доступ на рынок",
                href: prefix + (marketAccessUrl || "/resources/market-access-advisor"),
                description: "Уточните, какие документы нужны для поставки в вашу страну.",
              },
              {
                title: "База стандартов",
                href: "/ru/resources/standards-database",
                description: "Найдите стандарт IEC или UL, указанный в спецификации.",
              },
              {
                title: "Решения по применению",
                href: "/ru/resources/application-solutions",
                description: "Сравните типовые компоновки и оборудование для разных задач.",
              },
              {
                title: "Запросить цену",
                href: "/ru/resources/buyer-support#upload",
                description: "Пришлите чертёж, фото маркировки или спецификацию с количеством.",
              },
            ] : [
              {
                title: "Market Access Advisor",
                href: marketAccessUrl || "/resources/market-access-advisor",
                description: "Check document requirements for your destination country.",
              },
              {
                title: "Standards Database",
                href: "/resources/standards-database",
                description: "Find the IEC or UL reference listed on a specification.",
              },
              {
                title: "Application Solutions",
                href: "/resources/application-solutions",
                description: "Compare typical layouts and equipment by application.",
              },
            ]}
          />
        </article>

        <aside className="tpk-guide__right">
          <RelatedSidebar ru={ru} items={relatedProducts} />
          <div className="tpk-guide__sidebarCard">
            <h3>{ru ? "Требования к экспорту" : "Export Requirements?"}</h3>
            <p>{ru ? "Проверьте стандарты, требования к сертификации и документы для вашего рынка." : "Check standards, certification and required documents for your target market."}</p>
            <Link href={prefix + (marketAccessUrl || "/resources/market-access-advisor")} className="tpk-guide__button tpk-guide__button--full">
              {ru ? "Проверить требования" : "Open Market Access Advisor"}
            </Link>
          </div>
          {configuratorUrl && (
            <div className="tpk-guide__sidebarCard">
              <h3>{ru ? "Конфигуратор щитов" : "Box Configurator"}</h3>
              <p>{ru ? "Соберите щит переменного или постоянного тока из этих компонентов за 3 шага." : "Build an AC / DC distribution box with these components in 3 steps."}</p>
              <Link href={configuratorUrl} className="tpk-guide__button tpk-guide__button--full" style={{ marginTop: 16 }}>
                {ru ? "Подобрать комплектацию" : "Start Configuring"}
              </Link>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
