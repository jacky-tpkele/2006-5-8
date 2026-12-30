import { localizedPath, alternateLanguages } from "@/lib/locale-path";
import type { Metadata } from "next";
import StandardsDatabaseClient from "@/components/standards/StandardsDatabaseClient";
import StandardsCrosswalk from "@/components/standards/StandardsCrosswalk";
import RelatedResources from "@/components/standards/RelatedResources";
import StandardsFaq, { standardsFaqs, ruStandardsFaqs } from "@/components/standards/StandardsFaq";

const path = "/resources/standards-database";
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const canonical = localizedPath(path, locale);
  const alternates = { canonical, languages: alternateLanguages(path) };
  if (locale === "ru") return {
    title: { absolute: "База электротехнических стандартов IEC и UL | TPKELE" },
    description: "Поиск по 32 стандартам для автоматов, УЗИП, АВР, счётчиков, реле напряжения и солнечных соединительных коробок. Сравните область применения и официальные источники.",
    alternates,
    openGraph: {
      title: "База электротехнических стандартов | TPKELE",
      description: "Ищите стандарты IEC и UL по продукции, области применения, типу документа и номеру стандарта.",
      url: canonical,
      type: "website",
    },
  };
  return {
    title: { absolute: "Electrical Standards Database | IEC & UL Reference | TPKELE" },
    description:
      "Search 32 electrical standards references for DC/AC MCB, SPD, ATS, energy meters, voltage protection and PV combiner systems. Compare scope, reference type, product relevance and official sources.",
    alternates,
    openGraph: {
      title: "Electrical Standards Database | TPKELE",
      description:
        "Search IEC and UL standards by product, application, reference type and standard number.",
      url: "https://www.tpkele.com/resources/standards-database",
      type: "website",
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  const ru = locale === "ru";
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ru ? "Главная" : "Home", item: "https://www.tpkele.com" + localizedPath("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: ru ? "База электротехнических стандартов" : "Electrical Standards Database",
        item: "https://www.tpkele.com" + localizedPath(path, locale),
      },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (ru ? ruStandardsFaqs : standardsFaqs).map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <div className="breadcrumb">
        <div className="container">
          {ru ? "Главная" : "Home"} / <b>{ru ? "База электротехнических стандартов" : "Electrical Standards Database"}</b>
        </div>
      </div>

      <StandardsDatabaseClient ru={ru} />
      <StandardsCrosswalk ru={ru} />
      <RelatedResources ru={ru} />
      <StandardsFaq ru={ru} />
    </>
  );
}
