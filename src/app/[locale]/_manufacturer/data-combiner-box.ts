import type { ManufacturerData } from "./types";

export const combinerBoxManufacturer: ManufacturerData = {
  slug: "combiner-box-manufacturer",
  category: "Combiner Box",
  productLabel: "Combiner Box",
  quoteTemplate: {
    en: "Please quote the PV combiner box to the following requirements.\nString inputs and separate outputs: \nDesign voltage and current per string: \nEnclosure and site conditions: \nEmpty enclosure, kit or wired assembly: \nDrawing reference, quantity and destination: ",
    ru: "Прошу рассчитать стоимость щита солнечных стрингов.\nЧисло входов и выходов: \nРасчётное напряжение и ток стринга: \nКорпус и условия эксплуатации: \nПустой корпус, комплект или щит в сборе: \nНомер чертежа, количество и страна поставки: ",
  },
  heroTitle: "PV Combiner Box Manufacturer for Custom Solar Projects",
  heroSubtitle: "Compare plastic and metal enclosures, define the scope of assembly and send a project drawing for review.",
  heroTags: ["Plastic and metal enclosures", "Parts kits", "Assembled boxes"],
  heroImage: "/assets/enclosures/enclosure-ms-mf.webp",

  checklistTitle: "What belongs in a combiner box quotation?",
  checklist: [
    { title: "String inputs and outputs", text: "List the incoming strings and separate outgoing circuits for each box. Mark the inverter inputs on the project drawing." },
    { title: "Electrical specification", text: "Provide the voltage and current figures from the approved design. Ask for a component schedule with an order code for each item." },
    { title: "Enclosure details", text: "Specify the material, mounting position, cable entries and exposure conditions. Request a dimensioned layout." },
    { title: "Supply and inspection scope", text: "Confirm whether the price includes internal wiring, labels, cable glands and inspection records. Ask which documents cover the assembled box." },
    { title: "Monitoring requirements", text: "Name the logger and required readings. Request the proposed interface details and sample data if monitoring is part of the project." },
  ],

  whyTitle: "How to compare custom combiner box offers",
  whyIntro: "Two boxes with the same number of inputs may differ in the output arrangement, supplied components and inspection scope. Review each offer against one drawing revision.",
  whyCards: [
    { title: "Component schedule", text: "Ask for manufacturer references and ratings for the components shown on the project drawing." },
    { title: "Enclosure layout", text: "Check the proposed mounting position, cable entries and service space against the site plan." },
    { title: "Assembly records", text: "Request a sample inspection record and confirm the link between each box reference and its drawing." },
  ],

  compare: {
    title: "How to review a project quotation",
    headers: ["What a complete offer identifies", "What to clarify"],
    rows: [
      { left: "String inputs and output groups", right: "Only a total string count" },
      { left: "Component list with references and quantities", right: "A single total without a parts list" },
      { left: "Enclosure and entry details covered by the evidence", right: "An enclosure rating with no configuration identified" },
      { left: "Wiring and labels included in the unit price", right: "Unclear distinction between a kit and an assembled box" },
      { left: "Drawing revision and inspection records", right: "A generic family drawing" },
    ],
  },

  scopeTitle: "Compare enclosures and specify the assembly",
  scopeIntro: "Start with the housing if the components are already selected. For an assembled box, include the string diagram and bill of materials.",
  series: [
    { label: "Plastic combiner boxes", meta: "Plastic enclosures", desc: "Review available space and cable entry positions.", href: "/products/plastic-box-series" },
    { label: "Metal combiner boxes", meta: "Metal enclosures", desc: "Check the mounting layout, finish and internal arrangement.", href: "/products/metal-box-series" },
    { label: "Assembly checklist", meta: "Order scope", desc: "Compare empty housings, component kits and wired assemblies.", href: "/guides/pv-combiner-box-guide#combiner-box-rfq" },
    { label: "Send a drawing", meta: "Project quotation", desc: "Attach the single-line diagram or parts list for a project enquiry.", href: "/resources/buyer-support#upload" },
  ],
  scopeNote:
    "Ask for separate prices for optional monitoring, spare parts and any substitutions. Use the same drawing revision for each quotation.",

  buyerTitle: "What export buyers usually need from a PV combiner box factory",
  buyerIntro:
    "Combiner boxes are typically ordered on a project basis, which means the technical scope varies by order. Buyers who have used low-quality combiner boxes on a previous project usually have a specific list of failures they want to prevent on the next one.",
  buyerBlocks: [
    {
      title: "Product consistency",
      items: ["Component ratings verified against the confirmed system voltage", "Gland torque and IP seal checked per enclosure", "Busbar cross-section and torque consistent", "SPD voltage class confirmed per pole", "Batch code and wiring diagram inside the enclosure"],
    },
    {
      title: "Certification clarity",
      items: ["Enclosure test reference and configuration", "Component reports matching the bill of materials", "Evidence for the assembled box and destination market"],
    },
    {
      title: "OEM and branding",
      items: ["Logo and project nameplate on the enclosure", "Custom wiring label and terminal marking language", "Enclosure colour per project specification", "Documentation package inside the enclosure", "Artwork proof before production"],
    },
    {
      title: "Commercial predictability",
      items: ["Lead time quoted per string count and voltage class", "Pricing inclusive of SPD and monitoring if specified", "Shipping dimensions confirmed for container planning", "Written policy on component substitution if a part is unavailable", "Batch documentation included with the shipment"],
    },
  ],

  oemTitle: "OEM combiner box workflow for project supply",
  oemIntro: "Combiner box orders are almost always project-specific. The OEM workflow starts with a technical specification, not a catalogue selection.",
  oemCards: [
    { title: "01 · Confirm system voltage and string count", text: "1000V or 1500V, number of strings, fuse rating per string and whether monitoring output is required — fixed in writing." },
    { title: "02 · Approve the component selection", text: "Fuse type and rating, DC breaker model, SPD Ucpv and enclosure IP rating confirmed against the system specification." },
    { title: "03 · Approve sample and wiring", text: "Assembled sample inspected; wiring diagram, gland torque and component ratings verified." },
    { title: "04 · Lock branding and documentation", text: "Enclosure nameplate, terminal marking, wiring label language and documentation package proofed." },
    { title: "05 · Agree the document set", text: "Confirm batch identification and the specific inspection records to include with the shipment." },
    { title: "06 · Maintain configuration for repeat orders", text: "Component specification and artwork revision held on file so future project orders match the approved build." },
  ],

  factoryTitle: "Factory capability, quality control, and documentation for combiner box supply",
  factoryIntro: "Ask where the box is assembled and which inspection records identify the individual unit or batch. Confirm the following points before placing a repeat order.",
  factoryBlocks: [
    {
      title: "Factory and production capability",
      items: ["Enclosure supplier and final assembly site", "Component selection by project specification", "Wiring and assembly checks", "Production schedule", "Document preparation and sign-off"],
    },
    {
      title: "Quality control and testing workflow",
      items: ["Incoming inspection on fuses, breakers, SPDs and glands", "Component rating verification against the project specification", "Wiring continuity and insulation resistance test per unit", "Gland torque check and IP seal verification", "String current monitoring output check if included", "Pre-shipment inspection against the approved wiring diagram"],
    },
  ],

  docsTitle: "Documentation, sample handling, and project-order control",
  docsIntro: "Confirm what the supplier can provide for the proposed configuration and agree on the delivery date for each document.",
  docsTable: {
    title: "Documentation checklist",
    headers: ["What to request", "Why it matters to the buyer"],
    rows: [
      { left: "Wiring diagram specific to the shipped string count and voltage", right: "Required by site installers and EPC engineers" },
      { left: "Enclosure test reference", right: "Compare the tested configuration with the proposed enclosure and cable entries" },
      { left: "Component certificates for fuses, DC breaker and SPD", right: "Each component needs to be rated for the system voltage; certificates confirm this" },
      { left: "Insulation resistance and continuity test record", right: "Pre-shipment verification that the assembled unit passes basic electrical tests" },
      { left: "Batch code inside the enclosure", right: "Makes a field issue traceable to the production run" },
      { left: "Declarations requested for the destination market", right: "Identify which assembly and components each document covers" },
    ],
  },

  standardsTitle: "How a reliable combiner box manufacturer should talk about standards",
  standardsIntro: "Ask the project engineer to identify the applicable requirements and editions. Check the scope of the assembly and component documents separately.",
  standardsTable: {
    title: "Standards and approvals",
    headers: ["Standard or document", "What it should cover"],
    rows: [
      { left: "IEC 62548", right: "Photovoltaic array design requirements — relevant for how the combiner box integrates into the string design" },
      { left: "Assembly documentation", right: "Confirm the applicable standard, edition and model references" },
      { left: "Enclosure rating", right: "Check which housing and cable entry configuration the report covers" },
      { left: "PV surge protective device", right: "Confirm the rated application and matching report reference" },
      { left: "IEC 60269 / IEC 60947-3", right: "Fuse and switch standards applicable to the string protection components" },
      { left: "Market-specific declarations", right: "Confirm the responsible party and the scope of each declaration" },
    ],
  },

  commercialTitle: "Commercial points to align before combiner box sample or quotation",
  commercialIntro: "Combiner box projects have more variables than catalogue products. Getting the configuration on paper before quotation prevents surprises on both sides.",
  commercialTable: {
    title: "Commercial alignment",
    headers: ["Point to align", "What to put in writing"],
    rows: [
      { left: "System voltage", right: "1000V or 1500V DC — drives all component specifications" },
      { left: "String count and fuse rating", right: "Number of input strings and fuse current per string based on module Isc" },
      { left: "SPD specification", right: "Ucpv per pole, Imax class and DC SPD standard" },
      { left: "Monitoring output", right: "Whether string current monitoring is included and output type" },
      { left: "Enclosure options", right: "IP rating, cable entry count, enclosure colour, nameplate language" },
      { left: "Lead time and batch size", right: "Project quantities, delivery schedule and batch documentation requirements" },
      { left: "Component substitution policy", right: "What happens if a specified component is unavailable at production time" },
    ],
  },

  faqTitle: "PV combiner box manufacturing questions buyers ask most",
  faq: [
    { q: "Can I order a PV combiner box from a drawing?", a: "Send the drawing revision, string count, outputs, enclosure requirements and destination. Identify the components that must remain unchanged and ask for a separate list of proposed substitutions." },
    { q: "How should I specify string fuses and surge protection?", a: "Include the project engineer’s component schedule, voltage and current requirements. Ask for the exact fuse and PV DC SPD references on the proposed bill of materials." },
    { q: "Does an enclosure rating apply to the assembled box?", a: "Request evidence for the quoted assembly, including the cable entries and sealing arrangement. Identify the model and configuration that each document covers." },
    { q: "Can the quotation include string monitoring?", a: "Specify the readings, logger and communication requirements. Request separate pricing and written confirmation of interface compatibility." },
    { q: "Which documents should be agreed before shipment?", a: "Ask about the wiring diagram, final component schedule, inspection records, labels and packing list. Agree which documents will accompany the delivery." },
  ],

  seoTitle: "PV Combiner Box Manufacturer | Custom Solar Assemblies",
  seoDescription: "Compare plastic and metal PV combiner boxes, specify string inputs and outputs, and submit a drawing for a component kit or wired assembly quote.",
  seoKeywords: ["combiner box manufacturer", "PV combiner box manufacturer", "solar combiner box manufacturer China", "OEM combiner box supplier", "1500V combiner box", "IP65 combiner box", "string combiner box factory"],
};
