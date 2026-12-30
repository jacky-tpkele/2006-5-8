import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import GuideTemplate from "./components/GuideTemplate";
import { getGuideBySlug, getAllGuideSlugs } from "@/data/guides";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { guideImage, getGuideVisual } from "@/data/guides/images";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllGuideSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const ru = locale === "ru";
  const guide = getGuideBySlug(slug, locale);

  if (!guide) {
    return {
      title: ru ? "Руководство не найдено | TPKELE" : "Guide Not Found | TPKELE",
    };
  }

  const title = `${guide.title} | TPKELE`;
  const description = guide.description || (ru ? guide.title : `Complete technical guide for ${guide.title}`);
  const path = `/guides/${slug}`;
  const canonicalUrl = "https://www.tpkele.com" + localizedPath(path, locale);

  return {
    title: { absolute: title },
    description,
    keywords: ru ? [guide.product, guide.application, "техническое руководство", "выбор оборудования", "TPKELE", "электрическая защита", "стандарты IEC"] : [
      guide.product,
      guide.application,
      "technical guide",
      "selection guide",
      "TPKELE",
      "electrical protection",
      "IEC standards",
    ],
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "TPKELE",
      type: "article",
      images: [
        {
          url: `https://www.tpkele.com${guideImage(slug, "hero")}`,
          alt: getGuideVisual(slug, ru).cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`https://www.tpkele.com${guideImage(slug, "hero")}`],
    },
    alternates: { canonical: canonicalUrl, languages: alternateLanguages(path) },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const guide = getGuideBySlug(slug, locale);

  if (!guide) {
    notFound();
  }

  // Generate JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: guide.title,
    inLanguage: locale,
    description: guide.description,
    image: `https://www.tpkele.com${guideImage(slug, "hero")}`,
    author: {
      "@type": "Organization",
      name: locale === "ru" ? "Инженеры TPKELE" : "TPKELE Technical Team",
      url: "https://www.tpkele.com" + localizedPath("/about", locale),
    },
    publisher: {
      "@type": "Organization",
      name: "TPKELE",
      logo: {
        "@type": "ImageObject",
        url: "https://www.tpkele.com/icon-512.png",
      },
    },
    datePublished: guide.published ?? "2026-09-07",
    dateModified: guide.updated ?? guide.published,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://www.tpkele.com" + localizedPath(`/guides/${slug}`, locale),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GuideTemplate guide={guide} ru={locale === "ru"} />
    </>
  );
}
