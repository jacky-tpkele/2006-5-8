// Keep editorial links separate from technical ratings and the CMS article body.
// Existing published articles connect to a matching model list and quote checklist.
export const buyerGuides = {
  "complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips": {
    product: "DC MCB",
    comparison: {
      heading: ["DC circuit breaker selection", "Подбор автоматов постоянного тока"],
      links: [
        ["/guides/dc-mcb-selection-guide#dc-mcb-vs-mccb", "Compare DC MCB vs MCCB", "Сравнить DC MCB и MCCB (EN)"],
        ["/products/dc-mccb", "PVM3 DC MCCB", "DC MCCB серии PVM3"],
      ],
    },
    title: "What Is a DC Circuit Breaker? Operation and Selection",
    description: "Learn how a DC circuit breaker works and which ratings to check. Compare DC MCB pole options and request a model-specific wiring diagram.",
  },
  "how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems": {
    product: "DC MCB",
    title: "How to Choose a DC MCB for Solar PV and Battery Storage",
    description: "Compare voltage, current, pole count and breaking capacity for solar and battery projects. See which project details to send for a DC MCB quote.",
  },
  "ac-miniature-circuit-breaker-mcb-technical-guide-to-ratings-curves-selection-202": {
    product: "AC MCB",
    title: "AC MCB Ratings and Trip Curves | Selection Guide",
    description: "Understand AC miniature circuit breaker ratings and trip curves. Compare AC MCB options and request the datasheet for a specific model.",
  },
  "smart-circuit-breaker-vs-traditional-breaker": {
    product: "Smart Wi-Fi MCB",
    comparison: {
      heading: ["Wi-Fi breaker selection and pricing for US projects", "Подбор и цены автоматов Wi-Fi для США"],
      links: [
        ["/products/smart-circuit-breaker#us-wifi-sample", "Compare supplier quotes for the US", "Сравнить предложения для США"],
        ["/tools/wifi-breaker-oem-checklist", "Review an OEM sample", "Проверить образец OEM"],
      ],
    },
    title: "Smart Circuit Breaker vs Traditional Breaker",
    description: "Compare remote switching, energy monitoring and protective functions. See what to verify on a Wi-Fi breaker sample before replacing a conventional MCB.",
  },
  "ats-selection-guide-for-reliable-power-transfer": {
    product: "ATS",
    title: "Automatic Transfer Switch Selection for Backup Power",
    description: "Explore how an automatic transfer switch works and which project details help you compare mains and backup power options.",
  },
  "overload-voltage-protector-how-it-works-how-to-choose": {
    product: "Voltage Protector",
    title: "Overload and Voltage Protectors | Operation and Selection",
    description: "Review what an overload and voltage protector monitors. Compare overvoltage, undervoltage and current functions before requesting a model.",
  },
} as const;

export const inquiryGuides = {
  "AC MCB": ["/guides/ac-mcb-selection-guide#c-curve-quote", "C-curve price checklist", "Запрос цены для кривой C"],
  "DC MCB": ["/guides/dc-mcb-selection-guide#battery-breaker-rfq", "Battery breaker checklist", "Запрос для АКБ"],
  "Smart Wi-Fi MCB": ["/guides/wifi-circuit-breaker-buying-guide#sample-request", "Sample and kWh checklist", "Образцы и учёт энергии"],
  ATS: ["/guides/ats-selection-guide#ats-source-check", "Check ATS sources", "Уточнить источники АВР"],
  "Voltage Protector": ["/guides/voltage-protector-selection-guide#voltage-protector-rfq", "Voltage protector checklist", "Подбор реле напряжения"],
} as const;

export function buyerGuide(slug: string) {
  return Object.hasOwn(buyerGuides, slug)
    ? buyerGuides[slug as keyof typeof buyerGuides]
    : undefined;
}

export const standardProductPages: Readonly<Record<string, string>> = {
  "AC MCB": "/products/ac-mcb",
  "DC MCB": "/products/dc-mcb",
  "Smart Wi-Fi MCB": "/products/category/mcb/smart-circuit-breaker",
  "AC SPD": "/products/ac-spd",
  "DC SPD": "/products/dc-spd",
  "PV Combiner Box": "/products/category/combiner-box",
  ATS: "/products/category/ats",
  "Energy Meter": "/products/category/energy-meter",
  "Voltage Protector": "/products/category/voltage-protector",
};
