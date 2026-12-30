import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { getAllGuides } from "@/data/guides";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { getGuideVisual } from "@/data/guides/images";
import "./technical-guides.css";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const englishMetadata: Metadata = {
  title: { absolute: "Technical Guides | TPKELE Resources - Expert Selection Guides" },
  description:
    "Comprehensive technical selection guides for electrical protection devices. Expert guidance on DC MCBs, SPDs, energy meters, ATS, and more. Step-by-step workflows for engineers and installers.",
  keywords: [
    "technical guides",
    "selection guide",
    "DC MCB guide",
    "SPD guide",
    "electrical engineering",
    "product selection",
    "ATS guide",
    "energy meter guide",
    "installation guide",
  ],
  openGraph: {
    title: "Technical Guides - Expert Selection Guides for Electrical Protection | TPKELE",
    description:
      "Step-by-step technical selection guides for DC MCB, SPD, ATS, Energy Meters, and more. Expert guidance for engineers and installers.",
    url: "https://www.tpkele.com/resources/technical-guides",
    siteName: "TPKELE",
    type: "website",
    images: [
      {
        url: "https://www.tpkele.com/images/resources/technical-guides-og.png",
        width: 1200,
        height: 630,
        alt: "TPKELE Technical Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Guides - Expert Selection Guides for Electrical Protection",
    description: "Comprehensive technical selection guides for DC MCB, SPD, ATS, Energy Meters, and more.",
    images: ["https://www.tpkele.com/images/resources/technical-guides-og.png"],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const path = "/resources/technical-guides";
  const canonical = "https://www.tpkele.com" + localizedPath(path, locale);
  const alternates = { canonical, languages: alternateLanguages(path) };
  if (locale !== "ru") return { ...englishMetadata, alternates };

  const title = "Технические руководства по выбору электрозащиты | TPKELE";
  const description = "Как выбрать автоматы, УЗИП, АВР, счётчики и щиты. Практические рекомендации для инженеров, монтажников и закупщиков.";
  const photo = getGuideVisual("dc-mcb-selection-guide", true).cover;
  const image = { url: "https://www.tpkele.com" + photo.src, alt: photo.alt };
  return {
    title: { absolute: title },
    description,
    keywords: ["технические руководства", "подбор электрозащиты", "автоматы постоянного тока", "УЗИП", "АВР", "счётчики электроэнергии", "выбор оборудования"],
    openGraph: { title, description, url: canonical, siteName: "TPKELE", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    alternates,
  };
}

const plural = new Intl.PluralRules("ru");

function sectionCount(n: number) {
  const form = plural.select(n);
  return n + " " + (form === "one" ? "раздел" : form === "few" ? "раздела" : "разделов");
}

export default async function TechnicalGuidesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const ru = locale === "ru";
  const guides = getAllGuides(locale);

  return (
    <div className="technical-guides-page" lang={ru ? "ru" : undefined}>
      <section className="guides-hero">
        <h1>{ru ? "Технические руководства" : "Technical Guides"}</h1>
        <p>
          {ru ? "Практические руководства по выбору устройств электрической защиты для инженеров, монтажников и дистрибьюторов." : "Expert selection guides for electrical protection devices. Step-by-step technical documentation for engineers, installers, and distributors."}
        </p>
      </section>

      <section className="guides-grid">
        {guides.map((guide) => (
          <Link key={guide.slug} href={localizedPath(`/guides/${guide.slug}`, locale)} className="guide-card">
            <div className="guide-card-header">
              <h2>{guide.title}</h2>
              <div className="guide-card-meta">
                <span className="guide-badge">{guide.product}</span>
                <span className="guide-badge">{guide.application}</span>
              </div>
            </div>
            <p className="guide-card-description">{guide.description}</p>
            <div className="guide-card-sections">
              <span className="guide-sections-count">{ru ? sectionCount(guide.sections.length) : `${guide.sections.length} sections`}</span>
              <span className="guide-arrow">→</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="guides-regional">
        <h2>{ru ? "Руководства по странам и рынкам" : "Regional & Market-Specific Guides"}</h2>
        <p>
          {ru ? "При выборе оборудования важно учитывать страну поставки. В этих руководствах разобраны местные стандарты, номинальные параметры и проверки соответствия." : "Some selection decisions depend on the destination market rather than the product family alone. These guides cover region-specific standards, ratings and compliance checks."}
        </p>
        <div className="guides-regional-grid">
          <Link href={localizedPath("/blog/rcbo-australia-new-zealand-selection-guide", locale)} className="guides-regional-card">
            <span className="guides-regional-kicker">{ru ? "АВСТРАЛИЯ И НОВАЯ ЗЕЛАНДИЯ" : "AUSTRALIA & NEW ZEALAND"}</span>
            <strong>{ru ? "Выбор дифавтомата для Австралии и Новой Зеландии" : "RCBO Australia & New Zealand Selection Guide"}</strong>
            <span className="guides-regional-text">
              {ru ? "Чувствительность 30 мА, различия между типами A и AC, отключающая способность 6 кА, исполнение 1P+N шириной 18 мм, проверка подключения и соответствия AS/NZS 61009.1." : "How to select an RCBO for AU/NZ installations: 30mA sensitivity, Type A vs Type AC, 6kA breaking capacity, 1P+N 18mm design, wiring checks and AS/NZS 61009.1 compliance."}
            </span>
            <span className="guides-regional-cta">{ru ? "Читать руководство →" : "Read the guide →"}</span>
          </Link>
        </div>
      </section>

      <section className="guides-cta">
        <h2>{ru ? "Нужна помощь с требованиями к экспорту?" : "Need Export Compliance Guidance?"}</h2>
        <p>{ru ? "Проверьте технические стандарты и требования к сертификации для выбранного рынка с помощью нашего справочника." : "Check market-specific technical standards and certification requirements with our Market Access Advisor."}</p>
        <Link href={localizedPath("/resources/market-access-advisor", locale)} className="guides-cta-button">
          {ru ? "Проверить требования рынка →" : "Launch Market Access Advisor →"}
        </Link>
      </section>
    </div>
  );
}
