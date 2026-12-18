import { catalogueViews } from "@/data/catalogue-views";
import { CatalogueImage } from "@/components/CatalogueImage";
import styles from "./home-products.module.css";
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
  const showcase = [
    { slug: "ac-mcb-2p", label: "AC MCB", alt: ru ? "Двухполюсный автомат AC" : "Two-pole AC miniature circuit breaker" },
    { slug: "dc-spd-2p", label: "DC SPD", alt: ru ? "Двухполюсное УЗИП DC" : "Two-pole DC surge protective device" },
    { slug: "dds-series-energy-meter", label: ru ? "Счётчик" : "kWh meter", alt: ru ? "Счётчик серии DDS" : "DDS series DIN rail meter" },
  ];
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

      <section className={styles.intro}>
        <div className={styles.shell}>
          <div className={styles.copy}>
            <p className={styles.kicker}>{ru ? "TPKELE   /   Вэньчжоу, Китай" : "TPKELE   /   Wenzhou, China"}</p>
            <h1>{ru ? "Защита цепей DC и низковольтных сетей" : "Solar DC & Low Voltage Protection"}</h1>
            <p className={styles.lead}>{ru
              ? "Выберите оборудование для солнечных установок и распределительных щитов. Пришлите артикул или схему для расчёта цены."
              : "Compare circuit breakers, surge protectors and metering equipment. Send a model number or a single-line diagram for a project quote."}</p>
            <div className={styles.actions}>
              <Link className="btn primary" href="/solar-dc-protection">{t("hero.exploreButton")} →</Link>
              <InquiryModal triggerLabel={t("hero.catalogButton")} triggerClassName="btn ghost dark" intent="catalog"
                initialMessage={ru ? "Интересующая модель или задача: \nКоличество: \nСтрана поставки: \nНужные документы: " : "Product or application: \nQuantity: \nDestination: \nDocuments required: "} />
            </div>
            <div className={styles.paths}>
              <Link href="/products">{ru ? "Каталог" : "All products"} →</Link>
              <Link href="/resources/buyer-support#upload">{ru ? "Загрузить схему" : "Upload a drawing"} →</Link>
            </div>
          </div>
          <div className={styles.lineup}>
            {showcase.map(({ slug, label, alt }) => (
              <Link key={slug} href={`/products/${slug}`} className={styles.sample}>
                <div className={styles.photo}>
                  <CatalogueImage view={catalogueViews(slug, "")[0]} alt={alt} priority size="main" />
                </div>
                <span>{label} <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="procurement-flow" aria-label="B2B Procurement Flow">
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

      <section className="product-tracks" aria-label="Product Lines">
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
          {exportMarkets.map((m) => (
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
