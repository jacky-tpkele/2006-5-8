import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { ModelDocuments } from "@/components/ModelDocuments";
import { catalogUploadHref } from "@/lib/catalog-upload";
import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { InquiryModal } from "@/components/InquiryModal";
import { ProductGallery } from "@/components/ProductGallery";
import { oemRequest } from "@/data/model-oem";
import { getTranslations } from "next-intl/server";
import {
  categorySlugMap,
  getProductGallery,
  getRelatedProducts,
  products,
  site,
} from "@/data/site";
import { getCategoryContent, getProduct, getProducts, getSubCategory } from "@/lib/i18n";
import { categoryLabel } from "@/lib/category-label";
import { russianSpec } from "./spec-labels.ru";
import { modelSearchCopy, selectionReading } from "@/data/product-discovery";
import { russianModelBrief } from "@/data/ru-model-brief";
import { modelDetails, transferDetails } from "@/data/model-details";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { ApplicationLinks, appContextForProduct } from "@/components/distribution-boxes/ApplicationLinks";
import { ConfiguratorCta, ctaItemForProduct } from "@/components/box-configurator/ConfiguratorLink";

type ProductPageProps = {
  params: Promise<{ slug: string; locale: string }>;
};

function smartBreakerDetails(slug: string, ru: boolean) {
  switch (slug) {
    case "wifi-smart-mcb-1p":
      return {
        applications: ru
          ? ["Управление освещением", "Включение по расписанию", "Учёт расхода энергии"]
          : ["Lighting control", "Scheduled switching", "Circuit energy tracking"],
        variant: ru ? "Укажите исполнение 1P шириной 18 мм с одним реле." : "Specify the 18 mm 1P model with a single relay.",
        datasheetRequest: ru
          ? "Пришлите паспорт, габаритный чертёж и схему подключения модели 1P шириной 18 мм."
          : "Please send the datasheet, dimensions and wiring diagram for the 18 mm 1P model.",
        faq: ru ? [
          { q: "Сколько места занимает модель 1P?", a: "Ширина корпуса составляет 18 мм. Для проверки размещения в щите запросите габаритный чертёж и схему клемм." },
          { q: "Можно ли задать расписание освещения?", a: "Модель поддерживает 15 групп настроек таймера. Запросите пример расписания в приложении Tuya Smart для нужного режима работы." },
        ] : [
          { q: "How much panel space does the 1P model need?", a: "The housing is 18 mm wide. Request the dimensioned drawing and terminal layout to check the fit in your panel." },
          { q: "Can I schedule lighting with this Wi-Fi breaker?", a: "The model supports 15 timer groups. Ask for a sample schedule in the Tuya Smart app to check your switching pattern." },
        ],
      };
    case "wifi-smart-mcb-2p":
      return {
        applications: ru
          ? ["Управление освещением офиса", "Контроль потребления по линиям", "Дистанционное управление"]
          : ["Office lighting control", "Branch energy tracking", "Remote switching"],
        variant: ru ? "Для модели 2P шириной 36 мм укажите, сколько нужно реле — одно или два." : "Specify one or two relays for the 36 mm 2P model.",
        datasheetRequest: ru
          ? "Пришлите паспорта и схемы подключения модели 2P с одним и двумя реле."
          : "Please send the datasheets and wiring diagrams for the single-relay and dual-relay 2P versions.",
        faq: ru ? [
          { q: "У всех моделей 2P два реле?", a: "Есть исполнения с одним и двумя реле. Запросите схему контактов конкретной версии и уточните, какие проводники коммутируются." },
          { q: "Какое номинальное напряжение указано для модели 2P?", a: "В паспорте указано 110/220 В переменного тока, 50/60 Гц. Укажите напряжение и частоту вашей сети для подтверждения исполнения." },
        ] : [
          { q: "Does every 2P model have two relays?", a: "Both single-relay and dual-relay versions are listed. Request the contact diagram for the quoted version and confirm which conductors it switches." },
          { q: "What is the rated voltage of the 2P Wi-Fi breaker?", a: "The datasheet lists 110/220 V AC at 50/60 Hz. Include your circuit voltage and frequency so the supplier can confirm the version." },
        ],
      };
    case "wifi-earthleakage-mcb":
      return {
        applications: ru
          ? ["Контроль тока утечки", "Контроль температуры", "Учёт расхода энергии"]
          : ["Leakage current monitoring", "Temperature monitoring", "Energy tracking"],
        variant: ru ? "Укажите модель шириной 36 мм с контролем тока утечки и требования проекта к срабатыванию." : "Specify the 36 mm earth leakage model and the response required by your project.",
        datasheetRequest: ru
          ? "Пришлите паспорт, схему подключения и доступные протоколы испытаний функции обнаружения тока утечки."
          : "Please send the datasheet, wiring diagram and available test reports for the earth leakage function.",
        faq: ru ? [
          { q: "Чем эта модель отличается от обычной Wi-Fi 2P?", a: "Оба корпуса имеют ширину 36 мм. Для этой версии дополнительно указан контроль тока утечки и температуры. При заказе укажите полное название модели." },
          { q: "Какие данные запросить по току утечки?", a: "Запросите условия и время срабатывания, порядок возврата в рабочее состояние и доступные протоколы испытаний именно этой модели. Передайте документы проектировщику." },
        ] : [
          { q: "How does this model differ from the standard Wi-Fi 2P?", a: "Both housings are 36 mm wide. This version also lists leakage current and temperature monitoring. Specify the full model name when ordering." },
          { q: "What should I request for the earth leakage function?", a: "Ask for the trip conditions, response time, reset procedure and available test reports for the exact model. Have the project engineer review these documents." },
        ],
      };
  }
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const product = getProduct(slug, locale);
  if (!product) return {};

  const canonical = localizedPath(`/products/${product.slug}`, locale);
  const { title, description } = modelSearchCopy(product, locale);

  return {
    title,
    description,
    keywords: locale === "ru" ? [product.name, title] : product.seoKeywords,
    alternates: {
      canonical,
      languages: alternateLanguages(`/products/${product.slug}`),
    },
    openGraph: {
      title: `${title} | TPKELE`,
      description,
      url: canonical,
      images: [{ url: getProductGallery(product)[0], alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug, locale } = await params;
  const product = getProduct(slug, locale);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "common" });

  const categorySlug = categorySlugMap[product.parentCategory];
  const subCat = product.subCategorySlug ? getSubCategory(product.subCategorySlug, locale) : undefined;
  const categoryPath = `/products/category/${categorySlug}`;
  const collectionPath = !subCat
    ? categoryPath
    : subCat.slug === "ac-mcb" || subCat.slug === "dc-mcb"
      ? `/products/${subCat.slug}`
      : `${categoryPath}/${subCat.slug}`;
  const productPath = `/products/${product.slug}`;
  const pageUrl = (path: string) => `${site.url}${localizedPath(path, locale)}`;

  const gallery = getProductGallery(product);
  const { keyFeatures, technicalSpecs } = modelDetails(product);
  const related = getRelatedProducts(product, 8, getProducts(locale));
  const reading = selectionReading(product, locale);
  const ru = locale === "ru";
  const specText = (text: string) => ru ? russianSpec(text) : text;
  const familyLabel = categoryLabel(product.parentCategory, ru);
  const relatedScopeLabel = subCat?.label ?? familyLabel;
  const smart = product.subCategorySlug === "smart-circuit-breaker" ? smartBreakerDetails(slug, ru) : undefined;
  const transfer = transferDetails(product, ru);
  const modelBrief = ru ? russianModelBrief(slug) : undefined;
  const isPvm3 = product.slug === "dc-mccb";
  const pvm3Quote = ru ? [
    "Код модели PVM3 или типоразмер: ",
    "Напряжение DC, расчётный ток и число полюсов по проекту: ",
    "Количество и страна поставки: ",
    "Укажите код заказа, цену за единицу и срок поставки. Приложите паспорт и габаритный чертёж выбранного исполнения.",
  ] : [
    "PVM3 model or frame reference: ",
    "Project DC voltage, design current and pole count: ",
    "Quantity and destination country: ",
    "Please quote the order code, unit price and lead time. Include the datasheet and dimension drawing for the offered version.",
  ];
  const catContent = smart ?? transfer ?? modelBrief ?? getCategoryContent(product.parentCategory, locale);
  const quote = isPvm3 ? pvm3Quote.join("\n") : transfer?.quote ?? modelBrief?.quote ?? (ru ? [
    "Прошу указать цену за единицу, минимальную партию и срок поставки.",
    "Исполнение и параметры по проекту: ",
    "Количество: ",
    "Страна и город поставки: ",
  ].join("\n") : undefined);
  const inquiryTarget = { tabIndex: -1, style: { scrollMarginTop: 110 } };

  // This is a quote-only specification page. There is no published price or stock feed.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    url: pageUrl(productPath),
    name: product.name,
    image: gallery.map((src) => new URL(src, site.url).href),
    description: product.description,
  };

  const breadcrumbs = [
    { name: t("home"), path: "/" },
    { name: t("products"), path: "/products" },
    { name: familyLabel, path: categoryPath },
    ...(subCat ? [{ name: subCat.label, path: collectionPath }] : []),
    { name: product.name, path: productPath },
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: pageUrl(path),
    })),
  };

  const faqJsonLd = catContent?.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: catContent.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <nav className="slim-breadcrumb" aria-label={ru ? "Навигация по каталогу" : "Breadcrumb"}>
        <Link href="/">{t('home')}</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">{t('products')}</Link>
        <span aria-hidden="true">/</span>
        <Link href={categoryPath}>{familyLabel}</Link>
        {subCat && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={collectionPath}>{subCat.label}</Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="current">{product.name}</span>
      </nav>

      <section className="section product-detail-hero">
        <ProductGallery key={slug} images={gallery} product={product.name} ru={ru} />
        <div className="product-detail-info">
          <p className="eyebrow">{familyLabel}{subCat ? ` / ${subCat.label}` : ""}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-description">{product.description}</p>
          <div className="product-detail-features">
            <h2 className="features-heading">{t('keyFeatures')}</h2>
            <ul>
              {keyFeatures.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>
          <div className="button-row" id="model-inquiry" {...inquiryTarget}>
            <InquiryModal
              triggerLabel={t('requestQuotation')}
              triggerClassName="btn primary"
              product={product.name}
              intent="quote"
              title={ru ? t("requestQuotation") : undefined}
              initialMessage={quote}
            />
            <InquiryModal
              triggerLabel={t('askTechnical')}
              triggerClassName="btn ghost dark"
              product={product.name}
              intent="technical"
              title={t('askTechnical')}
            />
          </div>
          <div className="inline-cta-card" id="model-datasheet" {...inquiryTarget}>
            <p>{t('needDatasheet')}</p>
            <InquiryModal
              triggerLabel={t('getDatasheet')}
              triggerClassName="btn primary"
              product={product.name}
              intent="datasheet"
              initialMessage={smart?.datasheetRequest ?? modelBrief?.datasheetRequest ?? (ru
                ? `Прошу выслать паспорт и габаритный чертёж для ${product.name}.\nИсполнение: \nСтрана поставки: `
                : `Please send the datasheet and dimension drawing for ${product.name}.\nVariant: \nDestination: `)}
              title={t('getDatasheet')}
            />
          </div>
          {modelBrief && (
            <p><Link className="text-link" href={modelBrief.rfq.href} style={{ display: "inline-flex", alignItems: "center", minHeight: 44 }}>
              {modelBrief.rfq.label} →
            </Link></p>
          )}
          {isPvm3 && (
            <p><Link className="text-link" href="/solar-dc-protection#quote-comparison">
              {ru ? "Скачать таблицу для сравнения предложений на DC MCCB" : "Compare DC MCCB quotes in a downloadable worksheet"} →
            </Link></p>
          )}
        </div>
      </section>

      {catContent?.applications && catContent.applications.length > 0 && (
        <section className="section product-application-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{t('typicalApplications')}</h2>
          <div className="app-pill-row">
            {catContent.applications.map((a) => (
              <span className="app-pill" key={a}>{a}</span>
            ))}
          </div>
        </section>
      )}

      {subCat?.specTable ? (
        <>
          <section className="section product-spec-section">
            <h2 className="product-spec-title">{subCat.specTable.title}</h2>
            <div className="product-spec-table-wrap">
              <table className="product-spec-table spec-table-grouped">
                <thead>
                  <tr>
                    <th scope="col" className="spec-col-no">{ru ? "№" : "No."}</th>
                    <th scope="col" className="spec-col-cat">{t('parameterCategory')}</th>
                    <th scope="col" className="spec-col-key">{t('keySpecifications')}</th>
                  </tr>
                </thead>
                <tbody>
                  {subCat.specTable.rows.map((row) => (
                    <tr key={row.no}>
                      <td className="spec-col-no">{row.no}</td>
                      <td className="spec-col-cat">{row.category}</td>
                      <td className="spec-col-key">
                        {row.specs.map((line, i) => (
                          <span className="spec-line" key={i}>
                            {line}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {subCat.mechTable && (
            <section className="section product-spec-section">
              <h2 className="product-spec-title">{subCat.mechTable.title}</h2>
              <div className="product-spec-table-wrap">
                <table className="product-spec-table spec-table-pair">
                  <thead>
                    <tr>
                      <th scope="col" className="spec-col-param">{subCat.mechTable.columns[0]}</th>
                      <th scope="col" className="spec-col-req">{subCat.mechTable.columns[1]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subCat.mechTable.rows.map((row) => (
                      <tr key={row.parameter}>
                        <td className="spec-col-param">{row.parameter}</td>
                        <td className="spec-col-req">{row.requirement}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {subCat.materialTable && (
            <section className="section product-spec-section">
              <h2 className="product-spec-title">{subCat.materialTable.title}</h2>
              <div className="product-spec-table-wrap">
                <table className="product-spec-table spec-table-pair">
                  <thead>
                    <tr>
                      <th scope="col" className="spec-col-param">{subCat.materialTable.columns[0]}</th>
                      <th scope="col" className="spec-col-req">{subCat.materialTable.columns[1]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subCat.materialTable.rows.map((row) => (
                      <tr key={row.parameter}>
                        <td className="spec-col-param">{row.parameter}</td>
                        <td className="spec-col-req">{row.requirement}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      ) : product.specMatrices && product.specMatrices.length > 0 ? (
        <>
          {product.specMatrices.map((matrix) => (
            <section className="section product-spec-section" key={matrix.title}>
              <h2 className="product-spec-title">{specText(matrix.title)}</h2>
              <div className="product-spec-table-wrap">
                <table className="product-spec-table spec-table-matrix">
                  <thead>
                    <tr>
                      {matrix.headers.map((head) => (
                          <th scope="col" key={head}>{specText(head)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {matrix.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={ci === 0 ? "spec-matrix-rowhead" : "spec-matrix-cell"}>
                            {specText(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {matrix.note && <p className="spec-matrix-note">{specText(matrix.note)}</p>}
            </section>
          ))}
        </>
      ) : technicalSpecs.length > 0 ? (
        <section className="section product-spec-section">
          <h2 className="product-spec-title">{t('technicalSpecifications')}</h2>
          <div className="product-spec-table-wrap">
            <table className="product-spec-table">
              <tbody>
                {technicalSpecs.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{specText(row.label)}</th>
                    <td>{specText(row.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {product.diagrams && product.diagrams.length > 0 && (
        <section className="section product-diagram-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="product-spec-title">{ru ? "Технические схемы" : "Technical Diagrams"}</h2>
          <div className="product-diagram-grid">
            {product.diagrams.map((d) => (
              <figure className="product-diagram-card" key={d.src}>
                <Image src={d.src} alt={specText(d.alt)} width={700} height={700} sizes="(max-width: 768px) 100vw, 50vw" style={{ width: "100%", height: "auto" }} />
                {d.caption && <figcaption>{specText(d.caption)}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <ModelDocuments slug={product.slug} name={product.name} family={product.parentCategory} ru={ru} />

      {reading.length > 0 && (
        <section className="section product-related-reading">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{locale === "ru" ? "Материалы по подбору" : "Selection guides"}</h2>
          <div className="product-reading-grid">
            {reading.map((item) => (
              <Link key={item.href} href={item.href} className="product-reading-card">
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <span className="text-link">{locale === "ru" ? "Читать руководство" : "Read the guide"} →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section muted">
        <div className="oem-band">
          <div>
            <p className="eyebrow">{smart ? (ru ? "Образцы и OEM" : "Samples and OEM") : (ru ? "Маркировка и упаковка" : "Private label options")}</p>
            <h2 className="sub-section-title">{smart
              ? (ru ? "Что указать при заказе" : "What to include in your order")
              : (ru ? "Как согласовать образец и упаковку" : "How to approve a sample for your brand")}</h2>
            <p style={{ color: "var(--muted)", marginTop: 10 }}>
              {smart
                ? smart.variant + (ru ? " Добавьте напряжение сети, количество и страну поставки." : " Include the supply voltage, quantity and destination.")
                : (ru ? "Укажите артикул, тираж и страну поставки. Запросите макет этикетки, информацию об упаковке, минимальной партии и сроках."
                  : "Send the order code, quantity and destination. Ask for a label proof, carton details, minimum order and lead time for this variant.")}
            </p>
            <div className="button-row" style={{ marginTop: 16 }}>
              <InquiryModal
                triggerLabel={ru ? "Запросить условия OEM" : "Get OEM Proposal"}
                triggerClassName="btn primary"
                product={product.name}
                {...oemRequest(product.slug, ru)}
              />
            </div>
          </div>
          {smart ? (
            <ul>
              <li><Link className="text-link" style={{ display: "inline-block", paddingBlock: 4 }} href={`/tools/wifi-breaker-oem-checklist#${product.slug}`}>
                {ru ? "Чек-лист образца OEM" : "OEM sample checklist"} →
              </Link></li>
              <li><a className="text-link" href="#model-inquiry">{ru ? "Цена и сроки поставки" : "Pricing and lead time"}</a></li>
              <li><Link className="text-link" href="/products/smart-circuit-breaker#us-wifi-sample">
                {ru ? "Сравнение предложений для США" : "Compare US supplier quotes"} →
              </Link></li>
              <li><a className="text-link" href="#model-datasheet">{ru ? "Паспорт и схема подключения" : "Datasheet and wiring diagram"}</a></li>
              <li><a className="text-link" href={ru ? "/ru/guides/wifi-circuit-breaker-buying-guide#metering-checks" : "/guides/wifi-circuit-breaker-buying-guide#metering-checks"}>
                {ru ? "Как проверить учёт энергии в кВт·ч" : "What to check for kWh metering"}
              </a></li>
            </ul>
          ) : (
            <ul>
              <li><a className="text-link" href="#model-documents">{ru ? "Проверить документы" : "Check the model documents"}</a></li>
              <li><Link className="text-link" href="/about#certifications">{ru ? "Проверка поставщика" : "Review supplier information"}</Link></li>
              <li><Link className="text-link" href={catalogUploadHref(product.slug)}>{ru ? "Приложить макет" : "Attach packaging artwork"}</Link></li>
            </ul>
          )}
        </div>
      </section>

      {catContent?.faq?.length > 0 && (
        <section className="section product-faq-section">
          <span className="section-mark" aria-hidden="true" />
          <h2 className="sub-section-title">{ru ? "Частые вопросы" : "Frequently Asked Questions"}</h2>
          <div className="faq-list">
            {catContent.faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {(() => {
        const appCtx = appContextForProduct(product);
        if (appCtx) return <ApplicationLinks context={appCtx} locale={locale} item={product.parentCategory === "SPD" && appCtx !== "ats" ? `${appCtx}-spd` : undefined} />;
        const ctaItem = ctaItemForProduct(product);
        return ctaItem ? <ConfiguratorCta locale={locale} item={ctaItem} /> : null;
      })()}

      {related.length > 0 && (
        <section className="section product-related-section">
          <div className="product-related-head">
            <h2 className="product-related-title">{ru ? "Другие модели ·" : "More in"} {relatedScopeLabel}</h2>
            <Link
              className="text-link"
              href={collectionPath}
            >
              {locale === "ru" ? "Смотреть все" : "View all"}
            </Link>
          </div>
          <div className="product-related-grid">
            {related.map((item) => (
              <Link
                key={item.slug}
                className="product-related-card"
                href={`/products/${item.slug}`}
              >
                <div className="product-related-image">
                  <CatalogueImage view={catalogueViews(item.slug, item.image)[0]} alt={item.name} />
                </div>
                <div className="product-related-body">
                  <h3>{item.name}</h3>
                  <p>{item.application}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
