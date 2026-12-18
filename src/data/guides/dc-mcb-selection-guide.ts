import type { Guide } from "./index";

const dcMcbGuide: Guide = {
  slug: "dc-mcb-selection-guide",
  updated: "2026-12-18",
  title: "DC MCB Selection Guide for Solar PV and Battery Storage",
  description: "Compare a DC MCB vs MCCB for solar and battery circuits. Check voltage, poles and breaking capacity, then prepare a drawing and parts list for a quote.",
  product: "DC MCB",
  application: "Solar PV",
  sections: [
    {
      id: "selection-overview",
      title: "Where will the DC breaker go?",
      content: `
        <p>Mark the breaker on the single-line diagram. A PV string input, a combiner output and a battery feeder can appear on the same drawing. Give each position its own line in the request for quotation (RFQ) so the supplier can match a model and its supporting documents to that circuit.</p>
        <p><a class="text-link" href="#dc-mcb-vs-mccb">Compare DC MCB and MCCB options</a> or jump to the <a class="text-link" href="#battery-breaker-rfq">battery breaker RFQ checklist</a>.</p>
      `,
    },
    {
      id: "dc-mcb-vs-mccb",
      title: "DC MCB vs MCCB for solar and battery circuits",
      content: `
        <p>A DC MCB is a miniature circuit breaker. A DC MCCB is a molded case circuit breaker. In the TPKELE catalog, the two ranges overlap at 125 A. That current alone cannot identify the right device. Check the drawing, enclosure space and DC ratings for the exact model.</p>
        <div class="tpk-guide__tableWrap">
          <table class="tpk-guide__table">
            <thead><tr><th scope="col">Device on the drawing</th><th scope="col">What to check in the offer</th></tr></thead>
            <tbody>
              <tr><th scope="row"><a class="text-link" href="/products/dc-mcb">DC MCB</a></th><td>For a DIN rail branch in a PV combiner, compare the 1P to 4P options. Request module width, terminal markings, the wiring diagram and the DC rating for that pole arrangement.</td></tr>
              <tr><th scope="row"><a class="text-link" href="/products/dc-mccb">DC MCCB</a></th><td>For a molded case device on a feeder, compare the frame size, rated current, mounting dimensions and terminal layout. The PVM3 selection table lists frame current (Inm) and rated current (In) separately.</td></tr>
            </tbody>
          </table>
        </div>
        <p>For example, the PVM3-250H frame has several rated current options. A quote that only lists the frame leaves the actual current rating open. Ask the supplier to identify the precise variant and its DC breaking capacity.</p>
      `,
    },
    {
      id: "battery-breaker-rfq",
      title: "Battery DC breaker RFQ and document checklist",
      content: `
        <p>For a battery energy storage system (BESS), identify the connection between the battery, DC bus and inverter. In the <a class="text-link" href="/projects/mongolia-ulaanbaatar-battery-storage">Mongolia storage project</a>, the drawings specified a DC MCCB inside each battery-side distribution box. The customer supplied the batteries and inverters separately.</p>
        <h3>What to send</h3>
        <ul>
          <li><strong>Diagram or sketch.</strong> Mark the breaker position, number of parallel battery cabinets, cable connections and earthing arrangement.</li>
          <li><strong>Equipment data.</strong> Include battery, battery management system (BMS) and inverter model numbers, nominal and maximum DC voltage, and charge and discharge currents. Flag any current flow in both directions.</li>
          <li><strong>Design inputs.</strong> Ask the project engineer for the prospective short-circuit current at this position and any protection coordination requirements. Mark missing data as pending.</li>
          <li><strong>Order scope.</strong> Specify a loose breaker or an assembled <a class="text-link" href="/products/dc-distribution-box">DC distribution box</a>, quantity, destination and required delivery date.</li>
        </ul>
        <h3>What to request with the quote</h3>
        <p>Ask for the exact part number, DC ratings, terminal and polarity diagram, supported current directions, dimensions and trip curve. List any test reports or declarations the buyer needs for that model.</p>
        <div class="callout">
          <p><a class="text-link" href="/resources/buyer-support#upload">Attach a drawing or parts list</a> in PDF, spreadsheet or image format. You can select up to three files of 1 MB each. The files are sent when you submit the request.</p>
          <p>Still preparing the drawing? <a class="text-link" href="/resources/buyer-support#request">Send the available project details</a> and identify the items that still need confirmation.</p>
        </div>
      `,
    },
    {
      id: "required-technical-inputs",
      title: "Technical inputs for a solar PV string",
      content: `
        <p>Send the PV module datasheet and inverter model along with the string layout. Include the following details for each type of string.</p>
        <ul>
          <li>Module open-circuit voltage (Voc), short-circuit current (Isc) and current at maximum power (Imp).</li>
          <li>Modules in series, strings in parallel and the input connected to each string.</li>
          <li>Maximum string voltage from the design, site temperature range and installation altitude.</li>
          <li>Enclosure location, available rail space and the protective devices already on the drawing.</li>
        </ul>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "How to compare two DC breaker quotes",
      content: `
        <p>Make a row for each circuit reference. Put the project requirement, the proposed part number and the supporting datasheet page side by side. If a supplier lists only a series maximum, request the value for the quoted model and pole arrangement.</p>
      `,
    },
    {
      id: "voltage-selection",
      title: "DC voltage and pole configuration",
      content: `
        <p>Compare the maximum circuit voltage supplied by the designer with the rated operational voltage (Ue) on the model datasheet. Check the corresponding pole arrangement, earthing system and polarity markings on the manufacturer's drawing. Record the drawing reference alongside the quoted model.</p>
      `,
    },
    {
      id: "current-rating-selection",
      title: "Rated current and trip curve",
      content: `
        <p>Keep PV module Imp, string Isc and the proposed breaker's rated current (In) in separate fields. Ask for the time-current curve and any temperature correction data for the proposed model. Have the designer check these against the cable, enclosure conditions and other protective devices.</p>
      `,
    },
    {
      id: "breaking-capacity",
      title: "DC breaking capacity",
      content: `
        <p>Ask the design engineer for the maximum prospective short-circuit current at the marked breaker position. Request the manufacturer's breaking capacity at the quoted DC voltage, together with its designation, test standard and connection conditions. A string count or battery capacity in kWh alone cannot establish the fault current at that point.</p>
      `,
    },
    {
      id: "solar-pv-application-example",
      title: "Example RFQ for a solar combiner box",
      content: `
        <p>Suppose the drawing shows two PV strings of eleven modules each. The buyer needs a quote for the devices at the string inputs and a separate price for the complete enclosure.</p>
        <div class="callout">
          <p>“Please quote the DC breakers marked on the attached string diagram. The module and inverter datasheets are enclosed. Show the part number, quantity, DC ratings and wiring drawing for each position. Please price the assembled combiner box separately and identify any missing design data.”</p>
        </div>
        <p>Use the <a class="text-link" href="/guides/pv-combiner-box-guide">PV combiner box guide</a> to prepare the enclosure details for the second price.</p>
      `,
    },
    {
      id: "standards-reference",
      title: "Which IEC reference covers what?",
      content: `
        <ul>
          <li><a class="text-link" href="https://webstore.iec.ch/en/publication/66277">IEC 60947-2:2024</a> covers circuit breakers within its product scope. Ask which standard and edition appear in the report for the offered model.</li>
          <li><a class="text-link" href="https://webstore.iec.ch/en/publication/64171">IEC 62548-1:2023</a> addresses PV array design. It includes protection provisions for arrays directly connected to batteries and excludes the storage devices themselves.</li>
          <li><a class="text-link" href="https://webstore.iec.ch/en/publication/65748">IEC 60364-7-712:2025</a> addresses PV electrical installations, including provisions for installations with energy storage.</li>
        </ul>
      `,
    },
    {
      id: "export-requirements",
      title: "Documents for the destination market",
      content: `
        <p>Confirm the applicable standards and editions with the project engineer and importer. If a tender requires a certificate, declaration or test report, match its model codes and ratings to the offer. Clarify whether the buyer also needs documents for the complete assembly.</p>
      `,
    },
    {
      id: "faq",
      title: "Frequently asked questions",
      content: `
        <h3>Can I use an AC MCB on a DC circuit?</h3>
        <p>An AC rating alone gives no DC rating. Ask for explicit DC ratings and wiring instructions for the exact device and have the project engineer confirm suitability.</p>
        <h3>Can I choose between 1P and 2P using only the PV system power?</h3>
        <p>No. Supply the DC system diagram, earthing arrangement and maximum voltage. Ask for a pole diagram that the designer can check against the circuit.</p>
        <h3>Does every solar string need its own DC MCB?</h3>
        <p>Ask the designer to mark the protection required at each input and at the combined output. Include those positions separately in the parts list.</p>
      `,
    },
  ],
  relatedReading: [
    {
      title: "How a DC circuit breaker works",
      href: "/blog/complete-guide-to-dc-circuit-breaker-how-it-works-and-selection-tips",
      description: "Review how a DC breaker interrupts current and what the ratings on a datasheet mean.",
    },
    {
      title: "Choosing a DC breaker for solar PV and battery storage",
      href: "/blog/how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems",
      description: "Review the questions to ask about PV strings and battery circuits before requesting a model.",
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "dc-mcb",
    application: "solar-pv",
  },
};

export default dcMcbGuide;
