import type { Metadata } from "next";
import { ConfiguratorCta } from "@/components/box-configurator/ConfiguratorLink";
import { InquiryModal } from "@/components/InquiryModal";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { CompanySection } from "@/app/[locale]/products/ac-mcb/CompanySection";
import { BeyondSection } from "@/app/[locale]/products/ac-mcb/BeyondSection";
import { HeroSection } from "./HeroSection";
import { OptionsGrid } from "./OptionsGrid";
import { FeaturesGrid } from "./FeaturesGrid";
import { SpecsSection } from "./SpecsSection";
import { SensitivitySection } from "./SensitivitySection";
import { site } from "@/data/site";

type PageProps = { params: Promise<{ locale: string }> };

function productOverview(locale: string) {
  return locale === "ru"
    ? {
        title: "Дифавтомат типа A 1P+N для Австралии и Новой Зеландии",
        description: "Сравните дифавтоматы типов A и AC. Уточните характеристики модели 1P+N шириной 18 мм и узнайте, какие документы можно получить для вашего рынка.",
      }
    : {
        title: "1P+N Type A RCBO for Australia & New Zealand | 18mm",
        description: "Compare Type A and Type AC RCBOs, review 1P+N 18mm specifications and ask which datasheets and test reports cover your model for Australia or New Zealand.",
      };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = productOverview(locale);

  return {
    title,
    description,
    keywords: [
      "RCBO Australia",
      "RCBO New Zealand",
      "AS/NZS 61009.1 RCBO",
      "IEC 61009-1 RCBO",
      "RCM RCBO",
      "1P+N RCBO",
      "18mm RCBO",
      "Type A RCBO",
      "30mA RCBO",
      "RCBO manufacturer Australia",
      "switchboard RCBO",
      "RCBO supplier",
    ],
    alternates: {
      canonical: localizedPath("/products/rcbo-australia-new-zealand", locale),
      languages: alternateLanguages("/products/rcbo-australia-new-zealand"),
    },
    openGraph: {
      title,
      description,
      url: `${site.url}${localizedPath("/products/rcbo-australia-new-zealand", locale)}`,
      type: "website",
    },
  };
}

export default async function RcboAuNzPage({ params }: PageProps) {
  const { locale } = await params;
  const { title, description } = productOverview(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${site.url}${localizedPath("/products/rcbo-australia-new-zealand", locale)}`,
  };

  const companyIntros = [
    "Based in Wenzhou — China's electrical manufacturing capital — TPKELE specializes in low-voltage protection components for global distribution markets. Our RCBO production line serves electrical wholesalers, switchboard builders, and private-label brands in Australia, New Zealand, Europe, and beyond.",
    "Every RCBO batch undergoes 100% functional testing including residual current trip verification, overload trip testing, and short-circuit breaking capacity verification before shipment.",
  ];

  const companyHighlights = [
    "In-house production with full QC traceability",
    "OEM/ODM capability — custom logo, housing print, and packaging",
    "Product lines built to IEC/EN 61009-1 and AS/NZS 61009.1 — test reports available per model",
    "Export experience to 50+ countries — strong distributor client base",
    "Sample preparation within 5–10 working days",
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <OptionsGrid locale={locale} />
      <FeaturesGrid />
      <SpecsSection />
      <SensitivitySection />
      <CompanySection
        title="Your Dedicated RCBO Supply Partner for AU/NZ"
        intros={companyIntros}
        highlights={companyHighlights}
        ctaProduct="RCBO Australia NZ"
      />
      <BeyondSection locale={locale} />
      <section className="section cta-section">
        <div>
          <h2>Ready to Source RCBO for Your Next Project?</h2>
          <p>
            Contact our technical sales team for datasheets, test reports, exact-model AS/NZS 61009.1 & IEC/EN 61009-1 documentation, pricing, and lead times.
          </p>
          <div className="button-row">
            <InquiryModal triggerLabel="Request Quotation" triggerClassName="btn primary" product="RCBO Australia NZ" intent="quote" />
            <InquiryModal triggerLabel="Ask Technical Question" triggerClassName="btn ghost dark" product="RCBO Australia NZ" intent="technical" title="Ask Technical Question" />
          </div>
        </div>
      </section>
      <ConfiguratorCta locale={locale} item="rcbo" />
    </main>
  );
}
