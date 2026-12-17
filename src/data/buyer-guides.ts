// Keep editorial links separate from technical ratings and the CMS article body.
// The three entries are existing, published URLs from the search performance report.
export const buyerGuides = {
  "complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips": {
    product: "DC MCB",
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
} as const;

export function buyerGuide(slug: string) {
  return Object.hasOwn(buyerGuides, slug)
    ? buyerGuides[slug as keyof typeof buyerGuides]
    : undefined;
}

export const standardProductPages: Readonly<Record<string, string>> = {
  "AC MCB": "/products/ac-mcb",
  "DC MCB": "/products/dc-mcb",
  "AC SPD": "/products/ac-spd",
  "DC SPD": "/products/dc-spd",
  "PV Combiner Box": "/products/category/combiner-box",
  ATS: "/products/category/ats",
  "Energy Meter": "/products/category/energy-meter",
  "Voltage Protector": "/products/category/voltage-protector",
};
