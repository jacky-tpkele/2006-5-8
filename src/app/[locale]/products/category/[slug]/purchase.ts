import { guideVisuals } from "@/data/guides/images";

const spd = guideVisuals["dc-spd-selection-guide"];
export function spdExample(slug: string) {
  if (slug === "dc-spd") return spd.cover;
  if (slug === "ac-spd") return spd.detail;
}

// Identify the example shown on the category page separately from the order scope.
export function purchaseExample(slug: string, ru: boolean) {
  switch (slug) {
    case "energy-meter":
      return {
        photo: guideVisuals["din-rail-energy-meter-guide"].cover,
        caption: ru ? "DDS662 · Однофазный счётчик" : "DDS662 · Single-phase kWh meter",
        href: "/guides/din-rail-energy-meter-guide#energy-meter-rfq",
        action: ru ? "Запросить образец и протокол испытаний (EN)" : "Meter sample and test report checklist",
        title: ru ? "Счётчики на DIN-рейку | Сравнение моделей и запрос образца" : "DIN Rail Energy Meters | Compare Models & Request Samples",
        description: ru
          ? "Сравните показания счётчиков на DIN-рейку, варианты подключения и интерфейсы. Запросите цену образца, партии и документы о точности для выбранной модели."
          : "Compare DIN rail kWh meters by phase, current input and reading method. Request sample and batch prices, Modbus details or accuracy reports for your model.",
      };
    case "combiner-box":
      return {
        photo: guideVisuals["pv-combiner-box-guide"].cover,
        caption: ru ? "Пример пустых корпусов MS и MF. Комплектацию и степень защиты согласуют отдельно."
          : "Empty MS and MF enclosures. Confirm the required rating and components for a wired box.",
        href: "/guides/pv-combiner-box-guide#combiner-box-rfq",
        action: ru ? "Запросить расчёт щита по схеме стрингов (EN)" : "PV combiner box quote checklist",
        title: ru ? "Сборные щиты для солнечных панелей | Входы и комплектация" : "PV Combiner Boxes | String Inputs, Enclosures & Pricing",
        description: ru
          ? "Укажите число стрингов, выходов и модель инвертора. Сравните цены на корпус, комплект аппаратов и щит в сборе по вашей схеме."
          : "Specify string inputs, inverter outputs and enclosure requirements. Compare a PV combiner box parts kit with a wired assembly and request pricing by drawing.",
      };
    case "spd":
      return {
        photo: spd.cover,
        caption: ru ? "УЗИП DC · Два полюса" : "Two-pole DC SPD for PV applications",
        href: "/guides/dc-spd-selection-guide#spd-replacement-rfq",
        action: ru ? "Подбор сменного модуля УЗИП DC (EN)" : "DC SPD replacement cartridge checklist",
      };
  }
}
