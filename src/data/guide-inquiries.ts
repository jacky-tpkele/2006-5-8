// Section IDs keep each checklist next to the relevant buying decision.
type Checklist = {
  subject: string;
  introduction?: string;
  details: string[];
  documents: string[];
};

export const guideInquiries: Readonly<Record<string, Checklist | undefined>> = {
  "sample-request": {
    subject: "Wi-Fi sample and export quote",
    details: ["Model or panel space", "Supply voltage and frequency", "Sample and order quantities"],
    documents: [
      "App screens showing kWh readings and history",
      "Terminal drawing and relay configuration",
      "Offline operation and restart behaviour",
      "Available test reports and private label options",
    ],
  },
  "voltage-protector-rfq": {
    subject: "Overvoltage and undervoltage protection quote",
    details: ["Model or load", "Voltage and phase arrangement", "Quantity"],
    documents: [
      "Adjustable voltage limits and reset delay",
      "Switching ratings and contactor requirements",
      "Wiring diagram and dimensions",
      "Label options and sample lead time",
    ],
  },
  "c-curve-quote": {
    subject: "C-curve MCB pricing",
    details: ["Voltage, frequency and poles", "Rated current and breaking capacity", "Quantity per rating"],
    documents: [
      "Time-current curve for the quoted model",
      "Breaking capacity at the specified voltage",
      "Prices by quantity and sample lead time",
      "Label and packaging options",
    ],
  },
  "ats-source-check": {
    subject: "Transfer switch project quote",
    details: ["Preferred and alternative sources", "Load and supply details", "Required quantity"],
    documents: [
      "Transfer switch dimensions and ratings",
      "Source sensing and generator controls",
      "Transfer sequence and timing",
      "Separate price for an assembled ATS panel",
    ],
  },
  "battery-breaker-rfq": {
    subject: "Battery circuit breaker quote",
    details: ["Maximum DC voltage", "Design current and fault level", "Quantity"],
    documents: [
      "DC breaking capacity at the specified voltage",
      "Pole configuration and polarity diagram",
      "Suitability for charge and discharge currents",
      "Enclosure dimensions and lead time",
    ],
  },
  "spd-replacement-rfq": {
    subject: "Replacement DC SPD cartridge quote",
    introduction: "Please check the replacement cartridge against the installed base before quoting.",
    details: [
      "Manufacturer and base reference",
      "Cartridge code, position and voltage markings",
      "Quantity of cartridges, sets or complete SPDs",
      "Required delivery date",
    ],
    documents: [
      "Replacement part number and compatible base list",
      "Cartridge datasheet and voltage ratings",
      "Unit price and lead time for the replacement",
      "Separate quote for a complete SPD with base",
    ],
  },
  "energy-meter-rfq": {
    subject: "DIN rail energy meter sample and batch pricing",
    introduction: "Please identify the meter model and quote samples and production quantities separately.",
    details: [
      "Phases, wires, voltage and frequency",
      "Current range, direct connection or CT reference",
      "Intended use, readings and logger interface",
      "Sample and batch quantities",
    ],
    documents: [
      "Meter dimensions and terminal diagram",
      "Accuracy class and applicable test report",
      "Communication protocol and register list",
      "Included accessories and lead time by quantity",
    ],
  },
  "combiner-box-rfq": {
    subject: "PV combiner box quotation",
    introduction: "Please quote the PV combiner box for the string groups below and flag any missing design details.",
    details: [
      "Box reference, drawing revision and quantity",
      "String inputs, output groups and inverter model",
      "Maximum DC voltage and design currents",
      "Enclosure, installation conditions and cable entries",
    ],
    documents: [
      "String grouping and terminal layout",
      "Parts list with device codes and quantities",
      "Enclosure dimensions and cable gland schedule",
      "Assembled unit price, exclusions and lead time",
    ],
  },
  "distribution-box-rfq": {
    subject: "Custom power distribution box quotation",
    introduction: "Please quote each panel separately and identify the equipment the customer needs to supply.",
    details: [
      "Panel reference, AC or DC, drawing revision and quantity",
      "Incoming and outgoing circuits and voltage",
      "Inverter, battery or other equipment models",
      "Mounting location, cable entries and delivery date",
    ],
    documents: [
      "Panel layout and marked-up single-line diagram",
      "Bill of materials with quantities per panel",
      "Proposed substitutions and supply exclusions",
      "Unit price by panel and delivery schedule",
    ],
  },
};

export function guideMessage(list: Checklist, selected: readonly string[], ru = false) {
  const requests = list.documents.filter((line) => selected.includes(line));
  return [
    list.introduction ?? (ru ? "Просим рассчитать стоимость по проекту и подтвердить точную модель." : "Please quote the following project and confirm the exact model."),
    ...[ru ? "Страна поставки" : "Destination country", ...list.details].map((field) => field + ": "),
    ...(requests.length ? ["", ru ? "Также просим предоставить следующие сведения" : "Please also confirm availability of:", ...requests.map((line) => "- " + line)] : []),
  ].join("\n");
}
