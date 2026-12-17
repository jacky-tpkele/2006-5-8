import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { CompanySection } from "@/app/[locale]/products/ac-mcb/CompanySection";
import { BeyondSection } from "@/app/[locale]/products/ac-mcb/BeyondSection";
import { HeroSection } from "./HeroSection";
import { OptionsGrid } from "./OptionsGrid";
import { FeaturesGrid } from "./FeaturesGrid";
import { SpecsSection } from "./SpecsSection";
import { ApplicationLinks } from "@/components/distribution-boxes/ApplicationLinks";
import { TripCurves } from "./TripCurves";
import { ApplicationsSection } from "./ApplicationsSection";
import { FAQSection } from "./FAQSection";
import { RelatedArticles } from "./RelatedArticles";

type PageProps = { params: Promise<{ locale: string }> };

function dcCopy(locale: string) {
  return locale === "ru" ? {
    title: "Автоматические выключатели DC MCB 1P–4P для солнечных систем",
    description: "Сравните модели DC MCB для солнечных систем и накопителей. Запросите паспорт, схему подключения или цену для нужного количества.",
  } : {
    title: "DC MCB for Solar PV and Batteries | 1P to 4P Breakers",
    description: "Compare 1P to 4P DC miniature circuit breakers for solar PV and battery storage. Check model details, request a wiring diagram or get a bulk quote.",
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  return {
    ...dcCopy(locale),
    alternates: {
      canonical: `https://www.tpkele.com${localizedPath("/products/dc-mcb", locale)}`,
      languages: Object.fromEntries(
        Object.entries(alternateLanguages("/products/dc-mcb")).map(([lang, path]) => [
          lang,
          `https://www.tpkele.com${path}`,
        ])
      ),
    },
    keywords: [
      "DC MCB",
      "DC circuit breaker",
      "DC miniature circuit breaker supplier",
      "DC MCB manufacturer",
      "PV DC breaker",
      "battery storage DC breaker",
      "EV charging DC breaker",
      "IEC 60947-2 DC MCB",
      "dc mcb for solar",
    ],
  };
}

export default async function DcCircuitBreakersPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "categoryPage" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: dcCopy(locale).title,
    description: dcCopy(locale).description,
    url: "https://www.tpkele.com" + localizedPath("/products/dc-mcb", locale),
    inLanguage: locale,
  };

  const companyIntros = [
    "Based in Wenzhou — China's electrical manufacturing capital — TPKELE specializes in low-voltage DC and AC circuit protection components for solar, storage, and industrial projects worldwide.",
    "Our facility covers the full production cycle from mold tooling and injection to assembly, testing, and packaging. Every DC MCB batch undergoes 100% high-voltage DC verification before shipment.",
  ];

  const companyHighlights = [
    "In-house production with full QC traceability",
    "OEM/ODM capability — custom logo, label, and packaging",
    "IEC 60947-2 and CE certified DC product lines",
    "Export experience to 50+ countries — strong solar EPC client base",
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection locale={locale} />
      <OptionsGrid locale={locale} />
      <FeaturesGrid />
      <SpecsSection />
      <TripCurves />
      <ApplicationsSection />
      <FAQSection />
      <RelatedArticles />
      <CompanySection
        title="Your Dedicated DC MCB Supply Partner"
        intros={companyIntros}
        highlights={companyHighlights}
        ctaProduct="DC MCB"
      />
      <BeyondSection locale={locale} />
      <section className="section cta-section">
        <div>
          <p className="eyebrow">{t("dcMcb.ctaEyebrow")}</p>
          <h2>{t("dcMcb.ctaTitle")}</h2>
        </div>
        <InquiryModal triggerLabel={t("dcMcb.requestQuote")} triggerClassName="btn primary" intent="quote" product="DC MCB" />
      </section>
      <ApplicationLinks context="dc" locale={locale} />
    </main>
  );
}
