import { Guide } from "./index";

const rccbRcboSelectionGuide: Guide = {
  slug: "rccb-rcbo-selection-guide",
  updated: "2026-12-18",
  title: "RCCB vs RCBO Selection Guide for Switchboards",
  description: "Compare RCCB and RCBO protection, read C20 and 30 mA markings, and check Type A evidence and 1P+N dimensions before approving a switchboard order.",
  product: "RCCB / RCBO",
  application: "Residential",
  sections: [
    {
      id: "selection-overview",
      title: "RCCB or RCBO for each circuit?",
      content: `
        <p>Start with the switchboard schedule. Find the device that provides residual current protection and the one that handles overloads and short circuits. This tells you whether to price separate devices or a combined unit.</p>
        <div class="callout"><strong>Example for a four-circuit board</strong><p>One drawing may show a shared RCCB and four branch MCBs. Another may specify one RCBO per circuit. Compare the full parts lists, space and circuits affected by a trip. Ask the designer to approve any change between arrangements.</p></div>
      `,
    },
    {
      id: "what-is-it",
      title: "What protection does each device provide?",
      content: `
        <p><strong>RCCB.</strong> A residual current circuit breaker detects residual current. It relies on separate devices for overcurrent protection. Ask which breaker or fuse the design specifies and request the coordination details.</p>
        <p><strong>RCBO.</strong> A residual current breaker with overcurrent protection combines residual current, overload and short-circuit protection. The <a class="text-link" href="/guides/ac-mcb-selection-guide">AC MCB guide</a> explains the current and trip-curve markings.</p>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "How to read an RCBO schedule",
      content: `
        <p>These example entries describe separate requirements. Confirm the combination for the exact order code.</p>
        <table class="guide-table">
          <thead><tr><th scope="col">Entry</th><th scope="col">What it tells the buyer</th></tr></thead>
          <tbody>
            <tr><th scope="row">C20</th><td>C is the overcurrent trip curve. The rated current is 20 A.</td></tr>
            <tr><th scope="row">30 mA</th><td>Rated residual operating current. Check the sensitivity specified for this circuit.</td></tr>
            <tr><th scope="row">Type A</th><td>Residual current waveforms the device detects. Confirm the type on the datasheet.</td></tr>
            <tr><th scope="row">6 kA</th><td>Short-circuit breaking capacity. Check the voltage, test standard and project fault study.</td></tr>
          </tbody>
        </table>
      `,
    },
    {
      id: "application-match",
      title: "Will a 1P+N RCBO fit the existing board?",
      content: `
        <p>The <a class="text-link" href="/products/1pn-rcbo">TPKELE TPK L6-40 1P+N RCBO</a> lists an 18 mm width. Send the board reference and existing part number. Ask the panel builder to compare the terminal layout, neutral connections, busbar compatibility and enclosure clearance against the model drawing.</p>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which documents cover the quoted variant?",
      content: `
        <p>For household and similar uses, <a class="text-link" href="https://webstore.iec.ch/en/publication/67980">IEC 61008-1</a> covers RCCBs and <a class="text-link" href="https://webstore.iec.ch/en/publication/67981">IEC 61009-1</a> covers RCBOs. Request the model list covered by each report. Check the exact variant and destination-market requirements before accepting a supplier’s compliance claim.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions about Type A and 30 mA",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>Does 30 mA identify a Type A RCBO?</h3>
            <p>No. A 30 mA marking can appear on either an RCCB or an RCBO. Check the device classification and residual current type separately.</p>
          </div>
          <div class="faq-item">
            <h3>Can a supplier substitute Type AC for Type A?</h3>
            <p>Type AC covers sinusoidal AC residual current. Type A also covers pulsating DC residual current. Check the equipment manufacturer’s instructions and local rules with the designer before considering a substitution.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Request a model-specific comparison",
      content: `
        <p><a class="text-link" href="/resources/buyer-support#upload">Attach the circuit schedule or label photo</a> with the quantity per rating and destination country. For Australia or New Zealand, <a class="text-link" href="/products/rcbo-australia-new-zealand#type-a-documents">ask which documents cover the proposed Type A RCBO</a>.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "rccb",
    application: "Residential",
  },
  relatedReading: [
    {
      title: "RCBO requirements for Australia & New Zealand",
      href: "/blog/rcbo-australia-new-zealand-selection-guide",
      description:
        "Region-specific RCBO selection guide covering 30mA sensitivity, Type A vs Type AC, 6kA breaking capacity, 1P+N design and AS/NZS 61009.1 compliance checks.",
      meta: "AUSTRALIA & NEW ZEALAND",
    },
  ],
};

export default rccbRcboSelectionGuide;
