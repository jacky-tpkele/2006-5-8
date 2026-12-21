import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import MarketAccessAdvisor from "./components/MarketAccessAdvisor";
import { advisorHref, marketRequests, type BuyerMarket } from "@/data/market-requests";
import styles from "@/components/MarketBrief.module.css";

export const metadata: Metadata = {
  title: { absolute: "Electrical Product Documents by Market | TPKELE" },
  description:
    "Select an electrical product and destination to prepare a supplier document request. Check model numbers, labels and test records with your importer.",
  alternates: { canonical: "/resources/market-access-advisor" },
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

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function MarketAccessAdvisorPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <MarketAccessAdvisor />
      <section id="market-requests" aria-labelledby="examples-title" className={styles.examples}>
        <h2 id="examples-title">Sample document requests by market</h2>
        <div className={styles.grid}>
          {(Object.keys(marketRequests) as BuyerMarket[]).map((key) => {
            const item = marketRequests[key];
            return (
              <article key={key}>
                <h3>{item.market} · {item.label}</h3>
                <p>{item.detail}</p>
                <div className={styles.actions}>
                  <a href={item.path + "#" + item.id}>View {item.label} enquiry →</a>
                  <a href={advisorHref(key)}>Load {item.market} example ↑</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
