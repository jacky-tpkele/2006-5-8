import { Guide } from "./index";

const dcIsolatorSelectionGuide: Guide = {
  slug: "dc-isolator-selection-guide",
  updated: "2026-12-18",
  title: "PV DC Isolator Selection Guide for Project Buyers",
  description: "Check a PV DC isolator against the single-line diagram. Verify switching duty, voltage, current, pole arrangement and which supplier includes the device.",
  product: "DC Isolator",
  application: "Solar PV",
  sections: [
    {
      id: "selection-overview",
      title: "Where does the drawing show the DC isolator?",
      content: `
        <p>Find the isolator tag on the PV single-line diagram. Trace the circuit from the array to the inverter and mark what the device must disconnect. A switch on one string and a switch on the combined output can have different current requirements.</p>
        <div class="callout"><strong>Example drawing query</strong><p>The drawing shows QS1 at the combiner output. The inverter schedule also lists a built-in DC switch. Please confirm which isolation points the design requires and who supplies each one.</p></div>
      `,
    },
    {
      id: "what-is-it",
      title: "Does the device need to switch under load?",
      content: `
        <p>A disconnector provides isolation. If the design requires the device to interrupt normal load current, ask for a switch-disconnector with the specified DC switching duty. Check the manufacturer’s rating for the exact circuit arrangement.</p>
        <p>PV modules can still generate electricity in daylight. Opening a switch can leave the array side live. Have a qualified electrical professional verify the isolation arrangements.</p>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "What to check against the datasheet",
      content: `
        <table class="guide-table">
          <thead><tr><th scope="col">Project document</th><th scope="col">What to compare</th></tr></thead>
          <tbody>
            <tr><th scope="row">String schedule</th><td>Maximum DC voltage, including the designer’s cold-weather open-circuit voltage calculation.</td></tr>
            <tr><th scope="row">Circuit schedule</th><td>Design current at this location and the device rating at the expected operating temperature.</td></tr>
            <tr><th scope="row">Single-line diagram</th><td>Conductors to isolate, possible current directions and the specified PV utilisation category.</td></tr>
            <tr><th scope="row">Manufacturer’s diagram</th><td>Pole arrangement and connection configuration for the quoted DC voltage and current.</td></tr>
          </tbody>
        </table>
      `,
    },
    {
      id: "application-match",
      title: "Who supplies the enclosure and handle?",
      content: `
        <p>For a panel-mounted device, request the mounting drawing, handle position and door clearance. For a separate outdoor unit, specify the location and ask for the enclosure rating with the proposed cable entries fitted.</p>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which standards belong on the document list?",
      content: `
        <p><a class="text-link" href="https://webstore.iec.ch/en/publication/107159">IEC 60947-3</a> covers switches, disconnectors and switch-disconnectors. <a class="text-link" href="https://webstore.iec.ch/en/publication/110893">IEC 62548-1</a> addresses PV array design. Ask the designer which editions and local rules apply, then match the supplier’s evidence to the proposed part number.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions about substitutions",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>Can a DC breaker replace the isolator on the drawing?</h3>
            <p>A DC current rating alone leaves the isolation and switching duties unconfirmed. Request the proposed device’s documentation and the designer’s approval for the change.</p>
          </div>
          <div class="faq-item">
            <h3>Can I use the same switch for the battery circuit?</h3>
            <p>Review the battery circuit separately. Ask for the applicable voltage, current direction, fault conditions and switching duty before considering a shared part number.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Prepare the drawing for review",
      content: `
        <p>Check the <a class="text-link" href="/guides/pv-combiner-box-guide">combiner box schedule</a> against the <a class="text-link" href="/guides/solar-pv-protection-system-guide">PV, battery and AC equipment lists</a>. <a class="text-link" href="/resources/buyer-support#upload">Attach the marked drawing and parts list</a> with the revision number and flag any unresolved supply items.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "dc-isolator",
    application: "Solar PV",
  },
};

export default dcIsolatorSelectionGuide;
