"use client";

import Image from "next/image";
import Link from "next/link";
import type { Guide } from "@/data/guides";
import { guideImage } from "@/data/guides/images";
import OnThisPage from "@/components/technical-guide/OnThisPage";
import QuickSupportCard from "@/components/technical-guide/QuickSupportCard";
import GuideInquiry from "@/components/technical-guide/GuideInquiry";
import RelatedSidebar from "@/components/technical-guide/RelatedSidebar";
import ResourceList from "@/components/technical-guide/ResourceList";
import { NextStep } from "@/components/resources/NextStep";
import { ctaHref, guideCtaItem } from "@/components/box-configurator/ConfiguratorLink";
import "./guide.css";
import "./tpkele-guide.css";

type GuideTemplateProps = {
  guide: Guide;
};

const rcboProduct = {
  name: "1P+N RCBO",
  href: "/products/1pn-rcbo",
  desc: "Residual current and overcurrent protection in an 18 mm module",
  image: "/assets/products/rcbo-1pn-18mm/rcbo-1pn-18mm-front.webp",
};

export default function GuideTemplate({ guide }: GuideTemplateProps) {
  const marketAccessUrl = guide.marketAccessAdvisor?.enabled
    ? `/resources/market-access-advisor?product=${guide.marketAccessAdvisor.product}&application=${guide.marketAccessAdvisor.application}${
        guide.marketAccessAdvisor.market ? `&market=${guide.marketAccessAdvisor.market}` : ""
      }${guide.marketAccessAdvisor.buyer ? `&buyer=${guide.marketAccessAdvisor.buyer}` : ""}`
    : null;

  const configItem = guideCtaItem[guide.slug];
  const configuratorUrl = configItem ? ctaHref(configItem) : null;

  const heroImage = guideImage(guide.slug, "hero");
  const quickFlowImage = guideImage(guide.slug, "quick-flow");

  // Related products based on guide context — each guide shows its own relevant products
  const relatedProductsMap: Record<string, { name: string; href: string; desc: string; image: string }[]> = {
    "wifi-circuit-breaker-buying-guide": [
      { name: "18 mm Wi-Fi 1P", href: "/products/wifi-smart-mcb-1p", desc: "Compact single-relay model", image: "/assets/products/smart-mcb-18mm.webp" },
      { name: "2P Wi-Fi", href: "/products/wifi-smart-mcb-2p", desc: "Single or dual relay options", image: "/assets/products/smart-mcb-2p.webp" },
      { name: "Wi-Fi earth leakage model", href: "/products/wifi-earthleakage-mcb", desc: "Leakage current and temperature monitoring", image: "/assets/products/smart-mcb-leakage.webp" },
    ],
    "dc-mcb-selection-guide": [
      { name: "DC MCB", href: "/products/dc-mcb", desc: "PV string and combiner box overcurrent protection", image: "/assets/products/gallery/dc-mcb-1p-1.webp" },
      { name: "DC SPD", href: "/products/dc-spd", desc: "Surge protection for PV DC circuits", image: "/assets/home-products-normalized/spd.webp" },
      { name: "Combiner Box", href: "/products/combiner-box", desc: "PV string aggregation and protection enclosure", image: "/assets/home-products-normalized/combiner-box.webp" },
    ],
    "dc-spd-selection-guide": [
      { name: "DC SPD", href: "/products/dc-spd", desc: "Surge protection for PV DC circuits", image: "/assets/home-products-normalized/spd.webp" },
      { name: "DC MCB", href: "/products/dc-mcb", desc: "PV string and combiner box overcurrent protection", image: "/assets/products/gallery/dc-mcb-1p-1.webp" },
      { name: "AC SPD", href: "/products/ac-spd", desc: "Surge protection for AC distribution systems", image: "/assets/home-products-normalized/spd.webp" },
      { name: "Combiner Box", href: "/products/combiner-box", desc: "PV string aggregation and protection enclosure", image: "/assets/home-products-normalized/combiner-box.webp" },
    ],
    "ac-mcb-selection-guide": [
      { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", image: "/assets/products/gallery/ac-mcb-1p-1.webp" },
      rcboProduct,
      { name: "AC SPD", href: "/products/ac-spd", desc: "Surge protection for AC distribution systems", image: "/assets/home-products-normalized/spd.webp" },
      { name: "Energy Meter", href: "/products/energy-meter", desc: "DIN rail energy metering and monitoring", image: "/assets/home-products-normalized/din-rail-energy-meter.webp" },
    ],
    "ats-selection-guide": [
      { name: "ATS", href: "/products/ats", desc: "Automatic source transfer for backup power", image: "/assets/products/gallery/ats-st-2p-1.webp" },
      { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", image: "/assets/products/gallery/ac-mcb-1p-1.webp" },
      { name: "AC SPD", href: "/products/ac-spd", desc: "Surge protection for AC distribution systems", image: "/assets/home-products-normalized/spd.webp" },
      { name: "Energy Meter", href: "/products/energy-meter", desc: "DIN rail energy metering and monitoring", image: "/assets/home-products-normalized/din-rail-energy-meter.webp" },
    ],
    "voltage-protector-selection-guide": [
      { name: "Voltage Protector", href: "/products/voltage-protector", desc: "Over/under voltage protection for sensitive loads", image: "/assets/products/gallery/pn2-va2-1.webp" },
      { name: "AC SPD", href: "/products/ac-spd", desc: "Surge protection for AC distribution systems", image: "/assets/home-products-normalized/spd.webp" },
      { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", image: "/assets/products/gallery/ac-mcb-1p-1.webp" },
      { name: "Energy Meter", href: "/products/energy-meter", desc: "DIN rail energy metering and monitoring", image: "/assets/home-products-normalized/din-rail-energy-meter.webp" },
    ],
    "din-rail-energy-meter-guide": [
      { name: "Energy Meter", href: "/products/energy-meter", desc: "DIN rail energy metering and monitoring", image: "/assets/home-products-normalized/din-rail-energy-meter.webp" },
      { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", image: "/assets/products/gallery/ac-mcb-1p-1.webp" },
      { name: "Voltage Protector", href: "/products/voltage-protector", desc: "Over/under voltage protection for sensitive loads", image: "/assets/products/gallery/pn2-va2-1.webp" },
      { name: "ATS", href: "/products/ats", desc: "Automatic source transfer for backup power", image: "/assets/products/gallery/ats-st-2p-1.webp" },
    ],
    "pv-combiner-box-guide": [
      { name: "Combiner Box", href: "/products/combiner-box", desc: "PV string aggregation and protection enclosure", image: "/assets/home-products-normalized/combiner-box.webp" },
      { name: "DC MCB", href: "/products/dc-mcb", desc: "PV string and combiner box overcurrent protection", image: "/assets/products/gallery/dc-mcb-1p-1.webp" },
      { name: "DC SPD", href: "/products/dc-spd", desc: "Surge protection for PV DC circuits", image: "/assets/home-products-normalized/spd.webp" },
    ],
    "dc-isolator-selection-guide": [
      { name: "DC MCB", href: "/products/dc-mcb", desc: "PV string and combiner box overcurrent protection", image: "/assets/products/gallery/dc-mcb-1p-1.webp" },
      { name: "DC SPD", href: "/products/dc-spd", desc: "Surge protection for PV DC circuits", image: "/assets/home-products-normalized/spd.webp" },
      { name: "Combiner Box", href: "/products/combiner-box", desc: "PV string aggregation and protection enclosure", image: "/assets/home-products-normalized/combiner-box.webp" },
    ],
    "rccb-rcbo-selection-guide": [
      rcboProduct,
      { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", image: "/assets/products/gallery/ac-mcb-1p-1.webp" },
      { name: "Voltage Protector", href: "/products/voltage-protector", desc: "Over/under voltage protection for sensitive loads", image: "/assets/products/gallery/pn2-va2-1.webp" },
      { name: "AC SPD", href: "/products/ac-spd", desc: "Surge protection for AC distribution systems", image: "/assets/home-products-normalized/spd.webp" },
    ],
    "solar-pv-protection-system-guide": [
      { name: "DC MCB", href: "/products/dc-mcb", desc: "PV string and combiner box overcurrent protection", image: "/assets/products/gallery/dc-mcb-1p-1.webp" },
      { name: "DC SPD", href: "/products/dc-spd", desc: "Surge protection for PV DC circuits", image: "/assets/home-products-normalized/spd.webp" },
      { name: "Combiner Box", href: "/products/combiner-box", desc: "PV string aggregation and protection enclosure", image: "/assets/home-products-normalized/combiner-box.webp" },
      { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", image: "/assets/products/gallery/ac-mcb-1p-1.webp" },
    ],
  };

  const relatedProducts = relatedProductsMap[guide.slug] || [
    { name: "DC MCB", href: "/products/dc-mcb", desc: "PV string and combiner box overcurrent protection", image: "/assets/products/gallery/dc-mcb-1p-1.webp" },
    { name: "DC SPD", href: "/products/dc-spd", desc: "Surge protection for PV DC circuits", image: "/assets/home-products-normalized/spd.webp" },
    { name: "AC MCB", href: "/products/ac-mcb", desc: "Building and industrial circuit protection", image: "/assets/products/gallery/ac-mcb-1p-1.webp" },
    { name: "ATS", href: "/products/ats", desc: "Automatic source transfer for backup power", image: "/assets/products/gallery/ats-st-2p-1.webp" },
  ];

  const resources = [
    { title: "Technical Datasheet", href: "#", type: "PDF" },
    { title: "Selection Guide", href: "#", type: "PDF" },
  ];

  return (
    <main className="tpk-guide">
      <div className="tpk-guide__container">
        <aside className="tpk-guide__left">
          <OnThisPage items={guide.sections.map((s) => ({ id: s.id, title: s.title }))} />
          <QuickSupportCard product={guide.product} />
        </aside>

        <article className="tpk-guide__article">
          <div className="tpk-guide__breadcrumbs">
            <Link href="/">Home</Link>
            <span>›</span>
            <Link href="/resources/technical-guides">Technical Guides</Link>
            <span>›</span>
            <span>{guide.title}</span>
          </div>

          <section className="tpk-guide__hero">
            <div className="tpk-guide__heroContent">
              <div className="tpk-guide__eyebrow">
                {guide.product} | {guide.application}
              </div>
              <h1>{guide.title}</h1>
              <p className="tpk-guide__intro">{guide.description}</p>
              <div className="tpk-guide__meta">
                <div className="tpk-guide__avatar" />
                <div>
                  <strong>TPKELE Technical Guides</strong>
                  <div>Selection and quotation checklist</div>
                </div>
              </div>
            </div>
            <div className="tpk-guide__heroImageWrap">
              <Image
                src={heroImage}
                alt={guide.title}
                width={1600}
                height={900}
                className="tpk-guide__heroImage"
                priority
              />
            </div>
          </section>

          {guide.sections.map((section, index) => (
            <section id={section.id} key={section.id} className="tpk-guide__section">
              <h2>{index + 1}. {section.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: section.content }} />
              <GuideInquiry section={section.id} product={guide.product} />
            </section>
          ))}

          {configuratorUrl && (
            <section className="tpk-guide__advisorBlock" style={{ marginBottom: 18 }}>
              <div>
                <h2>Need it pre-assembled in a box?</h2>
                <p>Use the online configurator to pick the enclosure, components and quantity. A TPKELE engineer checks the configuration before quoting.</p>
              </div>
              <Link href={configuratorUrl} className="tpk-guide__button">
                Configure a Box Online
              </Link>
            </section>
          )}

          {marketAccessUrl && (
            <section className="tpk-guide__advisorBlock">
              <div>
                <h2>Need market-specific export guidance?</h2>
                <p>Use the TPKELE Market Access Advisor to review likely standards, document expectations and buyer-facing market information for the selected product and application.</p>
              </div>
              <Link href={marketAccessUrl} className="tpk-guide__button">
                Open Market Access Advisor
              </Link>
            </section>
          )}

          {guide.relatedReading && guide.relatedReading.length > 0 && (
            <section className="tpk-guide__section">
              <h2>Related Reading</h2>
              <div className="tpk-guide__relatedReading">
                {guide.relatedReading.map((item) => (
                  <Link key={item.href} href={item.href} className="tpk-guide__relatedCard">
                    {item.meta ? <span className="tpk-guide__relatedMeta">{item.meta}</span> : null}
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                    <span className="tpk-guide__relatedCta">Read the guide →</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <NextStep
            title="Continue Your Journey"
            description="Explore related resources to complete your product selection and compliance workflow"
            actions={[
              {
                title: "Market Access Advisor",
                href: marketAccessUrl || "/resources/market-access-advisor",
                description: "Check country-specific standards and certification requirements for your target market",
                icon: "✓",
                badge: "COMPLIANCE",
              },
              {
                title: "Standards Database",
                href: "/resources/standards-database",
                description: "Browse IEC and UL technical standards relevant to this product category",
                icon: "📚",
              },
              {
                title: "Application Solutions",
                href: "/resources/application-solutions",
                description: "See real-world system designs and application examples",
                icon: "🔧",
              },
            ]}
          />
        </article>

        <aside className="tpk-guide__right">
          <RelatedSidebar items={relatedProducts} />
          <div className="tpk-guide__sidebarCard">
            <h3>Export Requirements?</h3>
            <p>Check standards, certification and required documents for your target market.</p>
            <Link href={marketAccessUrl || "/resources/market-access-advisor"} className="tpk-guide__button tpk-guide__button--full">
              Open Market Access Advisor
            </Link>
          </div>
          {configuratorUrl && (
            <div className="tpk-guide__sidebarCard">
              <h3>Box Configurator</h3>
              <p>Build an AC / DC distribution box with these components in 3 steps.</p>
              <Link href={configuratorUrl} className="tpk-guide__button tpk-guide__button--full" style={{ marginTop: 16 }}>
                Start Configuring
              </Link>
            </div>
          )}
          <ResourceList items={resources} />
          <div className="tpk-guide__sidebarCard">
            <Image
              src={quickFlowImage}
              alt={guide.slug === "wifi-circuit-breaker-buying-guide" ? "2P Wi-Fi model dimensions" : "Quick selection flow"}
              width={400}
              height={500}
              className="tpk-guide__sidebarImage"
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
