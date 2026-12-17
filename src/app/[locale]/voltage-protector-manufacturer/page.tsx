import type { Metadata } from "next";
import { pageTitle } from "@/lib/search-metadata";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { ManufacturerPage } from "../_manufacturer/ManufacturerPage";
import { voltageProtectorManufacturer as data } from "../_manufacturer/data-voltage-protector";
import { buildManufacturerJsonLd } from "../_manufacturer/schema";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const route = `/${data.slug}`;

  return {
    title: pageTitle(data.seoTitle),
    description: data.seoDescription,
    keywords: data.seoKeywords,
    alternates: {
      canonical: `https://www.tpkele.com${localizedPath(route, locale)}`,
      languages: Object.fromEntries(
        Object.entries(alternateLanguages(route)).map(([lang, path]) => [
          lang,
          `https://www.tpkele.com${path}`,
        ])
      ),
    },
    openGraph: {
      title: data.seoTitle,
      description: data.seoDescription,
      url: `https://www.tpkele.com${localizedPath(route, locale)}`,
      type: "website",
    },
  };
}

export default async function VoltageProtectorManufacturerRoute({ params }: PageProps) {
  const { locale } = await params;
  const jsonLd = buildManufacturerJsonLd(data);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ManufacturerPage data={data} locale={locale} />
    </>
  );
}
