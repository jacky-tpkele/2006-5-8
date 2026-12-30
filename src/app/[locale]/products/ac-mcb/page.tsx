import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import { site } from "@/data/site";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { HeroSection } from "./HeroSection";
import { MarketBrief } from "@/components/MarketBrief";
import { OptionsGrid } from "./OptionsGrid";
import { FeaturesGrid } from "./FeaturesGrid";
import { SpecsSection } from "./SpecsSection";
import { CompanySection } from "./CompanySection";
import { TripCurves } from "./TripCurves";
import { ApplicationLinks } from "@/components/distribution-boxes/ApplicationLinks";
import { BeyondSection } from "./BeyondSection";
import { ApplicationsSection } from "./ApplicationsSection";
import { FAQSection } from "./FAQSection";
import { RelatedArticles } from "./RelatedArticles";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "categoryPage" });

  return {
    title: { absolute: t("acMcb.seoTitle") },
    description: seriesDescription(locale, t("acMcb.seoDescription")),
    alternates: {
      canonical: `https://www.tpkele.com${localizedPath("/products/ac-mcb", locale)}`,
      languages: Object.fromEntries(
        Object.entries(alternateLanguages("/products/ac-mcb")).map(([lang, path]) => [
          lang,
          `https://www.tpkele.com${path}`,
        ])
      ),
    },
    openGraph: {
      title: t("acMcb.seoTitle"),
      description: seriesDescription(locale, t("acMcb.seoDescription")),
      url: localizedPath("/products/ac-mcb", locale),
      type: "website",
    },
    keywords: locale === "ru" ? [
      "автоматы переменного тока", "производитель модульных автоматов", "автоматы на DIN-рейку",
      "автоматические выключатели 1P 2P 3P 4P", "автоматы IEC 60898", "низковольтные автоматы",
    ] : [
      "AC MCB",
      "AC miniature circuit breaker",
      "ac mcb market",
      "MCB manufacturer",
      "DIN rail MCB",
      "circuit breaker 1P 2P 3P 4P",
      "IEC 60898 MCB",
      "low voltage circuit breaker",
      "AC MCB supplier",
    ],
  };
}

function seriesDescription(locale: string, fallback: string) {
  return locale === "en"
    ? "Compare AC MCB ratings, pole counts and trip curves. Send your panel BOQ for itemised supplier prices, model codes, lead times and matching datasheets."
    : locale === "ru"
      ? "Сравните номиналы, число полюсов и характеристики автоматов переменного тока. Пришлите ведомость щита, чтобы получить цены по позициям, артикулы, сроки и паспорта."
      : fallback;
}

export default async function CircuitBreakersPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "categoryPage" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: locale === "ru" ? "Модульный автоматический выключатель переменного тока" : "AC Miniature Circuit Breaker",
    description: seriesDescription(locale, t("acMcb.seoDescription")),
    url: `${site.url}${localizedPath("/products/ac-mcb", locale)}`,
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <OptionsGrid />
      <MarketBrief market="in" ru={locale === "ru"} />
      <FeaturesGrid />
      <SpecsSection />
      <TripCurves />
      <ApplicationsSection />
      <FAQSection />
      <RelatedArticles />
      <CompanySection />
      <BeyondSection locale={locale} title={t("acMcb.beyondTitle")} />
      <section className="section cta-section">
        <div>
          <p className="eyebrow">{t("acMcb.ctaEyebrow")}</p>
          <h2>{t("acMcb.ctaTitle")}</h2>
        </div>
        <InquiryModal triggerLabel={t("requestQuote")} triggerClassName="btn primary" intent="quote" product="AC MCB" />
      </section>
      <ApplicationLinks context="ac" locale={locale} />
    </main>
  );
}
