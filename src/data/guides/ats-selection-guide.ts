import { Guide } from "./index";

const atsSelectionGuide: Guide = {
  slug: "ats-selection-guide",
  updated: "2026-12-17",
  title: "How to Choose an ATS for Mains and Generator Backup",
  description: "Clarify single and dual inputs, compare mains and generator controls, and tell an industrial ATS supplier whether you need a switch or a complete panel.",
  product: "ATS",
  application: "Commercial",
  sections: [
    {
      id: "selection-overview",
      title: "What information does an ATS supplier need?",
      content: `
        <p>Start with the single-line diagram. Mark the preferred source, the backup source and the loads they serve. A utility and a standby generator need different controls from two utility feeds.</p>
        <ul>
          <li><strong>Power sources.</strong> Give the voltage, frequency and phase arrangement for each source. For a generator, include its start and ready signal requirements.</li>
          <li><strong>Load and interruption.</strong> List the loads being transferred, the design current and the interruption the equipment can tolerate. Ask the project engineer to specify the transition type, pole count, neutral arrangement and fault requirements.</li>
          <li><strong>Order scope.</strong> A panel builder may need a <a class="text-link" href="/products/category/ats">transfer switch and its dimensions</a>. For a complete <a class="text-link" href="/products/ats-panel">ATS panel</a>, include enclosure dimensions, cable entry, alarms and the required drawings.</li>
        </ul>
        <div class="callout">For comparable quotes, send the same approved diagram, equipment list and destination country to each supplier. Ask which controller, accessories and drawings are included. <a class="text-link" href="/resources/buyer-support#upload">Attach a diagram for review</a>.</div>
      `,
    },
    {
      id: "ats-source-check",
      title: "Single input or dual input? Check the diagram",
      content: `
        <p>Count the power sources connected to the transfer switch. Record the number of phases and the controller inputs separately.</p>
        <ul>
          <li><strong>“Single input ATS” on a parts list.</strong> Ask the designer whether this describes one incoming supply, a single-phase circuit or one control signal. If only one supply is shown, identify the alternate source before requesting a transfer switch.</li>
          <li><strong>Two power inputs.</strong> Tell the ATS manufacturer what feeds each side and whether the load should return automatically. A single-phase system can still have two sources. The <a class="text-link" href="/products/ats-st-2p">ATS-ST-2P</a> is one example of a single-phase, dual-power switch.</li>
        </ul>
        <div class="callout"><strong>Example request for a dual-input ATS</strong><p>Our diagram shows one utility supply and one standby generator feeding a common load. Please identify the controller, show which device sends the start signal and explain how the controller confirms generator readiness. Quote the transfer switch and complete panel as separate options.</p></div>
      `,
    },
    {
      id: "what-is-it",
      title: "What is an ATS?",
      content: `
        <p>An automatic transfer switch (ATS) moves a load between power sources. A controller monitors the supply and initiates a transfer when the specified conditions are met. The interruption depends on the availability of the alternative source, configured delays and the transfer equipment.</p>
        <p>In an open transition, the switch disconnects one source before connecting the other. A closed transition briefly connects both sources and requires suitable equipment and synchronised supplies. If the utility has already failed, the load may lose power while the generator starts.</p>
        <figure class="guide-figure">
          <img src="/images/guides/ats-selection-guide/figure.png" alt="Functional selection view for ATS" />
          <figcaption>Figure 1. Functional selection view for ATS</figcaption>
        </figure>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "What to put on the ATS specification",
      content: `
        <table class="guide-table">
          <thead><tr><th>Item</th><th>Supply with the enquiry</th><th>Ask the supplier to confirm</th></tr></thead>
          <tbody>
            <tr><td>Power sources</td><td>Type, voltage, frequency and phases of each feed</td><td>Permitted input ranges and source monitoring</td></tr>
            <tr><td>Load</td><td>Design current, motor starts and load type</td><td>Rated current and utilisation category for this duty</td></tr>
            <tr><td>Poles</td><td>Approved neutral and earthing arrangement</td><td>Which conductors switch on the proposed model</td></tr>
            <tr><td>Fault protection</td><td>Available fault current and upstream device details</td><td>Short-circuit ratings and any required protective device</td></tr>
            <tr><td>Transfer</td><td>Permitted interruption and return sequence</td><td>Transition type, delays and manual controls</td></tr>
          </tbody>
        </table>
      `,
    },
    {
      id: "application-match",
      title: "How to brief an ATS supplier for industrial use",
      content: `
        <p>Separate loads that can restart after an interruption from equipment that must stay powered. For a production line, list large motors, drives and controls. Ask the electrical designer to specify restart sequencing and any separate backup needed for sensitive controls.</p>
        <p>For remote supervision, send a list of the signals your monitoring system needs, such as source available, switch position and transfer failure. Ask the supplier to identify the contacts, communications options and any extra modules in the quote.</p>
      `,
    },
    {
      id: "selection-workflow",
      title: "Compare the controller sequences",
      content: `
        <ol>
          <li>Mark each source and the common load on the approved diagram. Identify the device that detects an unacceptable supply.</li>
          <li>Ask for a timing diagram from utility failure through generator start, source acceptance and load transfer.</li>
          <li>Check how long the controller waits after utility recovery, how it transfers back and what happens if the generator fails to start.</li>
        </ol>
        <figure class="guide-figure">
          <img src="/images/guides/ats-selection-guide/quick-flow.png" alt="Quick selection workflow for ATS" />
          <figcaption>Figure 2. Quick selection workflow for ATS</figcaption>
        </figure>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which standard does the project specify?",
      content: `
        <p><a class="text-link" href="https://webstore.iec.ch/en/publication/90494">IEC 60947-6-1</a> covers transfer switching equipment. If the project specifies this standard or UL 1008, ask for evidence under the named standard and edition. Check the exact model, controller and ratings covered. For a complete panel, request the assembly documents separately.</p>
      `,
    },
    {
      id: "common-mistakes",
      title: "Two common quotation mistakes",
      content: `
        <p><strong>Comparing switch speed with total outage time.</strong> A changeover time may cover only the switch operation. Ask when timing starts and ends, and whether the alternate source was already available during the test.</p>
        <p><strong>Comparing a bare switch with an assembled panel.</strong> Check whether each price includes the controller, enclosure, protection, internal wiring, testing and drawings. Identify who supplies any excluded items.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions for the ATS manufacturer",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>Does 2P mean two power inputs?</h3>
            <p>2P describes the number of switched poles. Trace the incoming supplies separately on the diagram. Ask the project engineer to confirm the pole count and neutral arrangement.</p>
          </div>
          <div class="faq-item">
            <h3>Can I use the same controller for two utility feeds and for generator backup?</h3>
            <p>Check the exact controller variant. A generator installation may need start contacts, readiness checks and a cooldown sequence. Ask which functions the generator controller handles.</p>
          </div>
          <div class="faq-item">
            <h3>What should a factory test demonstrate?</h3>
            <p>Agree on the test conditions and acceptance criteria before ordering. Request a record of source failure, transfer, return and alarms, identifying which signals were simulated.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Compare switch models and panel scope",
      content: `
        <p>Request drawings for the <a class="text-link" href="/products/ats-w2r-3p">ATS-W2R-3P</a> and <a class="text-link" href="/products/ats-w2r-4p">ATS-W2R-4P</a> to check the approved neutral arrangement. For an assembled panel, mark any required circuit protection, surge protection and metering on the diagram.</p>
        <figure class="guide-figure">
          <img src="/images/guides/ats-selection-guide/related-grid.png" alt="Related TPKELE product paths for ATS" />
          <figcaption>Figure 3. Related TPKELE product paths for ATS</figcaption>
        </figure>
      `,
    },
    {
      id: "conclusion",
      title: "Before approving the order",
      content: `
        <p>Review <a class="text-link" href="/ats-manufacturer">TPKELE’s ATS manufacturing options</a> and the <a class="text-link" href="/resources/market-access-advisor">destination-market requirements</a>. Have the project engineer sign off the drawing revision, controller settings and test plan referenced in the quote.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "ats",
    application: "Commercial",
  },
};

export default atsSelectionGuide;
