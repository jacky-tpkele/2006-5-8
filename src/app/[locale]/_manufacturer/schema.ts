import { localizeManufacturer } from "./localize";
import type { Metadata } from "next";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { pageTitle } from "@/lib/search-metadata";
import { purchaseReferences } from "./purchase-reference";
import { site } from "@/data/site";
import type { ManufacturerData } from "./types";

function searchCopy(data: ManufacturerData, locale: string) {
  const reference = purchaseReferences[data.slug];
  const url = site.url + localizedPath("/" + data.slug, locale);
  const title = locale === "ru" ? reference.titleRu : data.seoTitle;
  const description = locale === "ru" ? reference.question[1] : data.seoDescription;
  return { title, description, url };
}

export function manufacturerMetadata(data: ManufacturerData, locale: string): Metadata {
  const { title, description, url } = searchCopy(data, locale);
  const languages = alternateLanguages("/" + data.slug);
  return {
    title: pageTitle(title),
    description,
    keywords: locale === "en" ? data.seoKeywords : undefined,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, site.url + path])),
    },
    openGraph: { title, description, url, type: "website", siteName: site.name },
  };
}

export function buildManufacturerJsonLd(source: ManufacturerData, locale = "en") {
  const data = localizeManufacturer(source, locale);
  const { title, description, url: pageUrl } = searchCopy(data, locale);
  const absolute = (href: string) =>
    href.startsWith("http") ? href : site.url + localizedPath(href, locale);
  const questions = purchaseReferences[data.slug].buyerQuestions[locale === "ru" ? "ru" : "en"];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageUrl,
        url: pageUrl,
        name: title,
        inLanguage: locale,
        description,
        about: data.category,
        publisher: { "@id": `${site.url}/#organization` },
        isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: locale === "ru" ? "Главная" : "Home", item: absolute("/") },
            { "@type": "ListItem", position: 2, name: data.productLabel, item: pageUrl },
          ],
        },
        ...(data.series.length > 0
          ? {
              mainEntity: {
                "@type": "ItemList",
                name: data.scopeTitle,
                numberOfItems: data.series.length,
                itemListElement: data.series.map((item, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: item.label,
                  description: item.meta,
                  url: absolute(item.href),
                })),
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: [...questions, ...data.faq].map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
