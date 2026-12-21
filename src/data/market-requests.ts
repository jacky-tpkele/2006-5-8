export const marketRequests = {
  us: {
    market: "United States", product: "smart-circuit-breaker", application: "Residential", buyer: "OEM Brand Owner",
    path: "/products/smart-circuit-breaker", id: "us-wifi-sample", label: "Wi-Fi circuit breaker",
    detail: "Compare the radio module, app and nameplate on a private-label sample."
  },
  in: {
    market: "India", product: "ac-mcb", application: "Power Distribution", buyer: "Panel Builder",
    path: "/products/ac-mcb", id: "india-mcb-ratings", label: "AC MCB ratings",
    detail: "Turn the panel schedule into a priced bill of quantities, one rating per line."
  },
  gb: {
    market: "United Kingdom", product: "voltage-protector", application: "Commercial", buyer: "Distributor",
    path: "/voltage-protector-manufacturer", id: "uk-voltage-protection", label: "Voltage protectors",
    detail: "Separate panel and plug-in enquiries and check the destination on the paperwork."
  },
  au: {
    market: "Australia", product: "rcbo", application: "Residential", buyer: "Distributor",
    path: "/products/rcbo-australia-new-zealand", id: "type-a-documents", label: "Type A RCBO",
    detail: "Match the exact 1P+N order code with a sample label and the models in the test report."
  },
} as const;

export type BuyerMarket = keyof typeof marketRequests;

export function advisorHref(key: BuyerMarket) {
  const { market, product, application, buyer } = marketRequests[key];
  const query = new URLSearchParams({ product, market, application, buyer });
  return `/resources/market-access-advisor?${query}#advisor`;
}
