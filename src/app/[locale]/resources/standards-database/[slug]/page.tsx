import { localizedPath, alternateLanguages } from "@/lib/locale-path";
import { localizeStandard, standardLabel } from "@/data/standards.ru";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { standards } from "@/data/standards";
import { standardProductPages } from "@/data/buyer-guides";
import { InquiryModal } from "@/components/InquiryModal";
import { getRelatedStandards, getStandardBySlug } from "@/lib/standards";

const path = "/resources/standards-database";

export function generateStaticParams() {
  return standards.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string; locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const item = getStandardBySlug(slug);
  if (!item) return {};
  const ru = locale === "ru";
  const s = localizeStandard(item, ru);
  const detail = path + "/" + s.slug;
  const canonical = localizedPath(detail, locale);
  const title = ru ? "Справка по стандарту " + s.code : s.code + " Standard Guide";
  const description = s.summary + (ru
    ? " Область применения, тип документа, связь с продукцией и официальный источник."
    : " Review scope, reference type, product relevance and official source.");
  return {
    title,
    description,
    alternates: { canonical, languages: alternateLanguages(detail) },
    openGraph: { title, description, url: canonical, type: "article" },
  };
}

export default async function Detail({ params }: Props) {
  const { slug, locale } = await params;
  const ru = locale === "ru";
  const item = getStandardBySlug(slug);
  if (!item) notFound();
  const s = localizeStandard(item, ru);
  const documentRequest = ru ? `Запрос документов по ${s.code}` : `Document request for ${s.code}`;
  const rel = getRelatedStandards(slug).map(r => localizeStandard(r, ru));

  const bc = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ru ? "Главная" : "Home", item: "https://www.tpkele.com" + localizedPath("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: ru ? "База стандартов" : "Standards Database",
        item: "https://www.tpkele.com" + localizedPath(path, locale),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: s.code,
        item: "https://www.tpkele.com" + localizedPath(path + "/" + s.slug, locale),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bc) }} />

      <div className="breadcrumb">
        <div className="container">
          <Link href="/">{ru ? "Главная" : "Home"}</Link> /{" "}
          <Link href="/resources/standards-database">{ru ? "База стандартов" : "Standards Database"}</Link> / <b>{s.code}</b>
        </div>
      </div>

      <main className="standardDetail">
        <div className="container">
          <Link className="backLink" href="/resources/standards-database">
            {ru ? "← Вернуться к базе стандартов" : "← Back to Standards Database"}
          </Link>

          <div className="detailHero">
            <div>
              <div className="eyebrow">
                {s.system} · {s.referenceType}
              </div>
              <h1>{s.code}</h1>
              <p>{s.title}</p>
            </div>
            <a className="primaryButton" href={s.source} target="_blank" rel="noreferrer">
              {ru ? "Официальный источник ↗" : "Open Official Source ↗"}
            </a>
          </div>

          <div className="detailMetrics">
            <Metric label={ru ? "Организация" : "Organization"} value={s.system} />
            <Metric label={ru ? "Год издания или пересмотра" : "Edition / Review Year"} value={String(s.year)} />
            <Metric label={ru ? "Статус" : "Status"} value={standardLabel(s.status, ru)} />
            <Metric label={ru ? "Тип документа" : "Reference Type"} value={s.referenceType} />
            <Metric label={ru ? "Значимость для TPKELE" : "TPKELE Relevance"} value={s.relevance} />
          </div>

          <div className="detailLayout">
            <article>
              <Block title={ru ? "Область применения стандарта" : "What This Standard Covers"}>
                <p>{s.scope}</p>
              </Block>

              <Block title={ru ? "Почему это важно при закупке" : "Why It Matters to Buyers"}>
                <ul>
                  {s.why.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Block>

              <Block title={ru ? "Подходящая продукция TPKELE" : "Relevant TPKELE Products"}>
                <div className="tagWrap">
                  {s.products.map((p) => standardProductPages[p] ? (
                    <Link className="productTag" key={p} href={standardProductPages[p]}>
                      {standardLabel(p, ru)} →
                    </Link>
                  ) : <span className="productTag" key={p}>{standardLabel(p, ru)}</span>)}
                </div>
                <p>{ru ? "Наличие документов зависит от модели и страны поставки." : "Document availability depends on the model and destination market."}</p>
                <InquiryModal
                  triggerClassName="btn ghost dark"
                  triggerLabel={ru ? `Запросить документы по ${s.code}` : `Ask about ${s.code} documents`}
                  title={documentRequest}
                  initialSubject={documentRequest}
                  intent="technical"
                  product={s.products.length === 1 ? s.products[0] : undefined}
                  initialMessage={ru
                    ? `Какие документы доступны по ${s.code}?\nМодель или область применения: \nСтрана поставки: `
                    : `Please confirm which documents are available for ${s.code}.\nModel or application: \nDestination country: `}
                />
              </Block>

              <Block title={ru ? "Типовые области применения" : "Typical Applications"}>
                <ul>
                  {s.applications.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Block>

              <Block title={ru ? "Связанные стандарты и примечания" : "Related Standards / Notes"}>
                <ul>
                  {s.related.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Block>
            </article>

            <aside>
              <div className="scopeWarning">{s.warning}</div>

              <div className="sideCard">
                <h3>{ru ? "Какие требования действуют в стране поставки?" : "Need country-specific compliance?"}</h3>
                <p>{ru ? "Проверьте требования к сертификации и подтверждающим документам для страны поставки." : "Continue to the Market Access Advisor for destination-specific certification and evidence."}</p>
                <Link href="/resources/market-access-advisor">{ru ? "Проверить требования рынка →" : "Check Market Access →"}</Link>
              </div>

              <div className="sideCard">
                <h3>{ru ? "Нужны протоколы испытаний или сертификаты?" : "Need test reports or certificates?"}</h3>
                <p>{ru ? "Обратитесь в службу поддержки покупателей за документами или помощью с заказом." : "Use Buyer Trade Support to request relevant documents and order support."}</p>
                <Link href="/resources/buyer-support">{ru ? "Запросить документы →" : "Request Documents →"}</Link>
              </div>
            </aside>
          </div>

          {rel.length > 0 && (
            <section className="relatedStandards">
              <h2>{ru ? "Связанные стандарты" : "Related Standards"}</h2>
              <div className="relatedGrid">
                {rel.map((r) => (
                  <Link className="relatedCard" href={`/resources/standards-database/${r.slug}`} key={r.slug}>
                    <strong>{r.code}</strong>
                    <span>
                      {r.referenceType} · {r.title}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metricCard">
      <b>{label}</b>
      <span>{value}</span>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="detailBlock">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
