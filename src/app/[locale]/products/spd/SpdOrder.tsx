import type { Metadata } from "next";
import { InquiryModal } from "@/components/InquiryModal";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { alternateLanguages, localizedPath } from "@/lib/locale-path";

type Family = "ac-spd" | "dc-spd";

const copy = {
  "ac-spd": {
    en: {
      title: "AC SPD for Distribution Boards | Type 1, 2 and 1+2",
      description: "Compare Type 1, Type 2 and Type 1+2 AC surge protective devices for distribution boards. Request a complete unit or check a replacement module.",
      heading: "AC surge protective devices for distribution boards",
      intro: "For a complete AC SPD, send the board voltage, pole arrangement and SPD type on your drawing. For a replacement module, use the codes on the base and the existing module.",
      ratings: "Board voltage, poles and SPD type on drawing",
      spare: "Check a replacement module",
    },
    ru: {
      title: "УЗИП AC для распределительных щитов | Типы 1, 2 и 1+2",
      description: "Сравните УЗИП AC типов 1, 2 и 1+2 для распределительных щитов. Запросите цену устройства в сборе или уточните совместимость сменного модуля.",
      heading: "УЗИП AC для распределительных щитов",
      intro: "Для расчёта цены УЗИП в сборе укажите напряжение сети, число полюсов и тип УЗИП по схеме. Для подбора сменного модуля нужны обозначения на основании и самом модуле.",
      ratings: "Напряжение сети, число полюсов и тип УЗИП по схеме",
      spare: "Подобрать сменный модуль",
    },
  },
  "dc-spd": {
    en: {
      title: "DC SPD Selection for Solar PV | Combiner Boxes and Inverters",
      description: "Compare DC surge protective devices for PV combiner boxes and inverter inputs. Request a complete unit or check a replacement cartridge against its base.",
      heading: "DC surge protective devices for solar PV",
      intro: "For a complete DC SPD, send the PV system voltage and tell us whether the unit is for a combiner box or an inverter input. For a spare cartridge, include both the base and cartridge codes.",
      ratings: "PV system voltage and SPD type on drawing",
      spare: "Check a replacement cartridge",
    },
    ru: {
      title: "Подбор УЗИП DC для солнечных систем | Щиты и инверторы",
      description: "Сравните УЗИП DC для щитов солнечных батарей и входов инверторов. Запросите цену устройства в сборе или уточните совместимость сменного картриджа.",
      heading: "УЗИП DC для солнечных систем",
      intro: "Для расчёта цены УЗИП в сборе укажите напряжение системы и место установки — щит солнечных батарей или вход инвертора. Для подбора картриджа нужны обозначения основания и картриджа.",
      ratings: "Напряжение солнечной системы и тип УЗИП по схеме",
      spare: "Подобрать сменный картридж",
    },
  },
};

export function seriesCopy(slug: Family, locale: string) {
  return copy[slug][locale === "ru" ? "ru" : "en"];
}

export function seriesMetadata(slug: Family, locale: string): Metadata {
  const { title, description } = seriesCopy(slug, locale);
  const path = `/products/${slug}`;
  const canonical = site.url + localizedPath(path, locale);
  const languages = Object.fromEntries(
    Object.entries(alternateLanguages(path)).map(([lang, href]) => [lang, site.url + href])
  );
  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: { title, description, url: canonical, type: "website" },
  };
}

type SeriesProps = { slug: Family; locale: string };

export function seriesLabel(slug: Family, locale: string) {
  const kind = slug === "ac-spd" ? "AC" : "DC";
  return locale === "ru" ? `УЗИП ${kind}` : `${kind} SPD`;
}

export function SeriesBreadcrumb({ slug, locale }: SeriesProps) {
  const label = seriesLabel(slug, locale);
  const ru = locale === "ru";
  const { title, description } = seriesCopy(slug, locale);
  const crumbs = [
    { name: ru ? "Главная" : "Home", path: "/" },
    { name: ru ? "Продукция" : "Products", path: "/products" },
    { name: ru ? "УЗИП" : "SPD", path: "/products/spd" },
    { name: label, path: `/products/${slug}` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    inLanguage: locale,
    url: site.url + localizedPath(`/products/${slug}`, locale),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(({ name, path }, index) => ({
        "@type": "ListItem", position: index + 1, name, item: site.url + localizedPath(path, locale),
      })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="slim-breadcrumb" aria-label={ru ? "Навигация по разделам" : "Breadcrumb"}>
        {crumbs.slice(0, -1).map(({ name, path }) => (
          <span key={path}><Link href={path}>{name}</Link> <span aria-hidden="true">/</span></span>
        ))}
        <span className="current">{label}</span>
      </nav>
    </>
  );
}

export function SpdOrder({ slug, locale }: SeriesProps) {
  const ru = locale === "ru";
  const label = seriesLabel(slug, locale);
  const { heading, intro, ratings, spare } = seriesCopy(slug, locale);
  const title = ru ? `Запрос цены на ${label} в сборе` : `Quote for a complete ${label}`;
  const fields = ru
    ? ["Место установки", ratings, "Модель, если известна", "Количество и страна поставки"]
    : ["Application", ratings, "Model if known", "Quantity and destination country"];
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <h1>{heading}</h1>
      <p className="detail-copy">{intro}</p>
      <div className="button-row">
        <InquiryModal
          triggerLabel={ru ? "Цена УЗИП в сборе" : "Get a complete unit quote"}
          triggerClassName="btn primary"
          product={seriesLabel(slug, "en")}
          intent="quote"
          title={title}
          initialSubject={ru ? "Запрос цены на устройство в сборе" : "Complete unit quotation"}
          initialMessage={fields.map(field => field + ": ").join("\n")}
        />
        <Link className="btn ghost dark" href={`/products/category/spd/${slug}#replacement`}>
          {spare} →
        </Link>
      </div>
    </div>
  );
}
