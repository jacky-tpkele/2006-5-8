// Crops are percentages of the original square catalogue image, measured
// from the top left. The original assets and printed markings stay intact.
export type Photo = {
  src: string;
  alt: string;
  crop?: [left: number, top: number, width: number, height: number];
  wide?: boolean;
};
type GuideVisual = {
  cover: Photo;
  label: string;
  href: string;
  section: string;
  detail: Photo;
  heading: string;
  notes: [string, string][];
  link: string;
  action: string;
};

const gallery = "/assets/products/gallery/";
const smart = "/images/blog/smart-circuit-breaker-vs-traditional-breaker/";
const ac = "/assets/navigation/mcb.webp";
const dc = gallery + "dc-mcb-3p-1.webp";
const project = "/projects/mongolia-ulaanbaatar-battery-storage";
const drawing = "/assets/projects/mongolia-layout-1.webp";
const support = "/resources/buyer-support#upload";

export const guideVisuals: Record<string, GuideVisual> = {
  "ac-mcb-selection-guide": {
    cover: { src: ac, alt: "TPKELE DZ47N-63 two-pole AC MCB with linked green handles" },
    label: "AC MCB · 2P", href: "/products/ac-mcb-2p", section: "selection-overview",
    detail: { src: ac, crop: [26, 19, 48, 35], alt: "DZ47N-63 and C32 printed above the two linked handles" },
    heading: "Read the front label",
    notes: [
      ["DZ47N-63", "Use the series reference to request the matching datasheet."],
      ["C32", "The C curve is the same as in the C16 example above. This breaker is rated 32 A."],
      ["Two poles", "The paired handles and the printed diagram help identify the version shown."],
    ],
    link: "/products/ac-mcb-2p", action: "View the two-pole model",
  },
  "dc-mcb-selection-guide": {
    cover: { src: dc, crop: [17, 22, 66, 72], alt: "Three-pole TPKELE DC breaker with linked handles and six terminal screws" },
    label: "DC MCB · 3P", href: "/products/dc-mcb-3p", section: "dc-mcb-vs-mccb",
    detail: { src: gallery + "dc-mccb-3.webp", alt: "Moulded case DC breaker with its front label, lever and terminal recesses" },
    heading: "Comparing a DC MCCB",
    notes: [
      ["Case and terminals", "Ask for an outline drawing and check terminal space against the panel layout."],
      ["Rating plate", "Match the full reference to the DC ratings and pole diagram for the proposed circuit."],
    ],
    link: "/products/dc-mccb", action: "Review the DC MCCB series",
  },
  "dc-spd-selection-guide": {
    cover: { src: gallery + "dc-spd-2p-1.webp", alt: "Two green DC SPD modules with DC+ and DC− markings" },
    label: "DC SPD · 2P", href: "/products/dc-spd-2p", section: "application-match",
    detail: { src: gallery + "ac-spd-4p-4.webp", alt: "AC SPD with four modules marked L1, L2, L3 and N" },
    heading: "How the AC model differs",
    notes: [
      ["Terminal markings", "This four-pole AC unit is marked L1, L2, L3 and N. The PV model above carries DC polarity markings."],
      ["Replacement request", "Include the base and module references. A matching colour alone cannot establish compatibility."],
    ],
    link: "/products/category/spd/ac-spd#replacement", action: "Check an AC replacement",
  },
  "ats-selection-guide": {
    cover: { src: gallery + "ats-w2r-2p-1.webp", crop: [6, 13, 88, 82], alt: "W2R two-pole transfer switch showing the orange selector and two sources" },
    label: "W2R ATS · 2P", href: "/products/ats-w2r-2p", section: "what-is-it",
    detail: { src: gallery + "ats-w2r-4p-1.webp", crop: [1, 14, 98, 77], alt: "W2R four-pole transfer switch marked R, S, T and N" },
    heading: "Check the pole arrangement",
    notes: [
      ["Four-pole example", "The front carries R, S, T and N markings. Request a drawing for the exact version."],
      ["Source A and source B", "Match the source names and transfer sequence to the approved project diagram."],
    ],
    link: "/products/ats-w2r-4p", action: "View the W2R four-pole model",
  },
  "voltage-protector-selection-guide": {
    cover: { src: gallery + "pn2-va2-1.webp", crop: [51, 5, 43, 89], alt: "PN2-VA2 overvoltage and undervoltage protector with two digital readouts" },
    label: "PN2-VA2", href: "/products/pn2-va2", section: "single-phase-vs-three-phase",
    detail: { src: gallery + "stats-06-1.webp", crop: [8, 10, 74, 77], alt: "STATS-06 display with N, L1, L2 and L3 markings" },
    heading: "A three-phase example",
    notes: [
      ["Three display columns", "Check how the device reports each phase and what happens when a phase is missing."],
      ["Reset behaviour", "Ask which reset modes and time delays are available on the quoted model."],
    ],
    link: "/products/stats-06", action: "Explore STATS-06",
  },
  "din-rail-energy-meter-guide": {
    cover: { src: "/assets/navigation/energy-meter.webp", alt: "Single-phase DDS662 DIN rail meter with a blue kWh display" },
    label: "DDS series · kWh", href: "/products/dds-series-energy-meter", section: "application-match",
    detail: { src: gallery + "ddr-meter-1.webp", alt: "DDR panel instruments with different voltage, current and frequency displays", wide: true },
    heading: "Check what the display measures",
    notes: [
      ["V, A and Hz", "The DDR examples show individual electrical quantities. Ask for the exact display combination."],
      ["kWh", "For accumulated energy, specify the register, reading method and accuracy evidence you need."],
    ],
    link: "/products/ddr-din-rail-meter", action: "View DDR display options",
  },
  "pv-combiner-box-guide": {
    cover: { src: "/assets/enclosures/enclosure-ms-mf.webp", alt: "Examples of empty MS and MF enclosures in different sizes", wide: true },
    label: "Empty enclosures · MS / MF", href: "/products/enclosures", section: "application-match",
    detail: { src: gallery + "dc-spd-2p-1.webp", alt: "Two-pole DC surge protective device as an example of a rail component" },
    heading: "Allow space for the components",
    notes: [
      ["Enclosure scope", "The cover shows empty housings. Ask the supplier to confirm the required enclosure rating and intended location."],
      ["Equipment list", "List each device, including any DC SPD shown on the approved drawing. Request a layout with cable entry and service space."],
    ],
    link: "/products/distribution-boxes/configurator?type=dc", action: "Build a DC box request",
  },
  "solar-pv-protection-system-guide": {
    cover: { src: gallery + "dc-mccb-1.webp", alt: "Moulded case breaker from the PVM3 series, an example of a battery-side component" },
    label: "DC MCCB · PVM3", href: "/products/dc-mccb", section: "application-match",
    detail: { src: drawing, alt: "Mongolia battery storage project equipment layout with cabinet positions and cable routes", wide: true },
    heading: "Ulaanbaatar project drawing",
    notes: [
      ["Cabinet positions", "The project layout shows how the equipment was arranged. Use your own drawing to confirm distances and cable routes."],
      ["Order scope", "Check which DC and AC boxes are included per inverter before comparing quotations."],
    ],
    link: project, action: "Open the Mongolia project",
  },
  "wifi-circuit-breaker-buying-guide": {
    cover: { src: smart + "wifi-smart-switch.webp", alt: "Two-pole Wi-Fi device showing the front controls and Wi-Fi indicator" },
    label: "Smart Wi-Fi · 2P", href: "/products/wifi-smart-mcb-2p", section: "metering-checks",
    detail: { src: smart + "wifi-metering-voltage-current-protection.webp", alt: "Compact Wi-Fi model with W, V, A and energy markings" },
    heading: "Look for the metering functions",
    notes: [
      ["Power and energy", "Check whether the app displays current power in watts and accumulated energy in kilowatt-hours."],
      ["Sample review", "Request a dated screen from the quoted version and confirm how the energy register resets."],
    ],
    link: "/products/wifi-smart-mcb-1p", action: "View the compact Wi-Fi model",
  },
  "rccb-rcbo-selection-guide": {
    cover: { src: "/assets/navigation/rcbo.webp", alt: "Compact 1P+N RCBO with an orange test button and a black handle" },
    label: "RCBO · 1P+N", href: "/products/1pn-rcbo", section: "what-is-it",
    detail: { src: "/images/blog/rcbo-australia-new-zealand/rcbo-rear-wiring-diagram-as-nzs-61009-1.webp", alt: "Printed connection diagram on the side of the RCBO" },
    heading: "Check both sides of the RCBO",
    notes: [
      ["Front", "Record the model, curve, rated current and residual current marking separately."],
      ["Side", "Include the printed diagram in a replacement inquiry. Confirm the exact model documentation with the supplier."],
    ],
    link: "/products/1pn-rcbo", action: "Compare RCBO variants",
  },
  "dc-isolator-selection-guide": {
    cover: { src: "/assets/enclosures/enclosure-ms-mf.webp", alt: "Empty MS and MF enclosures for layout planning. No isolator is shown.", wide: true },
    label: "Empty enclosures · layout examples", href: "/products/enclosures", section: "application-match",
    detail: { src: drawing, alt: "Equipment layout from the Ulaanbaatar storage project, shown as a drawing example", wide: true },
    heading: "What to mark on a project drawing",
    notes: [
      ["Equipment layout", "This storage project drawing illustrates the format. It does not specify an isolator."],
      ["Your project", "Identify the intended disconnect location and include the circuit diagram and switching duty with the request."],
    ],
    link: support, action: "Attach a project drawing",
  },
};

export function guideImage(slug: string, asset: "hero" | "detail") {
  const visual = guideVisuals[slug];
  return asset === "hero" ? visual.cover.src : visual.detail.src;
}
