import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { uploadLabels } from "@/lib/catalog-upload";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";
import { buyerFaq } from "./buyer-faq";
import BuyerTradeSupport from "./components/BuyerTradeSupport";
import "./buyer-trade-support.css";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tpkele.com";
const path = "/resources/buyer-support";
type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const ru = locale === "ru";
  const canonical = localizedPath(path, locale);
  const title = ru ? "Запрос цены и условий поставки | TPKELE" : "International Buyer Trade Support | TPKELE";
  const description = ru
    ? "Запросите цену на электрооборудование TPKELE. Выберите упаковку, документы, способ оплаты и доставки. Приложите схему или список моделей для расчёта."
    : "Plan OEM packaging, export documents, Incoterms, payment, shipping and production requirements before sending a TPKELE inquiry.";
  return {
    title: { absolute: title },
    description,
    ...(ru && { keywords: ["запрос цены на электрооборудование", "упаковка OEM", "экспортные документы", "условия поставки"] }),
    alternates: { canonical, languages: alternateLanguages(path) },
    openGraph: {
      title,
      description: ru ? description : "Build your order requirement while reviewing packaging customization, export documents, trade terms, shipping and lead time.",
      url: canonical,
      siteName: "TPKELE",
      type: "website",
      locale: ru ? "ru_RU" : "en_US",
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function BuyerTradeSupportPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ru = locale === "ru";
  const canonical = site + localizedPath(path, locale);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ru ? "Главная" : "Home", item: site + localizedPath("/", locale) },
      { "@type": "ListItem", position: 2, name: ru ? "Ресурсы" : "Resources", item: site + localizedPath("/resources", locale) },
      { "@type": "ListItem", position: 3, name: ru ? "Помощь покупателям" : "Buyer Trade Support", item: canonical },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: canonical,
    inLanguage: locale,
    mainEntity: buyerFaq(ru).map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BuyerTradeSupport uploadLabels={uploadLabels(locale)} />
    </>
  );
}
