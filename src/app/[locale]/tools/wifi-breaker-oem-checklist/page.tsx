import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { localizedPath, alternateLanguages } from "@/lib/locale-path";
import { organizationSchema } from "@/lib/search-metadata";
import { checklistPath } from "./checklist";
import { SampleReview } from "./SampleReview";
import styles from "./checklist.module.css";

type Props = { params: Promise<{ locale: string }> };

function pageCopy(ru: boolean) {
  return ru ? {
    title: "Чек-лист OEM для автоматов Wi-Fi | Образец и первая партия",
    heading: "Проверка партии автоматов Wi‑Fi по образцу",
    description: "Сравните маркировку, исполнение реле, приложение и упаковку с согласованным образцом. Скачайте таблицу CSV или распечатайте её без регистрации.",
  } : {
    title: "Wi-Fi Circuit Breaker OEM Checklist | Sample & First Shipment",
    heading: "Wi-Fi circuit breaker OEM checklist",
    description: "Compare a private label Wi-Fi breaker shipment with the approved sample. Check model revisions, app records and packaging. Download a CSV or print without signing in.",
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = pageCopy(locale === "ru");
  const canonical = localizedPath(checklistPath, locale);
  return {
    title, description,
    alternates: { canonical, languages: alternateLanguages(checklistPath) },
    openGraph: { title, description, url: canonical, type: "website", locale: locale === "ru" ? "ru_RU" : "en_US" },
  };
}

export default async function ChecklistPage({ params }: Props) {
  const { locale } = await params;
  const ru = locale === "ru";
  const { heading, description } = pageCopy(ru);
  const url = new URL(localizedPath(checklistPath, locale), organizationSchema.url).href;
  const schema = {
    "@context": "https://schema.org", "@type": "WebPage",
    name: heading, url, inLanguage: locale, description,
    publisher: { "@id": organizationSchema["@id"] },
  };
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className={styles.container}>
        <nav className={styles.trail} aria-label={ru ? "Навигация" : "Breadcrumb"}>
          <Link href="/">{ru ? "Главная" : "Home"}</Link><span aria-hidden="true">/</span>
          <Link href="/products/smart-circuit-breaker">{ru ? "Автоматы Wi-Fi" : "Wi-Fi circuit breakers"}</Link>
        </nav>
        <p className={styles.eyebrow}>{ru ? "TPKELE · Закупки для дистрибьюторов" : "TPKELE · Distributor tools"}</p>
        <h1>{heading}</h1>
        <p className={styles.lead}>{ru
          ? "Сопоставьте первую партию с утверждённым образцом. Например, при одинаковой ширине корпуса 2P число реле может отличаться. Сверьте код заказа и схему клемм."
          : "Compare your first shipment with the approved sample. For example, two 2P units can share a housing but use different relays. Check the order code and terminal drawing together."}</p>
        <SampleReview ru={ru} />
        <p className={styles.footnote}>{ru
          ? "Лист предназначен для сверки заказа. Подтверждение характеристик и соответствия требованиям рынка оформляется отдельно."
          : "Use this record for purchasing. Check performance and market compliance separately against the documents for the exact model."}</p>
        <p className={styles.source}>{url}</p>
        <div className={styles.links}>
          <Link href="/products/smart-circuit-breaker#us-wifi-sample">{ru ? "Сравнить предложения для США" : "US supplier quote sheet"} →</Link>
          <Link href="/products/category/mcb/smart-circuit-breaker">{ru ? "Сравнить три исполнения" : "Compare the three models"} →</Link>
          <a href={ru ? "/ru/guides/wifi-circuit-breaker-buying-guide#sample-request" : "/guides/wifi-circuit-breaker-buying-guide#sample-request"}>{ru ? "Руководство по закупке" : "Wi-Fi breaker buying guide"} →</a>
        </div>
      </div>
    </main>
  );
}
