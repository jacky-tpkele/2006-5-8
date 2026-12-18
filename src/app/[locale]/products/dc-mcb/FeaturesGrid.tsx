import { featuresFor } from "./data";

export function FeaturesGrid({ ru }: { ru: boolean }) {
  return (
    <section className="section muted">
      <div className="section-heading centered">
        <h2>{ru ? "Что проверить перед заказом DC MCB" : "What to check before ordering a DC MCB"}</h2>
      </div>
      <div className="cb-feat-grid">
        {featuresFor(ru).map((f, i) => (
          <article className="cb-feat-card" key={f.title}>
            <div className="cb-feat-body">
              <span aria-hidden="true" style={{ color: "#08784f", fontWeight: 800, display: "block", marginBottom: 12 }}>0{i + 1}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
