// Display regions are percentages of the square source, in left/top/width/height order.
// Keep the original files unchanged. Measurements and report references belong to the quoted model.
type Region = [number, number, number, number];
const captions = {
  model: ["Catalogue view", "Вид модели"],
  label: ["Front markings", "Маркировка"],
  display: ["Display and controls", "Дисплей и кнопки"],
  terminals: ["Terminal detail", "Клеммы"],
  angle: ["Angled view", "Вид под углом"],
  side: ["Side markings", "Маркировка сбоку"],
  sizes: ["Outline dimensions", "Габаритный чертёж"],
  controls: ["Control reference", "Органы управления"],
  colours: ["Housing colours", "Цвета корпуса"],
  examples: ["Display options", "Варианты индикации"],
  empty: ["Empty enclosure examples · assembly quoted separately", "Примеры пустых корпусов · сборка по запросу"],
  layout: ["Project layout example · specify your enclosure separately", "Пример планировки проекта · уточните исполнение корпуса"],
  green: ["Green housing example · confirm the exact module", "Пример зелёного корпуса · уточните тип модуля"],
  white: ["White housing example · confirm the exact module", "Пример белого корпуса · уточните тип модуля"],
};
export type CatalogueView = { src: string; label: keyof typeof captions; crop?: Region; ratio?: number };
export function viewCaption(view: CatalogueView, ru: boolean) {
  return captions[view.label][ru ? 1 : 0];
}
const gallery = "/assets/products/gallery/";
const wifi = "/images/blog/smart-circuit-breaker-vs-traditional-breaker/";
const series = (file: string, label: CatalogueView["label"] = "model", crop?: Region): CatalogueView =>
  ({ src: gallery + file + ".webp", label, crop });

// Product-specific framing removes promotional copy without redrawing the switch or its markings.
const front: Record<string, Region> = {
  "ac-mcb-1p": [26, 19, 42, 70],
  "ac-mcb-3p": [21, 22, 59, 74],
  "dc-mcb-1p": [32, 8, 34, 71],
  "dc-mcb-3p": [17, 22, 66, 72],
  "pn2-va2": [51, 5, 43, 89],
  "pn2-va3": [52, 4, 43, 91],
  "pn2-va4": [8, 15, 75, 71],
  "pn2-va5": [51, 4, 44, 91],
  "pn2-vak": [51, 5, 44, 89],
  "pn2-vafdm": [49, 5, 44, 89],
  "czva1": [47, 9, 49, 86],
  "czva2": [50, 8, 45, 88],
  "czva3": [50, 8, 45, 89],
  "ats-st-2p": [49, 10, 45, 88],
  "ats-st-4p": [13, 11, 74, 87],
  "ats-w2r-2p": [6, 13, 88, 82],
  "ats-w2r-3p": [4, 13, 92, 79],
  "ats-w2r-4p": [1, 14, 98, 77],
  "stq1-2p": [4, 10, 92, 86],
  "stq1-3p": [1, 12, 98, 82],
  "stq1-4p": [0, 17, 100, 71],
  "stq2-2p": [1, 14, 98, 84],
  "stq2-3p": [0, 19, 100, 68],
  "stq2-4p": [0, 22, 100, 59],
  "d52-2068-energy-meter": [19, 21, 62, 69],
};
const custom: Record<string, CatalogueView[]> = {
  "ac-mcb-2p": [
    { src: "/assets/navigation/mcb.webp", label: "model" },
    { src: "/assets/navigation/mcb.webp", label: "label", crop: [26, 19, 48, 35] },
  ],
  "ac-mcb-4p": [series("ac-mcb-4p-2", "angle", [16, 26, 69, 61])],
  "dc-mcb-2p": [series("dc-mcb-2p-4", "angle", [23, 29, 53, 67])],
  "dc-mcb-4p": [series("dc-mcb-4p-4", "model", [6, 29, 48, 50])],
  "ac-spd-4p": [series("ac-spd-4p-4"), series("ac-spd-4p-4", "label", [6, 19, 88, 56])],
  "dc-spd-2p": [series("dc-spd-2p-1"), series("dc-spd-2p-1", "label", [24, 15, 51, 60])],
  "green-spd-series": [series("dc-spd-2p-1", "green")],
  "white-spd-series": [{ src: "/assets/home-products-normalized/spd.webp", label: "white" }],
  "plastic-box-series": [{ src: "/assets/enclosures/enclosure-ms-mf.webp", ratio: 1400 / 843, label: "empty" }],
  "metal-box-series": [{ src: "/assets/projects/mongolia-layout-1.webp", ratio: 971 / 365, label: "layout" }],
  "din-rail-energy-meter": [{ src: "/assets/navigation/energy-meter.webp", label: "model" }],
  "dds-series-energy-meter": [
    { src: "/assets/navigation/energy-meter.webp", label: "model" },
    { src: "/assets/navigation/energy-meter.webp", label: "display", crop: [27, 23, 46, 51] },
  ],
  "qy2p-display-meter": [series("qy2p-display-meter-1"), series("qy2p-display-meter-1", "display", [25, 18, 52, 58])],
  "add-single-phase-energy-meter": [series("add-meter-1", "model", [39, 18, 23, 72]), series("add-meter-5", "sizes")],
  "ddr-din-rail-meter": [series("ddr-meter-1", "examples"), series("ddr-meter-6", "sizes")],
  "dc-mccb": [series("dc-mccb-1"), series("dc-mccb-2", "terminals"), series("dc-mccb-3", "angle")],
  "1pn-rcbo": [
    { src: "/assets/navigation/rcbo.webp", label: "model" },
    { src: "/images/blog/rcbo-australia-new-zealand/rcbo-rear-wiring-diagram-as-nzs-61009-1.webp", label: "side" },
  ],
  "wifi-smart-mcb-1p": [{ src: wifi + "wifi-metering-voltage-current-protection.webp", label: "model" }],
  "wifi-smart-mcb-2p": [{ src: wifi + "wifi-smart-switch.webp", label: "model" }],
  "wifi-earthleakage-mcb": [{ src: wifi + "wifi-leakage-protection-30ma.webp", label: "model" }],
};
const extra: Record<string, CatalogueView> = {
  "pn2-vak": series("pn2-vak-6", "controls"),
  "pn2-vafdm": series("pn2-vafdm-4", "controls"),
  "ats-st-2p": series("ats-st-2p-3", "sizes"),
  "ats-st-4p": series("ats-st-4p-3", "sizes"),
};
export function catalogueViews(slug: string, fallback: string): CatalogueView[] {
  if (slug === "ac-spd" || slug === "dc-spd") return custom[slug === "ac-spd" ? "ac-spd-4p" : "dc-spd-2p"];
  if (custom[slug]) return custom[slug];
  if (/^stats-0[3-6]$/.test(slug)) {
    return [series(slug + "-1", "model", [8, 10, 74, 77]),
      series(slug + "-1", "display", [9, 27, 72, 43]),
      series(slug + (slug === "stats-05" ? "-8" : "-7"), "controls")];
  }
  if (front[slug]) {
    const first = series(slug + "-1", slug === "pn2-va4" ? "colours" : "model", front[slug]);
    return extra[slug] ? [first, extra[slug]] : [first];
  }
  return [{ src: fallback, label: "model" }];
}
