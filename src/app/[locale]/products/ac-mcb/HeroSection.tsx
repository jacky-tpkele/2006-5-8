import { useLocale } from "next-intl";
import { SeriesHero } from "./SeriesHero";
import { InquiryModal } from "@/components/InquiryModal";

export function HeroSection() {
  const ru = useLocale() === "ru";
  return (
    <SeriesHero slug="ac-mcb-2p" alt={ru ? "Двухполюсный модульный автомат TPKELE с общей зелёной рукояткой" : "Two-pole TPKELE miniature circuit breaker with a linked green handle"}>
      <h1>{ru ? "Поставщик модульных автоматов переменного тока" : "AC Miniature Circuit Breaker Supplier"}</h1>
      <p className="cb-hero-subtitle">
        {ru ? "Надёжные автоматы на DIN-рейку для распределительных сетей жилых, коммерческих и промышленных объектов." : "Reliable DIN rail MCBs for residential, commercial, and industrial power distribution systems."}
      </p>
      <div className="cb-hero-params">
        <span className="cb-param-tag">1P / 2P / 3P / 4P</span>
        <span className="cb-param-tag">{ru ? "6–63 А" : "6A – 63A"}</span>
        <span className="cb-param-tag">{ru ? "Характеристики B / C / D" : "B / C / D Curve"}</span>
        <span className="cb-param-tag">{ru ? "230 / 400 В AC" : "AC 230V / 400V"}</span>
      </div>
      <div className="cb-hero-cta">
        <InquiryModal triggerLabel={ru ? "Запросить цену" : "Request a Quote"} triggerClassName="btn primary" intent="quote" product="AC MCB" />
        <InquiryModal triggerLabel={ru ? "Отправить спецификацию" : "Send Your Specifications"} triggerClassName="btn ghost dark" intent="specs" product="AC MCB" />
      </div>
    </SeriesHero>
  );
}
