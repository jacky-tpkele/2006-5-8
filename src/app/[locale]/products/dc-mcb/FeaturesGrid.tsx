import Image from "next/image";
import { featuresFor } from "./data";

export function FeaturesGrid({ ru }: { ru: boolean }) {
  return (
    <section className="section muted">
      <div className="section-heading centered">
        <h2>{ru ? "Что проверить перед заказом DC MCB" : "What to check before ordering a DC MCB"}</h2>
      </div>
      <div className="cb-feat-grid">
        {featuresFor(ru).map((f) => (
          <article className="cb-feat-card" key={f.title}>
            <div className="cb-feat-media">
              <Image src={f.image} alt={f.title} width={360} height={240} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px" />
            </div>
            <div className="cb-feat-body">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
