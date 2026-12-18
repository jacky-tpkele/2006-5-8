import { SeriesHero } from "../ac-mcb/SeriesHero";
import { InquiryModal } from "@/components/InquiryModal";

export function HeroSection({ locale = "en" }: { locale?: string }) {
  const ru = locale === "ru";
  return (
    <SeriesHero slug="dc-mcb-3p" alt={ru ? "Трёхполюсный автомат постоянного тока TPKELE" : "Three-pole TPKELE DC miniature circuit breaker"}>
      <h1>{ru ? "Автоматы DC MCB для солнечных систем и аккумуляторов" : "DC MCB for solar PV and battery storage"}</h1>
      <p className="cb-hero-subtitle">
        {ru ? "Сравните исполнения по числу полюсов. Запросите номинальное напряжение и схему подключения для выбранной модели."
          : "Compare DIN rail DC miniature circuit breakers by pole count. Request the rated DC voltage and wiring diagram for the exact model you need."}
      </p>
      <div className="cb-hero-params">
        <span className="cb-param-tag">1P / 2P / 3P / 4P</span>
        <span className="cb-param-tag">{ru ? "Монтаж на DIN-рейку" : "DIN rail mounting"}</span>
      </div>
      <div className="cb-hero-cta">
        <InquiryModal triggerLabel={ru ? "Запросить цену" : "Request a quote"} triggerClassName="btn primary" intent="quote" product="DC MCB" />
        <a href="#dc-models" className="btn ghost dark">{ru ? "Сравнить модели" : "Compare models"}</a>
      </div>
    </SeriesHero>
  );
}
