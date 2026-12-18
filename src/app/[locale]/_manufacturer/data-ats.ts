import type { ManufacturerData } from "./types";

export const atsManufacturer: ManufacturerData = {
  slug: "ats-manufacturer",
  category: "ATS",
  productLabel: "ATS",
  quoteTemplate: {
    en: "Please confirm the ATS model and the ratings of the power and control circuits.\nNormal source and voltage: \nBackup source and voltage: \nFrequency and phase count: \nPoles, neutral arrangement and rated current: \nQuantity and destination: ",
    ru: "Прошу подтвердить модель АВР и параметры силовой цепи и цепи управления.\nОсновной ввод и напряжение: \nРезервный ввод и напряжение: \nЧастота и число фаз: \nЧисло полюсов, нейтраль и номинальный ток: \nКоличество и страна поставки: ",
  },
  heroTitle: "Automatic Transfer Switch Manufacturer for OEM and Panel Orders",
  heroSubtitle: "Compare ATS-ST, W2R, STQ1 and STQ2 transfer switches and request a drawing for your panel.",
  heroTags: ["2P / 3P / 4P", "PC class", "CB class"],
  heroImage: "/assets/products/gallery/ats-st-2p-1.webp",

  checklistTitle: "What should I send an ATS supplier?",
  checklist: [
    { title: "Source and control voltages", text: "For a 110 V ATS enquiry, identify which circuit the voltage refers to. Give the normal and backup source details and any separate controller supply. Ask for the exact order code and a matching nameplate." },
    { title: "Pole count and neutral arrangement", text: "Include the approved single-line drawing. Ask the supplier to mark the switched poles and neutral arrangement on the proposed drawing." },
    { title: "Transfer sequence", text: "Describe the two sources, the preferred source and any required transfer and return delays. Request the timing information for the proposed version." },
    { title: "Model and test records", text: "Request the report reference, model list and current rating covered by the evidence. Check that the order suffix appears in the supplied documents." },
    { title: "Panel layout", text: "Share the available mounting space. Ask for the outline dimensions and terminal drawing before approving the sample." },
  ],

  whyTitle: "How to compare ATS suppliers",
  whyIntro: "Use the same source details and panel drawing for each quotation. Check that the model code on the sample, drawing and test documents agrees.",
  whyCards: [
    { title: "Transfer performance", text: "Ask how the supplier records transfer timing and which source conditions apply to those measurements." },
    { title: "Control circuit", text: "Request the controller reference and the supply options associated with the mechanism." },
    { title: "Project documents", text: "Identify the documents the project owner needs and confirm their coverage before releasing an order." },
  ],

  compare: {
    title: "How to review two ATS quotations",
    headers: ["What a complete offer identifies", "What to clarify"],
    rows: [
      { left: "Normal, backup and control supply ratings", right: "One voltage with no circuit identified" },
      { left: "Transfer timing and the conditions of the test", right: "A transfer time without a measurement reference" },
      { left: "Model, pole count and rating in the report", right: "Only a family name on the report" },
      { left: "Controller version and settings documentation", right: "Adjustability mentioned without a range" },
      { left: "Approved terminal drawing and revision", right: "A general product photo" },
    ],
  },

  scopeTitle: "ATS product families by class and pole configuration",
  scopeIntro:
    "TPKELE offers PC-class and CB-class automatic transfer switch families for different low-voltage power transfer applications. Select a product family first, then confirm the required pole configuration, rated current, neutral switching method and project requirements.",
  series: [
    { label: "ATS-ST Series", meta: "PC Class · 2P / 4P", desc: "Compact PC-class automatic transfer switches for applications requiring fast source transfer.", image: "/assets/products/gallery/ats-st-2p-1.webp", href: "/products/ats?series=ats-st" },
    { label: "ATS-W2R Series", meta: "PC Class · 2P / 3P / 4P", desc: "PC-class ATS family with multiple pole configurations for single-phase and three-phase systems.", image: "/assets/products/gallery/ats-w2r-2p-1.webp", href: "/products/ats?series=ats-w2r" },
    { label: "STQ1 Series", meta: "CB Class · 2P / 3P / 4P", desc: "CB-class motorized automatic transfer switches for low-voltage distribution applications.", image: "/assets/products/gallery/stq1-2p-1.webp", href: "/products/ats?series=stq1" },
    { label: "STQ2 Series", meta: "CB Class · 2P / 3P / 4P", desc: "CB-class automatic transfer switch family with multiple pole configurations for power distribution systems.", image: "/assets/products/gallery/stq2-2p-1.webp", href: "/products/ats?series=stq2" },
  ],
  scopeNote:
    "Note: PC-class and CB-class ATS products have different operating characteristics and application requirements. Confirm the ATS class, pole count, rated current, system voltage and neutral switching requirements before requesting a sample or quotation.",

  buyerTitle: "What export buyers usually need from an ATS factory",
  buyerIntro:
    "ATS is installed in critical-power applications where a changeover failure is a site incident. Buyers who work in these markets need documentation and testing that reflects actual production, not just the engineering sample.",
  buyerBlocks: [
    {
      title: "Product consistency",
      items: ["Actuator mechanism and spring force held constant across batches", "Transfer time verified per lot", "Voltage sensing thresholds stable across production runs", "Terminal torque and DIN rail fit unchanged", "Batch code printed and traceable"],
    },
    {
      title: "Certification clarity",
      items: ["Applicable standard and edition", "Report scope and covered models", "Neutral switching diagram", "Declarations requested by the destination market"],
    },
    {
      title: "OEM and branding",
      items: ["Logo on housing face and front panel", "Custom label and packaging language", "Panel cutout dimensions confirmed before artwork", "Artwork proof before production", "Consistent marking across repeat orders"],
    },
    {
      title: "Commercial predictability",
      items: ["Lead time quoted for sample and mass order", "Pricing by pole count and class", "Repeat order price held for an agreed window", "Shipping carton dimensions confirmed early", "Written policy on batch review"],
    },
  ],

  oemTitle: "OEM automatic transfer switch workflow for branded supply",
  oemIntro: "ATS OEM work follows the same staged sign-off as any electromechanical component, with an additional step to confirm the control circuit settings for the application.",
  oemCards: [
    { title: "01 · Confirm class and configuration", text: "PC or CB class, pole count, rated current, neutral overlap or break-before-make — fixed in writing." },
    { title: "02 · Approve sample and transfer test", text: "Sample produced on production tooling; transfer time and voltage threshold data attached to the sample record." },
    { title: "03 · Lock the branding", text: "Logo, label, panel cutout drawing and carton marking proofed as files." },
    { title: "04 · Set the inspection rule", text: "Transfer time check, contact resistance and acceptance limits agreed before the run." },
    { title: "05 · Confirm documents", text: "Agree on the batch identification and which inspection records will accompany the shipment." },
    { title: "06 · Maintain across repeat orders", text: "Same actuator specification and artwork revision so later orders match the first." },
  ],

  factoryTitle: "Factory capability, quality control, and documentation for ATS supply",
  factoryIntro: "Ask the supplier to explain the production and inspection steps for the proposed model. Use this list to identify the records needed for your order.",
  factoryBlocks: [
    {
      title: "Factory and production capability",
      items: ["Location of final assembly and calibration", "Controller and actuator references", "Capacity for repeat orders", "Traceability from component lots to finished products"],
    },
    {
      title: "Quality control and testing workflow",
      items: ["Incoming inspection on actuators and contacts", "Transfer time verification per lot", "Voltage sensing threshold check", "Insulation resistance and dielectric test", "Mechanical endurance sampling", "Pre-shipment sampling against approved acceptance rule"],
    },
  ],

  docsTitle: "Documentation, sample handling, and repeat-order control for ATS buyers",
  docsIntro: "Critical-power applications require documentation that can be presented to a building inspector or an EPC engineer. Confirm the document set before production, not on delivery.",
  docsTable: {
    title: "Documentation checklist",
    headers: ["What to request", "Why it matters to the buyer"],
    rows: [
      { left: "Applicable test report for the quoted class and rating", right: "Compare the report scope with the project specification" },
      { left: "Certificate naming exact class, poles and current", right: "Prevents a mismatch between the document and the goods" },
      { left: "Sample record with transfer time data", right: "Reference if a later batch shows different changeover behaviour" },
      { left: "Control circuit threshold documentation", right: "Allows the buyer to set voltage windows correctly on site" },
      { left: "Artwork revision number on file", right: "Stops label and marking drift between orders" },
      { left: "Inspection and acceptance rule in writing", right: "Turns pre-shipment checking into a defined pass or fail" },
    ],
  },

  standardsTitle: "How a reliable ATS manufacturer should talk about standards",
  standardsIntro: "Identify the documents requested by the project owner and destination market. Confirm which records are available for the exact configuration.",
  standardsTable: {
    title: "Standards and approvals",
    headers: ["Standard or document", "What it should cover"],
    rows: [
      { left: "IEC 60947-6-1", right: "Low voltage switchgear — transfer switching equipment, covering PC and CB class" },
      { left: "CE marking", right: "Declaration with test evidence for the class, pole count and rated current supplied" },
      { left: "RoHS / REACH", right: "Material compliance for the shipped build" },
      { left: "Neutral handling documentation", right: "Overlap or break-before-make behaviour stated and tested" },
      { left: "Factory quality system", right: "Process control linking calibration records to batch codes" },
      { left: "Test report traceability", right: "Report references the class, poles and rating on your order" },
    ],
  },

  commercialTitle: "Commercial points to align before ATS sample or quotation",
  commercialIntro: "ATS projects tend to have tighter delivery windows than commodity components. Getting the technical scope and documentation requirements on file early avoids last-minute delays.",
  commercialTable: {
    title: "Commercial alignment",
    headers: ["Point to align", "What to put in writing"],
    rows: [
      { left: "Class and configuration", right: "PC or CB class, pole count, rated current, neutral handling" },
      { left: "Voltage sensing range", right: "Threshold adjustability range and default factory settings" },
      { left: "Sample terms", right: "Lead time, cost treatment and whether sample binds mass production" },
      { left: "Lead time", right: "Separate figures for sample and mass order" },
      { left: "Packaging", right: "Individual box or bulk, language, carton marking" },
      { left: "Inspection", right: "Transfer time check, contact resistance and acceptance limit" },
      { left: "After-sales handling", right: "How a batch review is raised and what replacement path applies" },
    ],
  },

  faqTitle: "ATS manufacturing questions buyers ask most",
  faq: [
    { q: "Can I request a 110 V automatic transfer switch?", a: "Yes. Include both source voltages, control supply, frequency, current and pole count in the request. Ask for confirmation of the exact version before ordering. A catalogue photo alone cannot establish the operating voltage." },
    { q: "How do I compare PC-class and CB-class ATS quotations?", a: "Start with the class on the project specification. Request each proposed model’s switching ratings, protection arrangement and supporting documents for review by the panel designer." },
    { q: "What determines how the neutral is switched?", a: "Send the project drawing and required neutral arrangement. Ask the supplier to confirm the pole diagram and switching sequence for the quoted version." },
    { q: "Are voltage thresholds adjustable?", a: "Ask for the sensing ranges, available settings and controller manual for the exact model. These details may vary by version." },
    { q: "Which documents can I request for a tender?", a: "List the required standard and edition, model drawings and test evidence. Ask the supplier to confirm what is available and which models each document covers." },
    { q: "Can I request a private-label sample?", a: "Include the label artwork, packaging requirements and order quantity. Ask about minimum quantities and separate sample and production lead times." },
  ],

  seoTitle: "Automatic Transfer Switch Manufacturer | 2P–4P ATS",
  seoDescription: "Compare ATS-ST, W2R, STQ1 and STQ2 transfer switches. For a 110 V ATS request, confirm both power sources, control voltage and pole count before ordering.",
  seoKeywords: ["ATS manufacturer", "automatic transfer switch manufacturer", "OEM ATS supplier", "transfer switch factory China", "PC class ATS", "CB class ATS", "dual power transfer switch"],
};
