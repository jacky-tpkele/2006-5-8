import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { CompanySection } from "@/app/[locale]/products/ac-mcb/CompanySection";
import { BeyondSection } from "@/app/[locale]/products/ac-mcb/BeyondSection";
import { dcMcbQuote } from "./quote";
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
    keywords: locale === "ru" ? ["автоматы постоянного тока", "DC MCB 1P–4P", "защита солнечных электростанций"] : [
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

  const ru = locale === "ru";
  const companyIntros = [
    ru
      ? "Для проверки поставщика сообщите TPKELE страну назначения, модель и объём заказа. Уточните, какие документы доступны для выбранного исполнения."
      : "For a supplier review, tell TPKELE your destination market, model and order quantity. Ask which documents are available for that specific variant.",
  ];

  const companyHighlights = ru ? [
    "Паспорт изделия и схема подключения",
    "Протоколы испытаний с обозначением модели",
    "Образец маркировки и варианты упаковки",
    "Сроки изготовления образца и партии",
  ] : [
    "Product datasheet and wiring diagram",
    "Test reports identifying the model covered",
    "Sample label and packaging options",
    "Sample and batch production times",
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection locale={locale} />
      <OptionsGrid locale={locale} />
      <FeaturesGrid ru={ru} />
      <SpecsSection ru={ru} />
      <TripCurves ru={ru} />
      <ApplicationsSection ru={ru} />
      <FAQSection ru={ru} />
      <RelatedArticles ru={ru} />
      <CompanySection
        eyebrow={ru ? "О компании TPKELE" : "About TPKELE"}
        title={ru ? "Вопросы производителю DC MCB" : "What to ask the DC MCB manufacturer"}
        ctaLabel={ru ? "Спросить о производстве" : "Ask about production"}
        intros={companyIntros}
        highlights={companyHighlights}
        ctaProduct="DC MCB"
      />
      <BeyondSection locale={locale} />
      <section className="section cta-section">
        <div>
          <p className="eyebrow">{ru ? "Запрос цены на DC MCB" : "DC MCB quotation"}</p>
          <h2>{ru ? "Запросите цену по каждой позиции вашего проекта" : "Request a price for each item on your DC breaker list"}</h2>
        </div>
        <InquiryModal triggerLabel={t("dcMcb.requestQuote")} triggerClassName="btn primary" {...dcMcbQuote(ru)} />
      </section>
      <ApplicationLinks context="dc" locale={locale} />
    </main>
  );
}
