import { articles as ruArticles } from "./data.ru";
import { Link } from "@/i18n/navigation";

const enArticles = [
  {
    href: "/blog/understanding-spd-surge",
    title: "Understanding SPD: Protection Against Surge",
    description:
      "How surge protective devices work, where to install Type 1/Type 2/Type 1+2 SPDs, and how to compare AC SPD vs DC SPD specs.",
  },
  {
    href: "/guides/solar-pv-protection-system-guide",
    title: "Solar PV Protection System Guide",
    description:
      "How AC SPDs, DC SPDs, DC MCBs, and combiner boxes coordinate to protect a complete solar installation from string to grid.",
  },
  {
    href: "/blog/solar-combiner-box-safety",
    title: "Solar Combiner Box: The Key to PV System Safety",
    description:
      "What goes inside a PV combiner box — including DC SPD coordination with AC SPDs on the inverter output side.",
  },
];

export function RelatedArticles({ ru = false }: { ru?: boolean }) {
  const articles = ru ? enArticles.map((article, i) => ({ ...article, ...ruArticles[i] })) : enArticles;
  return (
    <section className="section muted">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Читайте также" : "Related Reading"}</p>
        <h2>{ru ? "Руководства и статьи об УЗИП переменного тока" : "AC SPD Guides & Articles"}</h2>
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
