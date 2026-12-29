import type { ProductCategory } from "@/data/site";

// Category identifiers stay in English for filtering and reporting.
const russianLabels: Record<ProductCategory, string> = {
  MCB: "Модульные автоматические выключатели (MCB)",
  MCCB: "Автоматические выключатели в литом корпусе (MCCB)",
  RCBO: "Дифференциальные автоматы (RCBO)",
  SPD: "Устройства защиты от импульсных перенапряжений (УЗИП)",
  ATS: "Устройства АВР (ATS)",
  "Combiner Box": "Щиты объединения строк PV",
  "Voltage Protector": "Реле напряжения",
  "Energy Meter": "Счётчики электроэнергии",
};

export function categoryLabel(category: ProductCategory, ru: boolean): string {
  return ru ? russianLabels[category] : category;
}
