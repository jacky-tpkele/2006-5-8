import type { Metadata } from "next";
import { ConfiguratorCta } from "@/components/box-configurator/ConfiguratorLink";
import { InquiryModal } from "@/components/InquiryModal";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { CompanySection } from "@/app/[locale]/products/ac-mcb/CompanySection";
import { BeyondSection } from "@/app/[locale]/products/ac-mcb/BeyondSection";
import { HeroSection, rcboQuote } from "./HeroSection";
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
        description: "Запросите цены на образцы и партии дифавтоматов TPK L6-40 1P+N шириной 18 мм. Проверьте артикулы и документы для Австралии или Новой Зеландии.",
      }
    : {
        title: "Type A RCBO for Australia & New Zealand | 1P+N 18 mm",
        description: "Request sample and bulk prices for the TPK L6-40 1P+N Type A RCBO. Check model codes, datasheets and test reports for Australia or New Zealand.",
      };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = productOverview(locale);

  return {
    title,
    description,
    keywords: locale === "ru" ? ["дифавтоматы для Австралии и Новой Зеландии", "тип A", "дифавтомат 1P+N", "AS/NZS 61009.1"] : [
      "RCBO Australia",
      "RCBO New Zealand",
      "AS/NZS 61009.1 RCBO",
      "IEC 61009-1 RCBO",
      "1P+N RCBO",
      "18mm RCBO",
      "Type A RCBO",
      "30mA RCBO",
      "bulk RCBO quote",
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

  const ru = locale === "ru";
  const question = ru ? "Задать технический вопрос" : "Ask a technical question";

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection locale={locale} />
      <OptionsGrid locale={locale} />
      <FeaturesGrid ru={ru} />
      <SpecsSection ru={ru} />
      <SensitivitySection ru={ru} />
      <CompanySection
        locale={locale}
        title={ru ? "Проверка образца дифавтомата для Австралии или Новой Зеландии" : "Review an RCBO sample for Australia or New Zealand"}
        intros={[ru
          ? "Сообщите страну установки и требования к щиту. Запросите у TPKELE артикул образца и уточните, какие документы охватывают это исполнение."
          : "Tell TPKELE where the switchboard will be installed and which variant the schedule specifies. Ask for a sample code and check it against the model list in the supporting documents."]}
        highlights={ru ? [
          "Тип дифференциального тока и чувствительность",
          "Номинальный ток, характеристика и отключающая способность",
          "Ширина модуля и расположение клемм",
          "Документы на модель для страны поставки",
        ] : [
          "Residual current type and sensitivity",
          "Rated current, trip curve and breaking capacity",
          "Module width and terminal positions",
          "Model-specific documents for the destination market",
        ]}
        ctaProduct="RCBO Australia NZ"
        ctaLabel={ru ? "Запросить условия для образцов" : "Ask about RCBO samples"}
      />
      <BeyondSection locale={locale} />
      <section className="section cta-section" id="rcbo-bulk-quote" style={{ scrollMarginTop: 110 }}>
        <div>
          <h2>{ru ? "Запросить предложение на дифавтоматы" : "Request an RCBO quotation"}</h2>
          <p>{ru ? "Укажите количество по каждому номиналу, страну поставки и требуемые документы."
            : "Include the quantity per rating, destination country and any reports your customer requires."}</p>
          <div className="button-row">
            <InquiryModal triggerClassName="btn primary" {...rcboQuote(ru)} />
            <InquiryModal triggerLabel={question} triggerClassName="btn ghost dark" product="RCBO Australia NZ" intent="technical" title={question} />
          </div>
        </div>
      </section>
      <ConfiguratorCta locale={locale} item="rcbo" />
    </main>
  );
}
