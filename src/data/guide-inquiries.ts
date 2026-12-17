// Section IDs keep each checklist next to the relevant buying decision.
type Checklist = {
  subject: string;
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
};

export function guideMessage(list: Checklist, selected: readonly string[]) {
  const requests = list.documents.filter((line) => selected.includes(line));
  return [
    "Please quote the following project and confirm the exact model.",
    ...["Destination country", ...list.details].map((field) => field + ": "),
    ...(requests.length ? ["", "Please also confirm availability of:", ...requests.map((line) => "- " + line)] : []),
  ].join("\n");
}
