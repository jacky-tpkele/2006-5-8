import type { Guide } from "./index";

const pvCombinerBoxGuide: Guide = {
  slug: "pv-combiner-box-guide",
  updated: "2026-12-18",
  title: "PV Combiner Box Selection Guide for Solar Arrays",
  description: "Map PV strings to inverter inputs, compare plastic and metal enclosures and prepare a drawing and parts list for a custom solar combiner box quote.",
  product: "PV Combiner Box",
  application: "Solar PV",
  sections: [
    {
      id: "selection-overview",
      title: "How many strings go in and how many circuits come out?",
      content: `
        <p>A four-string PV combiner box inquiry gives the supplier an input count. Does the drawing show one combined output, two groups going to different inverter inputs, or four circuits that stay separate?</p>
        <p>Mark each incoming string and each outgoing circuit on the single-line diagram. If the grouping is still under review, send the inverter model and mark it as pending. You can then <a class="text-link" href="#application-match">compare enclosure options</a> or go straight to the <a class="text-link" href="#combiner-box-rfq">PV combiner box quotation checklist</a>.</p>
      `,
    },
    {
      id: "what-is-it",
      title: "What is a PV combiner box?",
      content: `
        <p>A PV combiner box brings solar array strings together on the DC side of the inverter. The design defines which strings share an output and which protective or switching devices sit in the enclosure. The inverter input schedule shows where each output goes.</p>
        <p>Check the two ends of the circuit on the drawing. If they are a battery bank and an inverter, see the <a class="text-link" href="/products/dc-distribution-box">battery-side DC distribution box</a>. If the buyer only needs the housing, compare <a class="text-link" href="/products/enclosures">empty enclosures</a>.</p>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "What to mark on the string diagram",
      content: `
        <p>Give the box a reference such as CB-01 and use it on the drawing, parts list and quotation. When the inverter has multiple maximum power point trackers (MPPTs), identify the intended input for each output using the inverter manufacturer's terminal names.</p>
        <div class="tpk-guide__tableWrap">
          <table class="guide-table">
            <thead><tr><th scope="col">Drawing detail</th><th scope="col">What the supplier needs to see</th></tr></thead>
            <tbody>
              <tr><th scope="row">String inputs</th><td>Module model, modules per string, string IDs, module open-circuit voltage (Voc) and short-circuit current (Isc). Attach the module datasheet.</td></tr>
              <tr><th scope="row">Output groups</th><td>Which string IDs belong to each output, inverter model, input references and any spare circuits. Distinguish spare terminals from positions that need devices fitted.</td></tr>
              <tr><th scope="row">Electrical design</th><td>Maximum array voltage at the specified site conditions, design currents, earthing arrangement and fault-current data from the project engineer.</td></tr>
              <tr><th scope="row">Devices</th><td>Mark each specified fuse and holder, DC breaker, surge protective device (SPD) and isolator. Flag any equipment already included with the inverter.</td></tr>
              <tr><th scope="row">Cable entries</th><td>Cable count, outside diameter, conductor size, terminal type and entry side. Mark the space available for the box and the direction the door can open.</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      id: "application-match",
      title: "Plastic or metal enclosure for a solar combiner?",
      content: `
        <p>For the <a class="text-link" href="/products/plastic-box-series">plastic combiner box series</a>, compare rail space and cable entry positions. For the <a class="text-link" href="/products/metal-box-series">metal combiner box series</a>, request the proposed internal layout, mounting details and finish. Use the same site temperature range, exposure conditions and enclosure requirements when comparing both options.</p>
        <p><strong>Example from the empty enclosure catalog.</strong> Both the <a class="text-link" href="/products/enclosure-ha">HA12</a> and <a class="text-link" href="/products/enclosure-hv">HV12</a> are 12-way housings. Their listed widths, heights and depths differ. The HA12 measures 298 × 258 × 122 mm and the HV12 measures 273 × 230 × 110 mm.</p>
        <p>The way count describes space for modular devices. It does not tell you how many PV strings the assembled box can accept. Ask for a layout showing the selected components, wiring space and cable glands before approving a housing.</p>
      `,
    },
    {
      id: "combiner-box-rfq",
      title: "PV combiner box RFQ checklist",
      content: `
        <p>For a request for quotation (RFQ), send the drawing revision and quantity for each box. State the destination, required delivery date and whether you need an empty enclosure, a loose parts kit or an assembled and wired unit.</p>
        <div class="callout">
          <p><strong>Example inquiry.</strong> “Please quote CB-01 to drawing revision B. The drawing shows four incoming strings and two separate outputs. Identify the terminals for each output on the proposed layout. Include internal wiring, labels and cable glands in the unit price. List any substitutions, exclusions and spare parts separately.”</p>
        </div>
        <p><a class="text-link" href="/resources/buyer-support#upload">Attach the single-line diagram and bill of materials</a> if available. For an early estimate, identify the known inputs and outputs and list the details your engineer still needs to confirm.</p>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which documents cover the complete box?",
      content: `
        <p>Request a drawing, component schedule and available verification records that identify the offered assembly. Check the scope of each record against the model codes, enclosure and cable entries on the offer.</p>
        <p><a class="text-link" href="https://webstore.iec.ch/en/publication/79126">IEC 61439-8:2026</a> covers design and verification of PV assemblies within its scope. <a class="text-link" href="https://webstore.iec.ch/en/publication/2452">IEC 60529</a> defines the enclosure IP classification. If the tender specifies an IP rating, ask which configuration the evidence covers, including the fitted glands and openings.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions to resolve before accepting a quote",
      content: `
        <h3>Does every inverter need an external combiner box?</h3>
        <p>Check the inverter's input arrangement and included protection with the project designer. Ask the supplier to price only the external functions shown on the approved drawing.</p>
        <h3>Is a four-input quote comparable to another four-input quote?</h3>
        <p>Compare the output groups, fitted devices per circuit, terminals, enclosure, internal wiring and test documentation. Ask each supplier to mark missing items against the same parts list.</p>
        <h3>What changes when spare strings are planned?</h3>
        <p>Specify whether the buyer wants space reserved, additional cable entries or fully equipped spare circuits. Request a separate price for the expansion items.</p>
      `,
    },
    {
      id: "related-products",
      title: "Start a box specification",
      content: `
        <p><a class="text-link" href="/products/category/combiner-box">Compare PV combiner box series</a> before requesting a model-specific quote. To prepare a parts list, <a class="text-link" href="/products/distribution-boxes/configurator?type=dc">configure a DC box</a> or <a class="text-link" href="/products/distribution-boxes/configurator?type=empty">specify an empty housing</a> for local assembly.</p>
        <p>For a hybrid plant with multiple panels, use the <a class="text-link" href="/guides/solar-pv-protection-system-guide">solar PV protection system guide</a> to separate the PV array, battery and AC box quotations.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "pv-combiner-box",
    application: "Solar PV",
  },
};

export default pvCombinerBoxGuide;
