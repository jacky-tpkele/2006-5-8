import { articles as ruArticles } from "./data.ru";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { acRatingArticle } from "@/data/product-discovery";

const enArticles = [
  {
    href: "/guides/ac-mcb-selection-guide",
    title: "AC MCB Selection Guide",
    description:
      "Step-by-step guide covering rated current, breaking capacity, trip curve, and pole configuration for residential and commercial installations.",
  },
  {
    href: "/blog/smart-circuit-breaker-vs-traditional-breaker",
    title: "Smart Circuit Breaker vs Traditional MCB",
    description:
      "Compare smart Wi-Fi switches and traditional AC MCBs on protection, remote control, energy monitoring, and safety standards.",
  },
  {
    href: acRatingArticle,
    title: "MCB Ratings and B, C, D Trip Curves",
    description:
      "Learn what the letters and numbers on an AC breaker label mean before requesting a datasheet.",
  },
];

export function RelatedArticles() {
  const ru = useLocale() === "ru";
  const articles = ru ? enArticles.map((article, i) => ({ ...article, ...ruArticles[i] })) : enArticles;
  return (
    <section className="section muted">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Читайте также" : "Related Reading"}</p>
        <h2>{ru ? "Руководства и статьи о модульных автоматах переменного тока" : "AC MCB Guides & Articles"}</h2>
      </div>
      <div className="features-grid">
        {articles.map((a) => (
          <Link href={a.href} className="feature-card" key={a.href} style={{ textDecoration: "none" }}>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <span className="text-link">{ru ? "Читать статью →" : "Read article →"}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
