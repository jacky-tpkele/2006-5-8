import Image from "next/image";
import { InquiryModal } from "@/components/InquiryModal";

export function HeroSection() {
  return (
    <section className="cb-hero">
      <Image
        src="/assets/landing/circuit-breakers/factory-1.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="cb-hero-bg"
        aria-hidden
      />
      <div className="cb-hero-inner">
        <div className="cb-hero-content">
          <h1>Smart Wi-Fi Circuit Breaker Manufacturer</h1>
          <p className="cb-hero-subtitle">
            Compare 18 mm and 2P DIN rail models with Tuya Smart control and kWh monitoring. Request an OEM sample, terminal drawing and app screens for your market.
          </p>
          <div className="cb-hero-params">
            <span className="cb-param-tag">WiFi Remote Control</span>
            <span className="cb-param-tag">Real-time Monitoring</span>
            <span className="cb-param-tag">Energy Metering</span>
            <span className="cb-param-tag">Tuya Smart Ecosystem</span>
          </div>
          <div className="cb-hero-cta">
            <InquiryModal triggerLabel="Request a Quote" triggerClassName="btn primary" intent="quote" product="Smart Wi-Fi MCB" />
            <InquiryModal triggerLabel="Send Your Specifications" triggerClassName="btn ghost dark" intent="specs" product="Smart Wi-Fi MCB" />
          </div>
        </div>
      </div>
    </section>
  );
}
