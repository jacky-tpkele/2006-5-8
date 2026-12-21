import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { InquiryModal } from "@/components/InquiryModal";
import { PageTitle } from "@/components/PageTitle";
import { Link } from "@/i18n/navigation";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { organizationSchema, pageTitle } from "@/lib/search-metadata";
import { aboutContent } from "./content";
import styles from "./about.module.css";

type PageProps = { params: Promise<{ locale: string }> };

const sample = "/assets/navigation/rcbo.webp";
const detail = "/images/blog/rcbo-australia-new-zealand/rcbo-rear-wiring-diagram-as-nzs-61009-1.webp";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { title, description, detailAlt } = aboutContent(locale);
  const canonical = localizedPath("/about", locale);
  const images = [{ url: detail, width: 1254, height: 1254, alt: detailAlt }];

  return {
    title: pageTitle(title),
    description,
    alternates: { canonical, languages: alternateLanguages("/about") },
    openGraph: {
      title, description, images, type: "website", siteName: "TPKELE",
      url: canonical, locale: locale === "ru" ? "ru_RU" : "en_US",
    },
    twitter: { card: "summary", title, description, images },
  };
}

type RequestProps = {
  copy: { label: string; subject: string; message: string };
  intent: "factory" | "technical" | "quote";
  product?: string;
};

function BuyerRequest({ copy, intent, product }: RequestProps) {
  return (
    <InquiryModal
      triggerClassName={`btn primary ${styles.request}`}
      triggerLabel={copy.label}
      title={copy.subject}
      initialSubject={copy.subject}
      initialMessage={copy.message}
      intent={intent}
      product={product}
    />
  );
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const copy = aboutContent(locale);
  const url = new URL(localizedPath("/about", locale), organizationSchema.url).href;
  const about = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": url + "#about",
    url,
    inLanguage: locale,
    name: copy.heading,
    mainEntity: { "@id": organizationSchema["@id"] },
  };

  return (
    <main className={styles.about}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about) }} />
      <PageTitle title={copy.heading} crumb={t("about.pageTitle")} homeLabel={t("about.breadcrumbHome")} locale={locale} />

      <section className={`section ${styles.intro}`}>
        <div>
          <p className={styles.eyebrow}>{copy.location}</p>
          <h2>{organizationSchema.alternateName}</h2>
          <p>{copy.introduction}</p>
          <p>{copy.buyers}</p>
          <div className={styles.actions}>
            <BuyerRequest copy={copy.profile} intent="factory" />
            <Link href="/products" className={styles.link}>{copy.products}</Link>
          </div>
        </div>
        <figure className={styles.sample}>
          <div className={styles.views}>
            <Image src={sample} alt={copy.sampleAlt} width={600} height={600} sizes="(max-width: 800px) 40vw, 230px" priority />
            <Image src={detail} alt={copy.detailAlt} width={1254} height={1254} sizes="(max-width: 800px) 40vw, 230px" />
          </div>
          <figcaption>
            <span>{copy.caption}</span>
            <Link className={styles.link} href="/products/1pn-rcbo">{copy.model}</Link>
          </figcaption>
        </figure>
      </section>

      <section id="supplier-details" className={`section ${styles.supplier}`}>
        <div>
          <p className={styles.eyebrow}>{copy.supplier.label}</p>
          <h2>{copy.supplier.heading}</h2>
          <p>{copy.supplier.text}</p>
        </div>
        <div className={styles.contacts}>
          <a className={styles.link} href={`mailto:${organizationSchema.email}`}>{organizationSchema.email}</a>
          <a className={styles.link} href={`tel:${organizationSchema.telephone.replace(/\s/g, "")}`}>{organizationSchema.telephone}</a>
          <Link className={styles.link} href="/solar-dc-protection#quote-comparison">{copy.supplier.sheet} →</Link>
        </div>
      </section>

      <section id="factory-review" className={styles.review}>
        <div className={`section ${styles.block}`}>
          <p className={styles.eyebrow}>{copy.review}</p>
          <h2>{copy.reviewHeading}</h2>
          <p className={styles.summary}>{copy.reviewIntro}</p>
          <ol className={styles.steps}>
            {copy.steps.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.actions}>
            <BuyerRequest copy={copy.samples} intent="quote" />
            <Link href="/resources/buyer-support#upload" className={styles.link}>{copy.upload}</Link>
          </div>
        </div>
      </section>

      <section id="certifications" className={`section ${styles.documents} ${styles.block}`}>
        <div>
          <p className={styles.eyebrow}>{copy.quality}</p>
          <h2>{copy.documentsHeading}</h2>
          <p>{copy.documentsIntro}</p>
          <div className={styles.actions}>
            <BuyerRequest copy={copy.evidence} intent="technical" />
            <Link href="/resources/market-access-advisor" className={styles.link}>{copy.advisor}</Link>
          </div>
        </div>
        <dl>
          {copy.documents.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="oem" className={styles.oem}>
        <div className={`section ${styles.block}`}>
          <p className={styles.eyebrow}>{copy.oem}</p>
          <h2>{copy.oemHeading}</h2>
          <p className={styles.summary}>{copy.oemIntro}</p>
          <div className={styles.actions}>
            <BuyerRequest copy={copy.proposal} intent="factory" product={t("form.oemOption")} />
            <Link href="/resources/buyer-support#customization" className={styles.link}>{copy.packing}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
