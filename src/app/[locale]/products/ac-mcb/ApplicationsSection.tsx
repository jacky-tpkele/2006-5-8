import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { applications as enRows } from "./data";
import { applications as ruRows } from "./data.ru";

export function ApplicationsSection() {
  const ru = useLocale() === "ru";
  const applications = ru ? ruRows : enRows;
  return (
    <section className="section">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Применение" : "Applications"}</p>
        <h2>{ru ? "Где применяют модульные автоматы переменного тока" : "Where AC MCBs Are Used"}</h2>
      </div>
      <div className="features-grid">
        {applications.map((app) => (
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
