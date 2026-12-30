import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { WebVitals } from "@/components/WebVitals";
import { CookieConsent } from "@/components/CookieConsent";
import { site } from "@/data/site";
import { organizationSchema, websiteSchema } from "@/lib/search-metadata";

const defaults: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "TPKELE | Solar & Low Voltage Electrical Protection Manufacturer",
    template: "%s | TPKELE",
  },
  description: site.description,
  keywords: [
    "DC MCB",
    "AC MCB",
    "DC SPD",
    "AC SPD",
    "PV combiner box",
    "solar circuit breaker",
    "surge protective device",
    "automatic transfer switch",
    "voltage protector",
    "DIN rail energy meter",
    "low voltage electrical manufacturer",
    "solar protection OEM",
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.json",
  appleWebApp: { capable: true, title: "TPKELE", statusBarStyle: "default" },
  // Yandex / Bing 已通过 public/ 下的验证文件完成，无需重复 meta 标签
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
  formatDetection: {
    telephone: true,
    email: true,
  },
  openGraph: {
    title: "TPKELE | Solar & Low Voltage Electrical Protection Manufacturer",
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: "/assets/products/gallery/dc-spd-2p-1.webp", width: 1200, height: 1200, alt: "TPKELE DC SPD" }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TPKELE | Solar & Low Voltage Electrical Protection Manufacturer",
    description: site.description,
    images: ["/assets/products/gallery/dc-spd-2p-1.webp"],
  },
};

export async function generateMetadata({ params }: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "ru") return defaults;
  const title = "TPKELE | Оборудование для защиты сетей и солнечных электростанций";
  const description = "TPKELE производит автоматы и УЗИП для сетей постоянного и переменного тока, щиты для солнечных электростанций, АВР, реле напряжения и счётчики электроэнергии.";
  return {
    ...defaults,
    title: { default: title, template: "%s | TPKELE" },
    description,
    keywords: ["автоматические выключатели", "УЗИП", "АВР", "защита солнечных электростанций", "реле напряжения", "счётчики электроэнергии"],
    alternates: { canonical: "/ru" },
    openGraph: { ...defaults.openGraph, title, description, locale: "ru_RU", url: site.url + "/ru" },
    twitter: { ...defaults.twitter, title, description },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  // 启用静态渲染优化
  setRequestLocale(locale);

  // 加载当前语言的 UI 文案
  const messages = await getMessages();

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* JSON-LD Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* JSON-LD Structured Data - Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <GoogleAnalytics />
          <WebVitals />
          <Header />
          {children}
          <Footer />
          <CookieConsent />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
