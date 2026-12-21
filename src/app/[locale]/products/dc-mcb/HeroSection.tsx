import { dcMcbQuote } from "./quote";
import { SeriesHero } from "../ac-mcb/SeriesHero";
import { InquiryModal } from "@/components/InquiryModal";

export function HeroSection({ locale = "en" }: { locale?: string }) {
  const ru = locale === "ru";
  return (
    <SeriesHero slug="dc-mcb-3p" alt={ru ? "Трёхполюсный автомат постоянного тока TPKELE" : "Three-pole TPKELE DC miniature circuit breaker"}>
      <h1>{ru ? "Автоматы DC MCB для солнечных систем и аккумуляторов" : "DC MCB for solar PV and battery storage"}</h1>
      <p className="cb-hero-subtitle">
        {ru ? "Сравните автоматы для DIN-рейки по числу полюсов. Пришлите список позиций с указанием цепи и количества. Запросите цену, код заказа и схему подключения для каждой модели."
          : "Compare DIN rail DC miniature circuit breakers by pole count. Send a list of circuits and quantities to request pricing, order codes and wiring diagrams for each model."}
      </p>
      <div className="cb-hero-params">
        <span className="cb-param-tag">1P / 2P / 3P / 4P</span>
        <span className="cb-param-tag">{ru ? "Монтаж на DIN-рейку" : "DIN rail mounting"}</span>
      </div>
      <div className="cb-hero-cta">
        <InquiryModal triggerLabel={ru ? "Запросить цену" : "Request a quote"} triggerClassName="btn primary" {...dcMcbQuote(ru)} />
        <a href="#dc-models" className="btn ghost dark">{ru ? "Сравнить модели" : "Compare models"}</a>
      </div>
    </SeriesHero>
  );
}
