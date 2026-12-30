import { marketRequestsRu } from "@/data/market-requests.ru";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import MarketAccessAdvisor from "./components/MarketAccessAdvisor";
import { advisorHref, marketRequests, type BuyerMarket } from "@/data/market-requests";
import styles from "@/components/MarketBrief.module.css";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const path = "/resources/market-access-advisor";
  const canonical = localizedPath(path, locale);
  const alternates = { canonical, languages: alternateLanguages(path) };
  if (locale === "ru") {
    const title = "Документы на электрооборудование по странам | TPKELE";
    const description = "Выберите изделие и страну поставки, чтобы подготовить запрос поставщику. Сверьте артикулы, маркировку и протоколы испытаний с импортёром.";
    return {
      title: { absolute: title }, description, alternates,
      openGraph: { title, description, url: canonical, type: "website" },
      keywords: ["международные стандарты", "сертификация электрооборудования", "технические нормы", "соответствие требованиям", "стандарты IEC", "маркировка CE", "регистрация UL", "выход на рынок"],
    };
  }
  return {
    title: { absolute: "Electrical Product Documents by Market | TPKELE" },
    description:
      "Select an electrical product and destination to prepare a supplier document request. Check model numbers, labels and test records with your importer.",
    alternates,
    keywords: [
      "international standards",
      "electrical product certification",
      "technical standards",
      "compliance",
      "IEC standards",
      "CE marking",
      "UL listing",
      "market access",
    ],
  };
}

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function MarketAccessAdvisorPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = locale === "ru";

  return (
    <>
      <MarketAccessAdvisor ru={ru} />
      <section id="market-requests" aria-labelledby="examples-title" className={styles.examples}>
        <h2 id="examples-title">{ru ? "Примеры запросов документов по странам" : "Sample document requests by market"}</h2>
        <div className={styles.grid}>
          {(Object.keys(marketRequests) as BuyerMarket[]).map((key) => {
            const { id, path } = marketRequests[key];
            const item = ru ? marketRequestsRu[key] : marketRequests[key];
            return (
              <article key={key}>
                <h3>{item.market} · {item.label}</h3>
                <p>{item.detail}</p>
                <div className={styles.actions}>
                  <a href={localizedPath(path, locale) + "#" + id}>{ru ? "Посмотреть запрос" : "View " + item.label + " enquiry"} →</a>
                  <a href={localizedPath(advisorHref(key), locale)}>{ru ? "Загрузить пример («" + item.market + "»)" : "Load " + item.market + " example"} ↑</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
