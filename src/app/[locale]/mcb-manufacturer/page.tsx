import type { Metadata } from "next";
import { ManufacturerPage } from "../_manufacturer/ManufacturerPage";
import { mcbManufacturer as data } from "../_manufacturer/data-mcb";
import { buildManufacturerJsonLd, manufacturerMetadata } from "../_manufacturer/schema";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return manufacturerMetadata(data, locale);
}

export default async function McbManufacturerRoute({ params }: PageProps) {
  const { locale } = await params;
  const jsonLd = buildManufacturerJsonLd(data, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ManufacturerPage data={data} locale={locale} />
    </>
  );
}
