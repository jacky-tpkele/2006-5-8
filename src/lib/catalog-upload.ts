import { getProducts } from "@/lib/i18n";

// Server components share the same public identifiers. Only the localized
// labels are passed to the form, never the complete translated catalog.
const families = [
  ["mcb-manufacturer", "MCB", "Автоматические выключатели MCB"],
  ["spd-manufacturer", "SPD", "УЗИП (SPD)"],
  ["ats-manufacturer", "ATS", "Устройства АВР (ATS)"],
  ["energy-meter-manufacturer", "Energy Meter", "Счётчики электроэнергии"],
  ["combiner-box-manufacturer", "PV Combiner Box", "Щит объединения строк PV"],
  ["voltage-protector-manufacturer", "Voltage Protector", "Реле напряжения"],
  ["distribution-boxes", "Distribution Boxes", "Распределительные щиты"],
  ["ac-distribution-box", "AC Distribution Box", "Щит переменного тока"],
  ["ats-panel", "ATS Panel", "Щит АВР"],
] as const;

function labels(locale: string): Record<string, string> {
  return Object.fromEntries([
    ...getProducts(locale).map(({ slug, name }) => [slug, name]),
    ...families.map(([slug, en, ru]) => [slug, locale === "ru" ? ru : en]),
  ]);
}

const catalog = { en: labels("en"), ru: labels("ru") };

export function uploadLabels(locale: string) {
  return locale === "ru" ? catalog.ru : catalog.en;
}

export function catalogUploadHref(slug?: string) {
  const base = "/resources/buyer-support#upload";
  return slug && Object.hasOwn(catalog.en, slug) ? base + "-" + slug : base;
}
