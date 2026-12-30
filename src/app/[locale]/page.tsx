import { catalogueViews } from "@/data/catalogue-views";
import { CatalogueImage } from "@/components/CatalogueImage";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import { ConfiguratorBanner } from "@/components/box-configurator/ConfiguratorBanner";
import { CompanySection } from "@/app/[locale]/products/ac-mcb/CompanySection";
import { BeyondSection } from "@/app/[locale]/products/ac-mcb/BeyondSection";
import { LatestArticlesSection } from "@/components/LatestArticlesSection";
import {
  exportMarkets,
  products,
} from "@/data/site";
import { localizedPath, alternateLanguages } from "@/lib/locale-path";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title: { absolute: t("seoTitle") },
    description: t("seoDescription"),
    alternates: {
      canonical: localizedPath("/", locale),
      languages: alternateLanguages("/"),
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("home");
  const ru = locale === "ru";
  const countByParent = (cat: string) => products.filter((p) => p.parentCategory === cat).length;
  const countBySub = (slug: string) => products.filter((p) => p.subCategorySlug === slug).length;

  const solarDcTrack = [
    {
      slug: "dc-mcb",
      name: t("products.dcMcbName"),
      model: "dc-mcb-3p",
      description: t("products.dcMcbDesc"),
      href: "/products/dc-mcb",
      count: countBySub("dc-mcb"),
    },
    {
      slug: "dc-spd",
      name: t("products.dcSpdName"),
      model: "dc-spd-2p",
      description: t("products.dcSpdDesc"),
      href: "/products/dc-spd",
      count: countBySub("dc-spd"),
    },
    {
      slug: "combiner-box",
      name: t("products.combinerBoxName"),
      model: "plastic-box-series",
      description: ru ? "На фото пустые корпуса. Пришлите схему для комплектации щита." : "Empty enclosures shown. Send a string layout for a wired assembly.",
      href: "/products/category/combiner-box",
      count: countByParent("Combiner Box"),
    },
  ];

  const lvTrack = [
    {
      slug: "ac-mcb",
      name: t("products.acMcbName"),
      model: "ac-mcb-2p",
      description: t("products.acMcbDesc"),
      href: "/products/ac-mcb",
      count: countBySub("ac-mcb"),
    },
    {
      slug: "ac-spd",
      name: t("products.acSpdName"),
      model: "ac-spd-4p",
      description: t("products.acSpdDesc"),
      href: "/products/ac-spd",
      count: countBySub("ac-spd"),
    },
    {
      slug: "ats",
      name: t("products.atsName"),
      model: "ats-w2r-2p",
      description: t("products.atsDesc"),
      href: "/products/category/ats",
      count: countByParent("ATS"),
    },
    {
      slug: "voltage-protector",
      name: t("products.voltageProtectorName"),
      model: "pn2-va2",
      description: t("products.voltageProtectorDesc"),
      href: "/products/category/voltage-protector",
      count: countByParent("Voltage Protector"),
    },
    {
      slug: "energy-meter",
      name: t("products.energyMeterName"),
      model: "dds-series-energy-meter",
      description: t("products.energyMeterDesc"),
      href: "/products/category/energy-meter",
      count: countByParent("Energy Meter"),
    },
  ];

  return (
    <main>

      <section className="hero-banner" aria-label="TPKELE Solar DC and Low Voltage Protection Solutions">
        <Image
          src="/assets/factory-home.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-banner-bg"
          aria-hidden
        />
        <div className="hero-banner-inner">
          <div className="hero-banner-top">
            <div className="hero-banner-content">
              <h1 className="hero-banner-title">{t("hero.title")}</h1>
              <span className="hero-banner-rule" aria-hidden="true" />

              <div className="hero-banner-tracks">
                <Link className="hero-banner-track" href="/solar-dc-protection">
                  <span className="hero-banner-track-icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
                    </svg>
                  </span>
                  <strong>{t("hero.solarButton")}</strong>
                </Link>
                <Link className="hero-banner-track" href="/products">
                  <span className="hero-banner-track-icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l8 3v6c0 4.5-3.4 8.5-8 9-4.6-.5-8-4.5-8-9V6l8-3z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  </span>
                  <strong>{t("hero.lvButton")}</strong>
                </Link>
              </div>

              <div className="hero-banner-cta">
                <Link className="btn primary" href="/solar-dc-protection">
                  {t("hero.exploreButton")}
                </Link>
                <InquiryModal triggerLabel={t("hero.catalogButton")} triggerClassName="btn ghost dark" intent="catalog" />
              </div>

              <div className="hero-banner-stats">
                <div><strong>{t("hero.stat1Value")}</strong><span>{t("hero.stat1Label")}</span></div>
                <div><strong>{t("hero.stat2Value")}</strong><span>{t("hero.stat2Label")}</span></div>
                <div><strong>{t("hero.stat3Value")}</strong><span>{t("hero.stat3Label")}</span></div>
                <div><strong>{t("hero.stat4Value")}</strong><span>{t("hero.stat4Label")}</span></div>
              </div>
            </div>
          </div>
        </div>

      </section>

      <section className="procurement-flow" aria-label={ru ? "Этапы закупки для компаний" : "B2B Procurement Flow"}>
        <div className="procurement-flow-inner">
          <div className="procurement-flow-head">
            <p className="eyebrow procurement-eyebrow">{t("procurement.eyebrow")}</p>
            <h2 className="procurement-title">
              <span className="green">{t("procurement.titleGreen")}</span>
              <span className="white"> {t("procurement.titleWhite")}</span>
            </h2>
            <p className="procurement-lede">{t("procurement.lede")}</p>
          </div>

          <ol className="procurement-steps">
            <li className="procurement-step">
              <span className="procurement-step-num" aria-hidden="true">1</span>
              <h3>{t("procurement.step1Title")}</h3>
              <p>{t("procurement.step1Text")}</p>
            </li>
            <li className="procurement-step">
              <span className="procurement-step-num" aria-hidden="true">2</span>
              <h3>{t("procurement.step2Title")}</h3>
              <p>{t("procurement.step2Text")}</p>
            </li>
            <li className="procurement-step">
              <span className="procurement-step-num" aria-hidden="true">3</span>
              <h3>{t("procurement.step3Title")}</h3>
              <p>{t("procurement.step3Text")}</p>
            </li>
            <li className="procurement-step">
              <span className="procurement-step-num" aria-hidden="true">4</span>
              <h3>{t("procurement.step4Title")}</h3>
              <p>{t("procurement.step4Text")}</p>
            </li>
          </ol>

          <div className="procurement-cta">
            <InquiryModal triggerLabel={t("procurement.ctaButton")} triggerClassName="btn primary procurement-cta-btn" intent="quote" />
          </div>
        </div>
      </section>

      <section className="product-tracks" aria-label={ru ? "Серии продукции" : "Product Lines"}>
        <div className="product-tracks-inner">
          <div className="product-tracks-head">
            <p className="eyebrow product-tracks-eyebrow">{t("products.eyebrow")}</p>
            <h2 className="product-tracks-title">
              <span className="green">{t("products.titleGreen")}</span>
              <span className="ink"> {t("products.titleInk")}</span>
            </h2>
            <p className="product-tracks-lede">{t("products.lede")}</p>
          </div>

          <div className="track-grid track-grid-unified">
            {solarDcTrack.map((item) => (
              <Link href={item.href} className="track-card" key={`solar-${item.slug}`} aria-label={item.name}>
                <span className="track-card-flag solar">{t("products.solarFlag")}</span>
                <div className="track-card-media">
                  <div style={{ height: 128, width: "100%" }}><CatalogueImage view={catalogueViews(item.model, "")[0]} alt={item.name} /></div>
                </div>
                <div className="track-card-body">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <span className="track-card-link">
                    {item.count === 1 ? t("products.viewProduct", { count: item.count }) : t("products.viewProducts", { count: item.count })}
                  </span>
                </div>
              </Link>
            ))}
            {lvTrack.map((item) => (
              <Link href={item.href} className="track-card" key={`lv-${item.slug}`} aria-label={item.name}>
                <span className="track-card-flag lv">{t("products.lvFlag")}</span>
                <div className="track-card-media">
                  <div style={{ height: 128, width: "100%" }}><CatalogueImage view={catalogueViews(item.model, "")[0]} alt={item.name} /></div>
                </div>
                <div className="track-card-body">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <span className="track-card-link">
                    {item.count === 1 ? t("products.viewProduct", { count: item.count }) : t("products.viewProducts", { count: item.count })}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="product-tracks-footer">
            <Link className="btn ghost dark" href="/products">{t("products.viewAll")}</Link>
          </div>

          <ConfiguratorBanner locale={locale} />
        </div>
      </section>

      <CompanySection ctaProduct="Solar DC & LV Protection" locale={locale} />
      <BeyondSection
        locale={locale}
        title={t("beyond.title")}
        subtitle={t("beyond.subtitle")}
      />

      <section className="section market-band muted">
        <div className="section-heading centered">
          <p className="eyebrow">{t("market.eyebrow")}</p>
          <h2>{ru ? "Укажите страну назначения в запросе" : "Tell us the destination for your order"}</h2>
        </div>
        <div className="market-grid">
          {(ru ? marketsRu : exportMarkets).map((m) => (
            <div className="market-card" key={m.region}>
              <strong>{m.region}</strong>
              <span>{m.countries}</span>
            </div>
          ))}
        </div>
      </section>

      <LatestArticlesSection locale={locale} t={t} />

      <section className="section">
        <div className="oem-band">
          <div>
            <p className="eyebrow">{t("oem.eyebrow")}</p>
            <h2>{t("oem.title")}</h2>
            <p style={{ color: "var(--muted)", marginTop: 12 }}>
              {t("oem.description")}
            </p>
            <div className="button-row" style={{ marginTop: 18 }}>
              <InquiryModal triggerLabel={t("oem.getProposal")} triggerClassName="btn primary" intent="factory" />
              <Link className="btn ghost dark" href="/about">{t("oem.aboutFactory")}</Link>
            </div>
          </div>
          <ul>
            {(ru ? [
              "Согласование логотипа и маркировки",
              "Образец и проверка упаковки",
              "Количество в коробке и размеры груза",
              "Документы на конкретную модель",
            ] : [
              "Logo placement and label artwork",
              "Sample review and packaging approval",
              "Units per carton and shipping dimensions",
              "Model-specific document requirements",
            ]).map((cap) => (
              <li key={cap}>{cap}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section cta-section">
        <div>
          <p className="eyebrow">{t("finalCta.eyebrow")}</p>
          <h2>{t("finalCta.title")}</h2>
        </div>
        <InquiryModal triggerLabel={t("finalCta.button")} triggerClassName="btn primary" intent="quote" />
      </section>
    </main>
  );
}

const marketsRu = [
  { region: "Европа", countries: "Германия, Испания, Италия, Нидерланды, Польша, Великобритания" },
  { region: "Ближний Восток", countries: "ОАЭ, Саудовская Аравия, Иордания, Египет, Турция" },
  { region: "Юго-Восточная Азия", countries: "Вьетнам, Филиппины, Таиланд, Индонезия, Малайзия" },
  { region: "Латинская Америка", countries: "Бразилия, Чили, Колумбия, Перу, Мексика" },
  { region: "Африка", countries: "ЮАР, Нигерия, Кения, Марокко" },
  { region: "Океания", countries: "Австралия, Новая Зеландия" },
];
