import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { InquiryModal } from "@/components/InquiryModal";
import { NextStep } from "@/components/resources/NextStep";
import "./application-solutions.css";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const ru = locale === "ru";
  const path = "/resources/application-solutions";
  const url = "https://www.tpkele.com" + localizedPath(path, locale);
  return {
    title: { absolute: ru ? "Решения по применению | Ресурсы TPKELE" : "Application Solutions | TPKELE Resources" },
    description:
      ru ? "Примеры и рекомендации по проектированию систем электрической защиты для солнечных электростанций, центров обработки данных, зарядных станций и других объектов." : "Real-world application examples, system design guidance and project case studies for electrical protection systems. Solar PV, data centers, EV charging, and more.",
    keywords: ru ? ["защита солнечных электростанций", "распределительные щиты", "накопители энергии", "защита зарядных станций"] : [
      "solar pv protection",
      "distribution board design",
      "industrial electrical systems",
      "energy storage",
      "application case studies",
      "electrical system design",
      "data center power",
      "EV charging infrastructure",
    ],
    openGraph: {
      title: ru ? "Решения по применению | Ресурсы TPKELE" : "Application Solutions - Real-World Electrical Protection Designs | TPKELE",
      description:
        ru ? "Варианты электрической защиты для солнечных электростанций, коммерческих зданий, центров обработки данных и зарядных станций." : "Explore proven electrical protection system designs across solar PV, commercial buildings, data centers, and EV charging infrastructure.",
      url,
      siteName: "TPKELE",
      type: "website",
      images: [
        {
          url: "https://www.tpkele.com/images/resources/application-solutions-og.png",
          width: 1200,
          height: 630,
          alt: ru ? "Решения по применению | Ресурсы TPKELE" : "TPKELE Application Solutions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ru ? "Решения по применению | Ресурсы TPKELE" : "Application Solutions - Real-World Electrical Protection Designs",
      description: ru ? "Примеры систем электрической защиты для разных отраслей и объектов." : "Explore proven electrical protection system designs across multiple industries and applications.",
      images: ["https://www.tpkele.com/images/resources/application-solutions-og.png"],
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

function solutions(ru: boolean) {
  return [
    {
      id: "solar-pv",
      configurator: "/products/distribution-boxes/configurator?type=dc&item=dc-mcb",
      title: ru ? "Защита солнечных электростанций" : "Solar PV System Protection",
      category: ru ? "Возобновляемая энергетика" : "Renewable Energy",
      description:
        ru ? "Защита цепей постоянного тока в фотоэлектрических установках. Совместное применение автоматов DC, УЗИП и щитов объединения стрингов." : "Complete DC protection solutions for photovoltaic installations. DC MCB, SPD, and combiner box integration strategies.",
      image: "🔆",
      features: [
        ru ? "Проектирование защиты стрингов" : "String-level protection design",
        ru ? "Координация УЗИП постоянного тока" : "DC SPD coordination strategies",
        ru ? "Варианты комплектации щитов" : "Combiner box configurations",
        ru ? "От домашних систем до крупных электростанций" : "Residential to utility-scale systems",
      ],
      link: "/solar-dc-protection",
    },
    {
      id: "residential",
      configurator: "/products/distribution-boxes/configurator?type=ac&item=rcbo",
      title: ru ? "Распределительные щиты жилых зданий" : "Residential Distribution Boards",
      category: ru ? "Жилые здания" : "Residential",
      description:
        ru ? "Варианты квартирных и домовых щитов. Выбор автоматов переменного тока, применение УЗО и дифавтоматов, защита от импульсных перенапряжений." : "Consumer unit design patterns for residential properties. AC MCB selection, RCCB/RCBO integration, and surge protection.",
      image: "🏠",
      features: [
        ru ? "Однофазные и трёхфазные схемы" : "Single-phase & 3-phase designs",
        ru ? "Критерии выбора УЗО и дифавтоматов" : "RCD/RCBO selection criteria",
        ru ? "Применение УЗИП" : "Surge protection integration",
        ru ? "Распределение нагрузки" : "Load distribution strategies",
      ],
      link: "/blog",
    },
    {
      id: "commercial",
      configurator: "/products/distribution-boxes/configurator?type=ac&item=ac-mcb",
      title: ru ? "Коммерческие и промышленные объекты" : "Commercial & Industrial Projects",
      category: ru ? "Коммерческие объекты" : "Commercial",
      description:
        ru ? "Распределение электроэнергии на предприятиях. Защита электродвигателей, применение АВР и согласование нескольких ступеней защиты." : "Industrial distribution system designs. Motor protection, ATS integration, and multi-level coordination.",
      image: "🏭",
      features: [
        ru ? "Трёхфазные распределительные щиты" : "Three-phase distribution boards",
        ru ? "Управление и защита двигателей" : "Motor control & protection",
        ru ? "Автоматический ввод резерва" : "Automatic transfer switch systems",
        ru ? "Селективность защиты" : "Selectivity & discrimination",
      ],
      link: "/blog",
    },
    {
      id: "energy-storage",
      configurator: "/products/distribution-boxes/configurator?type=dc&item=dc-mcb",
      title: ru ? "Интеграция накопителей энергии" : "Energy Storage Integration",
      category: ru ? "Накопление энергии" : "Energy Storage",
      description:
        ru ? "Защита аккумуляторных систем накопления энергии (BESS). Гибридные системы постоянного и переменного тока и локальные микросети." : "Battery energy storage system (BESS) protection. DC/AC hybrid systems and microgrid applications.",
      image: "🔋",
      features: [
        ru ? "Защита цепей постоянного тока BESS" : "BESS DC protection strategies",
        ru ? "Подключение гибридных инверторов" : "Hybrid inverter integration",
        ru ? "Координация защиты микросетей" : "Microgrid protection coordination",
        ru ? "Соответствие UL 9540 и IEC 62933" : "UL 9540 / IEC 62933 compliance",
      ],
      link: "/blog",
    },
    {
      id: "data-center",
      title: ru ? "Электроснабжение центров обработки данных" : "Data Center Power Distribution",
      category: ru ? "Критическая инфраструктура" : "Critical Infrastructure",
      description:
        ru ? "Электроснабжение ответственных потребителей. Резервирование, подключение ИБП и обеспечение высокой доступности." : "Mission-critical electrical infrastructure. Redundant systems, UPS integration, and high-availability designs.",
      image: "🖥️",
      features: [
        ru ? "Схемы резервирования N+1" : "N+1 redundancy configurations",
        ru ? "Байпас ИБП и режим обслуживания" : "UPS bypass & maintenance mode",
        ru ? "Подключение удалённого мониторинга" : "Remote monitoring integration",
        ru ? "Варианты схем для Tier III и IV" : "Tier III/IV design patterns",
      ],
      link: "/blog",
    },
    {
      id: "ev-charging",
      configurator: "/products/distribution-boxes/configurator?type=ac&item=rcbo",
      title: ru ? "Зарядная инфраструктура" : "EV Charging Infrastructure",
      category: ru ? "Электромобили" : "Electric Vehicles",
      description:
        ru ? "Защита зарядных станций для электромобилей. Зарядка переменным и постоянным током и управление нагрузкой." : "Electric vehicle charging station protection. AC/DC charging systems and load management strategies.",
      image: "⚡",
      features: [
        ru ? "Зарядка уровня 2 и быстрая зарядка постоянным током" : "Level 2 & DC fast charging",
        ru ? "Балансировка нагрузки и снижение пиков мощности" : "Load balancing & peak shaving",
        ru ? "Требования к УЗО типа B" : "RCD Type B requirements",
        ru ? "Соответствие IEC 61851" : "IEC 61851 compliance",
      ],
      link: "/blog",
    },
  ];
}

export default async function ApplicationSolutionsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = locale === "ru";

  const applicationSolutions = solutions(ru);

  // JSON-LD structured data for ItemList
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: ru ? "Решения по электрической защите" : "Electrical Protection Application Solutions",
    description: ru ? "Примеры применения и проектирования систем электрической защиты" : "Real-world application examples and system design guidance for electrical protection systems",
    numberOfItems: applicationSolutions.length,
    itemListElement: applicationSolutions.map((solution, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "HowTo",
        name: solution.title,
        description: solution.description,
        step: solution.features.map((feature) => ({
          "@type": "HowToStep",
          text: feature,
        })),
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="application-solutions-page">
      <section className="solutions-hero">
        <h1>{ru ? "Решения по применению" : "Application Solutions"}</h1>
        <p>
          {ru ? "Разберите примеры электрической защиты на разных объектах и узнайте, как согласовать работу устройств в системе." : "Real-world electrical protection system designs. Learn from proven application examples and system-level integration strategies."}
        </p>
      </section>

      <section className="solutions-grid">
        {applicationSolutions.map((solution) => (
          <div key={solution.id} className="solution-card">
            <div className="solution-icon">{solution.image}</div>
            <div className="solution-header">
              <span className="solution-category">{solution.category}</span>
              <h2>{solution.title}</h2>
            </div>
            <p className="solution-description">{solution.description}</p>
            <ul className="solution-features">
              {solution.features.map((feature, idx) => (
                <li key={idx}>✓ {feature}</li>
              ))}
            </ul>
            <div className="solution-links">
              <Link href={solution.link} className="solution-link">
                {ru ? "Подробнее" : "View Details"} <span className="arrow">→</span>
              </Link>
              {"configurator" in solution && solution.configurator ? (
                <Link href={solution.configurator} className="solution-link solution-link--config">
                  {ru ? "Собрать щит" : "Configure a Box"} <span className="arrow">→</span>
                </Link>
              ) : null}
            </div>
          </div>
        ))}
      </section>

      <section className="solutions-cta">
        <div className="cta-content">
          <h2>{ru ? "Нужна помощь с проектом?" : "Need Project-Specific Guidance?"}</h2>
          <p>{ru ? "Наши инженеры проконсультируют по применению оборудования и проверят проектные решения." : "Our technical team provides customized application consulting and system design review services."}</p>
          <div className="cta-actions">
            <InquiryModal
              triggerLabel={ru ? "Связаться с инженером" : "Contact Engineering Team"}
              triggerClassName="cta-button primary"
              intent="support"
            />
            <Link href="/resources/technical-guides" className="cta-button secondary">
              {ru ? "Все руководства" : "Browse Technical Guides"}
            </Link>
          </div>
        </div>
      </section>

      <NextStep
        title={ru ? "Другие материалы" : "Explore More Resources"}
        description={ru ? "Подберите оборудование и проверьте требования к нему" : "Complete your workflow with technical guides and compliance tools"}
        actions={[
          {
            title: ru ? "Технические руководства" : "Technical Guides",
            href: "/resources/technical-guides",
            description: ru ? "Пошаговый выбор автоматов DC, УЗИП, АВР и других устройств" : "Step-by-step product selection guides for DC MCB, SPD, ATS, and more",
            icon: "📘",
            badge: ru ? "БОЛЕЕ 10 РУКОВОДСТВ" : "10+ GUIDES",
          },
          {
            title: ru ? "Требования рынков" : "Market Access Advisor",
            href: "/resources/market-access-advisor",
            description: ru ? "Проверьте требования к сертификации и применимые стандарты в стране поставки" : "Check certification requirements and standards for your target market",
            icon: "✓",
          },
          {
            title: ru ? "Частые вопросы" : "FAQ Knowledge Base",
            href: "/resources/faq",
            description: ru ? "Ответы на вопросы о продукции, заказах OEM и поставках" : "Answers to common questions about products, OEM, and ordering",
            icon: "❓",
          },
          ...(ru ? [{
            title: "Запросить цену",
            href: "/resources/buyer-support#upload",
            description: "Для расчёта цены отправьте чертёж, фото маркировки или перечень изделий с количеством.",
          }] : []),
        ].map(action => ({ ...action, href: localizedPath(action.href, locale) }))}
      />
    </div>
    </>
  );
}
