import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { site } from "@/data/site";
import { path, productLines } from "./brief";
import Builder from "./Builder";
import styles from "./rfq.module.css";

type Props = { params: Promise<{ locale: string }> };

function content(ru: boolean) {
  return ru ? {
    title: "Запрос КП на электрооборудование оптом | Образец и бланк",
    description: "Составьте запрос цены на автоматы, УЗИП DC или щиты для инверторов. Примеры для России, Казахстана и Узбекистана. Скачайте бланк CSV без регистрации.",
    heading: "Запрос КП на поставку электрооборудования",
    intro: "Подготовьте запрос коммерческого предложения для поставщика. Укажите модели, количество и место поставки. Скачайте таблицу с колонкой для ответа или проверьте текст перед отправкой в TPKELE.",
    support: "Поддержка закупок",
    steps: [
      ["Что указать, если артикул ещё не выбран?", "Опишите назначение и перенесите параметры из проекта. Попросите предложить артикул с паспортом. Если нужны замены, укажите, какие характеристики менять нельзя."],
      ["Как сравнить две цены на щит?", "Проверьте, совпадают ли перечни аппаратов, включены ли корпус, сборка, внутренняя разводка и испытания. Уточните, за какой участок перевозки отвечает каждая сторона."],
      ["Какие документы запросить на партию?", "Назовите страну и укажите, какие документы запросил ваш заказчик или импортёр. Сверьте модели в документах с артикулами в предложении. Согласуйте язык этикеток и паспортов."],
    ],
  } : {
    title: "Wholesale Electrical Equipment RFQ Template and Examples",
    description: "Prepare a quote request for circuit breakers, DC surge protection or inverter boards. See examples for Russia, Kazakhstan and Uzbekistan. Free CSV, no sign-up.",
    heading: "Wholesale electrical equipment RFQ",
    intro: "Prepare a request for quotation. Add your specifications, quantity and destination. Download a worksheet with a supplier response column or review the draft before sending it to TPKELE.",
    support: "Buyer support",
    steps: [
      ["What if the order code is unknown?", "Describe the application and copy the parameters from your design. Request an order code and data sheet. If alternatives are welcome, note which requirements cannot change."],
      ["How do I compare two board prices?", "Match the device lists and check whether the enclosure, assembly, internal wiring and testing are included. Clarify which delivery leg each party covers."],
      ["Which documents should I request?", "Identify the destination and list the documents requested by your customer or importer. Match the model references to the offered codes. Agree on label and manual languages."],
    ],
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = content(locale === "ru");
  const url = site.url + localizedPath(path, locale);
  return {
    title, description,
    alternates: { canonical: url, languages: alternateLanguages(path) },
    openGraph: { title, description, type: "website", siteName: site.name, url, locale: locale === "ru" ? "ru_RU" : "en_US" },
    twitter: { title, description, card: "summary" },
  };
}

export default async function ElectricalRfqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = locale === "ru";
  const copy = content(ru);
  const url = site.url + localizedPath(path, locale);
  const home = ru ? "Главная" : "Home";
  const support = "/resources/buyer-support";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url, inLanguage: locale, name: copy.heading, description: copy.description,
    publisher: { "@id": site.url + "/#organization" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home, item: site.url + localizedPath("/", locale) },
        { "@type": "ListItem", position: 2, name: copy.support, item: site.url + localizedPath(support, locale) },
        { "@type": "ListItem", position: 3, name: copy.heading, item: url },
      ],
    },
  };
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label={ru ? "Навигация по разделам" : "Breadcrumb"}>
        <Link href="/">{home}</Link><span>/</span><Link href={support}>{copy.support}</Link><span>/</span>
        <span aria-current="page">{ru ? "Запрос КП" : "Request for quotation"}</span>
      </nav>
      <header className={styles.heading}>
        <p className={styles.kicker}>{ru ? "Для закупщиков и сборщиков щитов" : "For procurement teams and panel builders"}</p>
        <h1>{copy.heading}</h1>
        <p className={styles.intro}>{copy.intro}</p>
        <a className={styles.textLink} href="#examples">{ru ? "Россия, Казахстан и Узбекистан · примеры запросов" : "Russia, Kazakhstan and Uzbekistan · examples"} ↓</a>
      </header>
      <Builder ru={ru} />
      <section className={styles.review} aria-labelledby="quote-checks">
        <div>
          <h2 id="quote-checks">{ru ? "Перед отправкой поставщику" : "Before contacting a supplier"}</h2>
          {copy.steps.map(([title, body]) => <details key={title}><summary>{title}</summary><p>{body}</p></details>)}
        </div>
        <aside>
          <h3>{ru ? "Сверить спецификацию" : "Check your specification"}</h3>
          {productLines(ru).map(line => <Link key={line.id} href={line.href}>{line.name} →</Link>)}
        </aside>
      </section>
    </main>
  );
}
