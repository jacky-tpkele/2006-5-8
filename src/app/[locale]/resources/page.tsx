import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { InquiryModal } from "@/components/InquiryModal";
import "./resources.css";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const ru = locale === "ru";
  const path = "/resources";
  const url = "https://www.tpkele.com" + localizedPath(path, locale);
  return {
    title: { absolute: ru ? "Ресурсы TPKELE | Руководства, стандарты и поддержка" : "Resources & Tools | TPKELE - Technical Guides, Compliance Tools & Support" },
    description:
      ru ? "Материалы по выбору электрооборудования для разных стран. Технические руководства, требования рынков, база стандартов и помощь инженеров." : "Technical guidance, compliance intelligence and engineering support for global electrical product decisions. Access technical guides, market access advisor, standards database, and more.",
    keywords: ru ? ["электрическая защита", "стандарты IEC", "выбор оборудования", "сертификация", "помощь инженеров"] : [
      "technical guides",
      "market access advisor",
      "standards database",
      "application solutions",
      "FAQ",
      "electrical protection resources",
      "compliance tools",
      "engineering support",
    ],
    openGraph: {
      title: ru ? "Ресурсы TPKELE | Руководства, стандарты и поддержка" : "Resources & Tools - Technical Guidance for Electrical Protection | TPKELE",
      description:
        ru ? "Материалы по электрической защите, подбору оборудования и проверке требований стандартов. Примеры решений для разных объектов." : "Comprehensive resources for electrical protection: technical guides, compliance tools, standards database, and application solutions.",
      url,
      siteName: "TPKELE",
      type: "website",
      images: [
        {
          url: "https://www.tpkele.com/images/resources/resources-og.png",
          width: 1200,
          height: 630,
          alt: ru ? "Ресурсы TPKELE | Руководства, стандарты и поддержка" : "TPKELE Resources & Tools",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ru ? "Ресурсы TPKELE | Руководства, стандарты и поддержка" : "Resources & Tools - Technical Guidance for Electrical Protection",
      description: ru ? "Технические руководства, проверка требований рынка, база стандартов и консультации инженеров." : "Access technical guides, compliance tools, standards database, and engineering support.",
      images: ["https://www.tpkele.com/images/resources/resources-og.png"],
    },
    alternates: {
      canonical: url,
      languages: alternateLanguages(path),
    },
  };
}

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ResourcesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = locale === "ru";

  return (
    <main className="resources-page">
      <section className="resources-hero">
        <div className="hero-container">
          <h1>{ru ? "Ресурсы и инструменты" : "Resources & Tools"}</h1>
          <p>
            {ru ? "Подберите оборудование, проверьте требования в стране поставки и получите консультацию инженера." : "Technical guidance, compliance intelligence and engineering support for global electrical product decisions."}
          </p>
        </div>
      </section>

      <section className="resources-categories">
        <div className="categories-container">
          {/* Technical Guides */}
          <div className="resource-card featured">
            <div className="card-header">
              <h2>{ru ? "Технические руководства" : "Technical Guides"}</h2>
              <span className="card-badge">SELECTION GUIDES</span>
            </div>
            <p className="card-description">
              {ru ? "Пошаговые инструкции по выбору устройств электрической защиты для инженеров, монтажников и дистрибьюторов." : "Expert selection guides for electrical protection devices. Step-by-step technical documentation for engineers, installers, and distributors."}
            </p>
            <div className="featured-cta">
              <Link href="/resources/technical-guides" className="launch-button">
                {ru ? "Все руководства" : "Browse Technical Guides"}
                <span className="arrow">→</span>
              </Link>
            </div>
            <ul className="feature-list">
              <li>{ru ? "✓ Более 10 руководств по выбору" : "✓ 10+ comprehensive selection guides"}</li>
              <li>{ru ? "✓ Автоматы DC, УЗИП, АВР и счётчики" : "✓ DC MCB, SPD, ATS, Energy Meters"}</li>
              <li>{ru ? "✓ Пошаговые инструкции" : "✓ Step-by-step workflows"}</li>
              <li>{ru ? "✓ Ссылки на требования рынков" : "✓ Connected to Market Access Advisor"}</li>
            </ul>
          </div>

          {/* Market Access Advisor */}
          <div className="resource-card">
            <div className="card-header">
              <h2>{ru ? "Требования рынков" : "Market Access Advisor"}</h2>
              <span className="card-badge">COMPLIANCE TOOL</span>
            </div>
            <p className="card-description">
              {ru ? "Проверьте, какие технические стандарты, условия допуска на рынок и требования к сертификации применимы к вашему оборудованию." : "Interactive compliance tool for technical standards, market-access requirements and certification needs."}
            </p>
            <div className="featured-cta">
              <Link href="/resources/market-access-advisor" className="launch-button">
                {ru ? "Проверить требования" : "Launch Market Access Advisor"}
                <span className="arrow">→</span>
              </Link>
            </div>
            <ul className="feature-list">
              <li>{ru ? "✓ Требования по видам продукции" : "✓ Product-specific compliance rules"}</li>
              <li>{ru ? "✓ Более 195 стран и рынков" : "✓ 195+ countries & markets"}</li>
              <li>{ru ? "✓ Применимые технические стандарты" : "✓ Technical standard mapping"}</li>
              <li>{ru ? "✓ Ссылки на источники" : "✓ Evidence-based guidance"}</li>
            </ul>
          </div>

          {/* Standards Database */}
          <div className="resource-card">
            <div className="card-header">
              <h2>{ru ? "База стандартов" : "Standards Database"}</h2>
              <span className="card-badge">REFERENCE</span>
            </div>
            <p className="card-description">
              {ru ? "Поиск по 32 международным электротехническим стандартам. Фильтры по продукции, применению и виду документа. Официальные источники IEC и UL." : "Search 32 international electrical standards by product, application and reference type. IEC & UL official sources."}
            </p>
            <div className="featured-cta">
              <Link href="/resources/standards-database" className="launch-button">
                {ru ? "Открыть базу стандартов" : "Browse Standards Database"}
                <span className="arrow">→</span>
              </Link>
            </div>
            <ul className="feature-list">
              <li>{ru ? "✓ 32 стандарта с официальными источниками" : "✓ 32 official-source standards"}</li>
              <li>{ru ? "✓ Ссылки на IEC и UL" : "✓ IEC & UL references"}</li>
              <li>{ru ? "✓ Связь стандартов с продукцией" : "✓ Product relevance mapping"}</li>
              <li>{ru ? "✓ Ссылки на требования рынков" : "✓ Connected to Market Access Advisor"}</li>
            </ul>
          </div>

          {/* Buyer Trade Support - Keep existing */}
          <div className="resource-card">
            <div className="card-header">
              <h2>{ru ? "Поддержка закупок" : "Buyer Trade Support"}</h2>
              <span className="card-badge">DOCUMENTATION</span>
            </div>
            <p className="card-description">
              {ru ? "Помощь с сертификатами, технической документацией, заказами OEM и оформлением поставок." : "Certificates, technical files, OEM support and trade documentation assistance."}
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/electrical-rfq">
                  {ru ? "Запрос КП и бланк для поставщика" : "RFQ template and supplier worksheet"}
                  <span className="arrow">→</span>
                </Link>
              </li>
              <li>
                <Link href="/resources/buyer-support">
                  {ru ? "Перейти к поддержке закупок" : "Access Trade Support"}
                  <span className="arrow">→</span>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  {ru ? "Стандарты EN и маркировка CE" : "EN/CE Marking Requirements"}
                  <span className="arrow">→</span>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  {ru ? "Обзор требований по регионам" : "Regional Compliance Overview"}
                  <span className="arrow">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Application Solutions */}
          <div className="resource-card">
            <div className="card-header">
              <h2>{ru ? "Решения по применению" : "Application Solutions"}</h2>
              <span className="card-badge">CASE STUDIES</span>
            </div>
            <p className="card-description">
              {ru ? "Примеры применения, рекомендации по проектированию систем и разбор проектов." : "Real-world application examples, system design guidance and project case studies."}
            </p>
            <div className="featured-cta">
              <Link href="/resources/application-solutions" className="launch-button">
                {ru ? "Посмотреть решения" : "View Application Solutions"}
                <span className="arrow">→</span>
              </Link>
            </div>
            <ul className="feature-list">
              <li>{ru ? "✓ Защита солнечных электростанций" : "✓ Solar PV system protection"}</li>
              <li>{ru ? "✓ Распределительные щиты жилых зданий" : "✓ Residential distribution boards"}</li>
              <li>{ru ? "✓ Коммерческие и промышленные объекты" : "✓ Commercial & industrial projects"}</li>
              <li>{ru ? "✓ Интеграция накопителей энергии" : "✓ Energy storage integration"}</li>
            </ul>
          </div>

          {/* FAQ Knowledge Base */}
          <div className="resource-card">
            <div className="card-header">
              <h2>{ru ? "Частые вопросы" : "FAQ Knowledge Base"}</h2>
              <span className="card-badge">SUPPORT</span>
            </div>
            <p className="card-description">
              {ru ? "Ответы на вопросы о продукции, изготовлении под заказ, сертификации и поставках." : "Frequently asked questions about products, customization, certification and supply."}
            </p>
            <div className="featured-cta">
              <Link href="/resources/faq" className="launch-button">
                {ru ? "Все вопросы и ответы" : "Browse FAQ Knowledge Base"}
                <span className="arrow">→</span>
              </Link>
            </div>
            <ul className="feature-list">
              <li>{ru ? "✓ Выбор оборудования" : "✓ Product selection FAQ"}</li>
              <li>{ru ? "✓ Доработка и OEM" : "✓ Customization & OEM FAQ"}</li>
              <li>{ru ? "✓ Сертификация и испытания" : "✓ Certification & testing FAQ"}</li>
              <li>{ru ? "✓ Заказ и доставка" : "✓ Ordering & delivery FAQ"}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="cta-container">
          <div className="cta-content">
            <h2>{ru ? "Нужна консультация?" : "Need Expert Guidance?"}</h2>
            <p>
              {ru ? "Наши инженеры помогут подобрать решение с учётом требований вашего проекта." : "Our technical team provides personalized recommendations for your project requirements."}
            </p>
          </div>
          <InquiryModal
            triggerLabel={ru ? "Связаться с инженером" : "Contact Technical Team"}
            triggerClassName="cta-btn"
            intent="support"
          />
        </div>
      </section>
    </main>
  );
}
