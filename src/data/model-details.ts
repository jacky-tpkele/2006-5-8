import type { Product } from "./site";
import { getProductTechnicalSpecs } from "./site";
import { transferModels, transferName } from "./transfer-models";

const displays = {
  "stats-03": [
    "The display shows the three input voltages (L1, L2 and L3).",
    "На дисплее видны три входных напряжения (L1, L2 и L3).",
  ],
  "stats-04": [
    "The display shows the three input voltages and the output current.",
    "На дисплее видны три входных напряжения и выходной ток.",
  ],
  "stats-05": [
    "The display shows the three input voltages, the output voltage and the output current.",
    "На дисплее видны три входных напряжения, выходное напряжение и выходной ток.",
  ],
};

export function transferCopy(product: Product, ru: boolean): Product {
  const model = transferModels.find(m => m.slug === product.slug);
  if (!model) return product;
  const name = transferName(model.code, ru);
  const summary = displays[model.slug][ru ? 1 : 0];
  // The generic 'Application' examples include unverified critical-load uses.
  const technicalSpecs = product.technicalSpecs?.filter(row =>
    row.label !== "Application" && row.label !== "Применение"
  );
  const description = ru
    ? model.code + " автоматически переключает питание между тремя вводами по приоритету. " + summary
    : model.code + " automatically switches between three power sources in priority order. " + summary;
  return { ...product, name, description, summary, technicalSpecs };
}

export function modelDetails(product: Product) {
  // Only Wi-Fi models have a dedicated parser for their own key/value lines.
  // An unspecified model rating must never fall back to a category default.
  const technicalSpecs = product.subCategorySlug === "smart-circuit-breaker"
    ? getProductTechnicalSpecs(product)
    : product.technicalSpecs ?? [];
  return { keyFeatures: product.specs.slice(0, 5), technicalSpecs };
}

export function transferDetails(product: Product, ru: boolean) {
  if (!transferModels.some(m => m.slug === product.slug)) return;
  return {
    applications: [],
    faq: ru ? [
      { q: "Чем отличаются дисплеи STATS-03, STATS-04 и STATS-05?",
        a: "Все три показывают напряжение на каждом вводе. STATS-04 и STATS-05 также показывают выходной ток. У STATS-05 есть и индикация выходного напряжения." },
      { q: "Что указать для расчёта цены на " + product.shortName + "?",
        a: "Укажите напряжение каждого ввода, приоритет источников, ток нагрузки, количество и страну поставки. Приложите однолинейную схему, если она есть." },
    ] : [
      { q: "How do the STATS-03, STATS-04 and STATS-05 displays differ?",
        a: "All three show the voltage on each input. STATS-04 and STATS-05 also show output current. STATS-05 adds an output voltage reading." },
      { q: "What should I send for a " + product.shortName + " quote?",
        a: "List the voltage of each input, source priority, load current, quantity and destination country. Include a single-line diagram if available." },
    ],
    quote: ru
      ? "Напряжение каждого ввода: \nПриоритет источников: \nТок нагрузки: \nКоличество и страна поставки: "
      : "Voltage of each input: \nSource priority: \nLoad current: \nQuantity and destination country: ",
  };
}
