import { Link } from "@/i18n/navigation";
import { applicationsFor } from "./data";

export function ApplicationsSection({ ru }: { ru: boolean }) {
  return (
    <section className="section">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Применение" : "Applications"}</p>
        <h2>{ru ? "Что указать в запросе на DC MCB" : "What to include in a DC MCB inquiry"}</h2>
      </div>
      <div className="features-grid">
        {applicationsFor(ru).map((app) => (
          <div className="feature-card" key={app.title}>
            <h3>{app.title}</h3>
            <p>{app.description}</p>
            <Link href={app.link.href} className="text-link">
              {app.link.label} →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
