import ru from "./content.ru.json";
import type { CompareTable, ManufacturerData } from "./types";

// Keep product codes, images, inquiry identifiers and destinations in the catalogue.
const names: Record<string, string> = {
  "ats-manufacturer": "АВР",
  "combiner-box-manufacturer": "щиты объединения стрингов",
  "energy-meter-manufacturer": "счётчики электроэнергии",
  "mcb-manufacturer": "модульные автоматы",
  "spd-manufacturer": "УЗИП",
  "voltage-protector-manufacturer": "реле напряжения",
};

export function localizeManufacturer(source: ManufacturerData, locale: string): ManufacturerData {
  if (locale !== "ru") return source;
  const content = ru[source.slug as keyof typeof ru];
  if (!content) return source;
  const { series, ...copy } = content;
  const name = names[source.slug];
  return {
    ...source,
    ...copy,
    category: name,
    productLabel: name,
    series: source.series.map((model, i) => ({ ...model, ...series[i] })),
    compare: table(copy.compare),
    docsTable: table(copy.docsTable),
    standardsTable: table(copy.standardsTable),
    commercialTable: table(copy.commercialTable),
  };
}

function table(value: Omit<CompareTable, "headers"> & { headers: string[] }): CompareTable {
  const [left, right] = value.headers;
  return { ...value, headers: [left, right] };
}
