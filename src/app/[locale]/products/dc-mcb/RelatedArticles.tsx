import { Link } from "@/i18n/navigation";

export function RelatedArticles({ ru }: { ru: boolean }) {
  const articles = [
    {
      href: "/guides/dc-mcb-selection-guide",
      title: ru ? "Выбор DC MCB для солнечных систем и накопителей" : "DC MCB selection guide for solar and storage",
      description: ru
        ? "Сравните DC MCB и DC MCCB и подготовьте технические данные для запроса цены."
        : "Compare miniature and molded case breakers and prepare a parts list for a quotation.",
    },
    {
      href: "/blog/complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips",
      title: ru ? "Как работает автомат постоянного тока" : "How a DC circuit breaker works",
      description: ru
        ? "Принцип отключения постоянного тока и основные параметры автомата."
        : "Learn how a breaker interrupts a DC circuit and which ratings to look for on the datasheet.",
    },
    {
      href: "/blog/how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems",
      title: ru ? "Автоматы для солнечных панелей и аккумуляторов" : "Choosing a DC breaker for solar PV and batteries",
      description: ru
        ? "Какие данные о напряжении, токе и полюсах нужны для разных участков цепи."
        : "Review voltage, current and pole arrangements for PV strings and battery circuits.",
    },
  ];

  return (
    <section className="section muted">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Материалы на английском языке" : "Related reading"}</p>
        <h2>{ru ? "Руководства и статьи о DC MCB" : "DC MCB guides and articles"}</h2>
      </div>
      <div className="features-grid">
        {articles.map((a) => (
          <Link href={a.href} className="feature-card" key={a.href} style={{ textDecoration: "none" }}>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <span className="text-link">{ru ? "Читать" : "Read more"} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
