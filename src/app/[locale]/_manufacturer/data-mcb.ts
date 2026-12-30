import type { ManufacturerData } from "./types";

export const mcbManufacturer: ManufacturerData = {
  slug: "mcb-manufacturer",
  category: "MCB",
  productLabel: "MCB",
  quoteTemplate: {
    en: "Destination and delivery terms: \nOne line per item — AC or DC, voltage, poles, current, trip curve, breaking capacity, standard, quantity: \nSample quantities: \nLogo and packaging needs: \nPlease quote each order code and minimum quantity. Separate sample, batch and OEM costs and confirm which items can share a shipment.",
    ru: "Страна, город и условия поставки: \nПо каждой позиции — AC или DC, напряжение, число полюсов, ток, характеристика, отключающая способность, стандарт, количество: \nКоличество образцов: \nЛоготип и упаковка: \nУкажите цену и минимальную партию по каждому артикулу. Отдельно укажите стоимость образцов, партии и оформления OEM. Какие позиции можно отгрузить вместе?",
  },
  heroTitle: "AC and DC MCB Manufacturer for Distributor Orders",
  heroSubtitle: "Send the model list for a stock order, a sample request or a private label quotation.",
  heroTags: ["AC and DC", "Distributor orders", "OEM packaging"],
  heroImage: "/assets/landing/circuit-breakers/factory-1.webp",

  checklistTitle: "How to compare AC MCB supplier quotes",
  checklist: [
    {
      title: "C curve MCB pricing",
      text: "Give each supplier the same voltage, pole count, rated current, trip curve, breaking capacity and standard. Ask for a unit price and minimum order quantity (MOQ) for each line at your requested volume.",
    },
    {
      title: "Mixed ratings and carton quantities",
      text: "List each rating separately. Ask which lines count toward a combined minimum, how many units fit one carton and whether partial cartons change the price.",
    },
    {
      title: "Separate sample and batch costs",
      text: "Request separate prices for samples, delivery, stock units and custom packaging. Ask which one-time charges apply again on a repeat order.",
    },
    {
      title: "AC and DC documentation",
      text: "Mark each item AC or DC and ask for its order code, ratings and drawing. Flag any difference from your project specification before approving the sample.",
    },
    {
      title: "Delivery terms",
      text: "Use the same destination, delivery terms and currency for each offer. Check the quote expiry date and which freight charges are included.",
    },
  ],

  whyTitle: "Build a mixed order for your distribution business",
  whyIntro: "A stock order can include several pole counts, current ratings and carton sizes. Use one row per item so your purchasing and warehouse teams can check the same list.",
  whyCards: [
    { title: "First stock order", text: "Send the quantity you expect to buy per model. Ask for a price at that quantity and the next available price break." },
    { title: "Trial order", text: "Identify the models you want to sample. Ask for the sample cost, dispatch date and any credit toward a later order." },
    { title: "Replenishment", text: "Quote the previous purchase order and order codes. Ask for a list of changes to price, specification, packing or lead time." },
  ],

  compare: {
    title: "What to check on a factory or distributor quotation",
    headers: ["Ready to compare", "Clarify with the supplier"],
    rows: [
      { left: "Unit price for each order code at the requested volume", right: "One average price across several ratings" },
      { left: "Minimum per model and any mixed-order conditions", right: "A total minimum without a breakdown" },
      { left: "Sample, artwork, packaging and shipping costs shown separately", right: "A bundled price with unspecified extras" },
      { left: "Availability and dispatch dates for each line", right: "One date with no explanation of backorders" },
    ],
  },

  scopeTitle: "AC and DC miniature circuit breakers by pole count",
  scopeIntro: "Open a model to review its specifications. For a distributor price list, include your own stock code next to each requested model.",
  series: [
    { label: "AC MCB 1P", meta: "Single-pole AC model", href: "/products/ac-mcb-1p" },
    { label: "AC MCB 2P", meta: "Two-pole AC model", href: "/products/ac-mcb-2p" },
    { label: "AC MCB 3P", meta: "Three-pole AC model", href: "/products/ac-mcb-3p" },
    { label: "AC MCB 4P", meta: "Four-pole AC model", href: "/products/ac-mcb-4p" },
    { label: "DC MCB 1P", meta: "Single-pole DC model", href: "/products/dc-mcb-1p" },
    { label: "DC MCB 2P", meta: "Two-pole DC model", href: "/products/dc-mcb-2p" },
    { label: "DC MCB 3P", meta: "Three-pole DC model", href: "/products/dc-mcb-3p" },
    { label: "DC MCB 4P", meta: "Four-pole DC model", href: "/products/dc-mcb-4p" },
  ],
  scopeNote: "For a PV or battery project, include the circuit reference from the drawing and request a wiring diagram for the exact DC model.",

  buyerTitle: "Details to send with your stock list",
  buyerIntro: "For multiple destinations, group the items by market so each quotation can specify its documentation and packaging.",
  buyerBlocks: [
    { title: "Product", items: ["Your stock code or drawing number", "Electrical ratings and standard", "Quantity per line"] },
    { title: "Order", items: ["Sample and initial batch quantities", "Preferred shipment date", "Destination and delivery terms"] },
    { title: "Packaging", items: ["Stock or private label", "Label language and barcode", "Units per box and boxes per carton"] },
    { title: "Repeat supply", items: ["Previous order reference", "Approved artwork revision", "Any changes since the previous order"] },
  ],

  oemTitle: "Planning a private label MCB order",
  oemIntro: "Ask for a standard product quote alongside the OEM option to see the additional cost and timing of customization.",
  oemCards: [
    { title: "01 · Choose models", text: "Mark which order codes require your branding." },
    { title: "02 · Review samples", text: "Check the sample code against the proposed specification and keep the approved reference." },
    { title: "03 · Prepare artwork", text: "Supply logo files, languages and barcode data. Ask for a proof showing the label layout." },
    { title: "04 · Confirm costs", text: "Check setup fees, printing minimums and the price per printed carton." },
    { title: "05 · Approve packing", text: "Confirm the artwork revision, carton quantity and shipping marks in writing." },
    { title: "06 · Reorder", text: "Send the previous order number and flag any revised labels or packaging." },
  ],

  factoryTitle: "Questions for a production review",
  factoryIntro: "Agree on the records you need before placing a batch order.",
  factoryBlocks: [
    { title: "Before production", items: ["Which sample identifies the approved version?", "How will changes to the specification be recorded?", "When can each line be ready?"] },
    { title: "Before dispatch", items: ["Which inspections are included?", "What batch reference will appear on the cartons?", "Which records can accompany the shipment?"] },
  ],

  docsTitle: "Documents for model and batch checks",
  docsIntro: "Ask which documents are available for your exact item and market. List any required documents on the purchase order.",
  docsTable: {
    title: "Document checklist",
    headers: ["Requested record", "What to verify"],
    rows: [
      { left: "Datasheet and drawing", right: "Model code, dimensions and electrical ratings" },
      { left: "Available test report", right: "Which versions and ratings the report covers" },
      { left: "Sample approval", right: "Order code and approval date" },
      { left: "Packaging proof", right: "Label language, barcode and artwork revision" },
    ],
  },

  standardsTitle: "Matching documents to your market",
  standardsIntro: "Include the standard and edition requested by your customer. Confirm the scope of any available evidence before agreeing to a substitution.",
  standardsTable: {
    title: "Document scope",
    headers: ["Reference in your request", "Question to ask"],
    rows: [
      { left: "Applicable standard", right: "Which standard and edition does the submitted report reference?" },
      { left: "Tested model", right: "Does the report cover the quoted pole count and ratings?" },
      { left: "Market documents", right: "Which declarations or approvals are available for this version and destination?" },
    ],
  },

  commercialTitle: "Compare the cost of the first order and the reorder",
  commercialIntro: "For each offer, multiply the unit price by the quantity on each line. Add the quoted packaging, setup and delivery costs once. Check which costs recur.",
  commercialTable: {
    title: "Commercial terms",
    headers: ["Cost or condition", "Ask for written confirmation"],
    rows: [
      { left: "Order minimum", right: "Minimum by code, rating, artwork or total order" },
      { left: "Mixed cartons", right: "Allowed combinations and any handling charge" },
      { left: "Repeat pricing", right: "Quote validity and the quantities needed for the same unit price" },
      { left: "Split shipment", right: "Dispatch dates and freight cost for each shipment" },
    ],
  },

  faqTitle: "MCB wholesale and OEM questions",
  faq: [
    {
      q: "How do I compare AC MCB supplier prices for a C curve breaker?",
      a: "Ask each factory to price the same C curve model specification and quantities. Match the voltage, rated current, pole count, breaking capacity and standard. Compare unit prices on the same delivery terms, then add the stated packing and shipping charges.",
    },
    {
      q: "Can I combine AC and DC MCBs in one distributor order?",
      a: "Send both groups on one list with separate quantities. Ask which models can ship together and whether the minimum applies to each order code, carton or combined order. Confirm any extra charges for mixed cartons.",
    },
    {
      q: "What is the minimum order quantity for each model?",
      a: "Request a written minimum per order code and a separate minimum for each printed label or box design. Include your starting quantity so the quote can identify any shortfall.",
    },
    {
      q: "Can I request samples before ordering private label packaging?",
      a: "Specify the sample quantity and whether you need stock or branded samples. Ask for separate sample, artwork, packaging and delivery charges and confirm when you can review a proof.",
    },
    {
      q: "What should I send for a repeat order?",
      a: "Include the previous purchase order, model codes, artwork revision and new quantities. Ask for a revised price, dispatch schedule and written notice of any substitutions.",
    },
  ],

  seoTitle: "MCB Manufacturer | AC and DC Wholesale and OEM Orders",
  seoDescription: "Compare AC MCB supplier prices by trip curve, pole count and quantity. Request a mixed AC and DC order quote with minimums per model and separate OEM costs.",
  seoKeywords: ["MCB manufacturer", "AC MCB supplier", "DC MCB supplier", "MCB distributor orders", "OEM MCB"],
};
