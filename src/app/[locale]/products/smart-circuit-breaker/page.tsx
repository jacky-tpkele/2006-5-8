import type { Metadata } from "next";
import { ConfiguratorCta } from "@/components/box-configurator/ConfiguratorLink";
import { InquiryModal } from "@/components/InquiryModal";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { CompanySection } from "@/app/[locale]/products/ac-mcb/CompanySection";
import { BeyondSection } from "@/app/[locale]/products/ac-mcb/BeyondSection";
import { HeroSection } from "./HeroSection";
import { ProductsGrid } from "./ProductsGrid";
import { FeaturesGrid } from "./FeaturesGrid";
import { ApplicationsSection } from "./ApplicationsSection";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "ru" ? "Производитель автоматов Wi-Fi | Образцы OEM" : "Wi-Fi Circuit Breaker Manufacturer | OEM Samples",
    description: locale === "ru"
      ? "Сравните модели Wi-Fi 1P и 2P с Tuya Smart. Запросите цены на образцы и партии OEM, схемы клемм и таблицу сравнения предложений для США."
      : "Compare 1P and 2P Tuya smart breakers. Get OEM sample and bulk pricing, terminal drawings and a free US supplier quote comparison sheet.",
    alternates: {
      canonical: localizedPath("/products/smart-circuit-breaker", locale),
      languages: alternateLanguages("/products/smart-circuit-breaker"),
    },
    keywords: [
      "Smart circuit breaker manufacturer",
      "WiFi circuit breaker",
      "IoT MCB",
      "Remote control circuit breaker",
      "Smart MCB app control",
      "Tuya smart circuit breaker",
      "WiFi MCB manufacturer",
      "Smart home circuit breaker",
      "Energy monitoring breaker",
      "App controlled MCB"
    ],
  };
}

export default async function SmartMcbPage({ params }: PageProps) {
  const { locale } = await params;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: locale === "ru" ? "Автоматы Wi-Fi на DIN-рейку" : "Smart Wi-Fi Circuit Breakers",
    description: locale === "ru"
      ? "Сравните ширину корпуса, варианты реле и функции учёта перед заказом образца OEM."
      : "Compare DIN rail widths, relay options and energy monitoring for a Wi-Fi breaker OEM order.",
    url: `https://www.tpkele.com${localizedPath("/products/smart-circuit-breaker", locale)}`,
    inLanguage: locale,
  };

  const companyIntros = [
    "TPKELE combines traditional circuit breaker manufacturing expertise with IoT innovation. Our Smart Wi-Fi MCB series brings remote control and real-time monitoring to low-voltage distribution.",
    "For a private-label order, ask us to match the Tuya Smart app screens, terminal drawing and packaging proof to the sample you approve.",
  ];

  const companyHighlights = [
    "Tuya Smart app control and kWh monitoring",
    "Real-time electrical parameter monitoring via app",
    "Timer schedules and app controls",
    "Ask for documentation for your model and destination",
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <ProductsGrid />
      <FeaturesGrid />
      <ApplicationsSection />
      <CompanySection
        title="Your Smart Protection Partner"
        intros={companyIntros}
        highlights={companyHighlights}
        ctaProduct="Smart Wi-Fi MCB"
      />
      <BeyondSection locale={locale} />
      <section className="section cta-section">
        <div>
          <p className="eyebrow">Ready to upgrade to smart protection?</p>
          <h2>Request a Quote for Smart Wi-Fi MCB</h2>
        </div>
        <InquiryModal triggerLabel="Get Quote" triggerClassName="btn primary" intent="quote" product="Smart Wi-Fi MCB" />
      </section>
      <ConfiguratorCta locale={locale} item="smart-mcb" />
    </main>
  );
}
