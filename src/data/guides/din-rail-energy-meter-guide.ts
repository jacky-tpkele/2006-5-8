import type { Guide } from "./index";

const dinRailEnergyMeterGuide: Guide = {
  slug: "din-rail-energy-meter-guide",
  updated: "2026-12-18",
  title: "DIN Rail Energy Meter Selection and IEC 62053-21",
  description: "Compare ADD, DDS and D52-2068 DIN rail meters. Check direct or CT inputs, kWh readings and IEC 62053-21 test evidence before requesting a quote.",
  product: "Energy Meter",
  application: "Commercial",
  sections: [
    {
      id: "selection-overview",
      title: "Who needs the reading?",
      content: `
        <p>A facilities team may need a monthly kWh total at the panel. A building operator may need the same total in a data logger. A buyer allocating tenant charges also needs to know which evidence the local metering authority accepts.</p>
        <p>Start with the intended use, then <a class="text-link" href="#application-match">compare the meter displays</a>. If the purchase specification names an accuracy class, check the <a class="text-link" href="#standards-and-compliance">IEC 62053-21 report details</a> before you <a class="text-link" href="#energy-meter-rfq">request a sample</a>.</p>
      `,
    },
    {
      id: "what-is-it",
      title: "What do W and kWh tell you?",
      content: `
        <p>A DIN rail energy meter records energy use in a panel. Watts (W) show power at a particular moment. Kilowatt-hours (kWh) show energy accumulated over time. A steady 1.2 kW load running for two hours uses 2.4 kWh.</p>
        <p>The <a class="text-link" href="/products/d52-2068-energy-meter">D52-2068</a> displays both values. If your customer compares monthly totals, ask which counter the display shows, who can reset it and whether it retains its value after a power interruption.</p>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "Direct connection or current transformers?",
      content: `
        <p>Ask the panel designer for the supply voltage, frequency, phase and wire count, expected current and measurement method. A common mounting rail tells you little about the electrical input.</p>
        <table class="guide-table">
          <thead><tr><th scope="col">Measurement method</th><th scope="col">What to request from the supplier</th></tr></thead>
          <tbody>
            <tr><th scope="row">Direct connection</th><td>The meter measures the circuit current directly. Request the exact current rating, terminal details and connection drawing for the proposed version.</td></tr>
            <tr><th scope="row">External current transformer (CT)</th><td>The meter reads a signal from the CT. Give the supplier the CT reference, ratio and output specification. Request a written input match and confirm whether the quoted price includes the CTs.</td></tr>
          </tbody>
        </table>
        <p>For an existing panel, include the available width and depth. If you want to keep the existing CTs, ask the supplier to identify the compatible meter version and explain how the displayed total accounts for the CT ratio.</p>
      `,
    },
    {
      id: "application-match",
      title: "Compare ADD, DDS and D52-2068 meters",
      content: `
        <p>Use these catalogue examples to shortlist a sample by the information your customer needs to read.</p>
        <table class="guide-table">
          <thead><tr><th scope="col">Meter</th><th scope="col">What distinguishes this model?</th></tr></thead>
          <tbody>
            <tr><th scope="row"><a class="text-link" href="/products/add-single-phase-energy-meter">ADD</a></th><td>Single-phase energy readings in an 18 mm body. The listed version has an LCD and a 230 V, 5(60) A rating. Check the dimensional drawing against the panel opening.</td></tr>
            <tr><th scope="row"><a class="text-link" href="/products/dds-series-energy-meter">DDS662, DDS667 and DDS668</a></th><td>DDS662 displays energy, voltage, power and current. DDS667 adds a backlight and frequency readings. DDS668 also shows power factor. Specify the exact suffix and supply version.</td></tr>
            <tr><th scope="row"><a class="text-link" href="/products/d52-2068-energy-meter">D52-2068</a></th><td>One screen shows voltage, current, active power, energy, frequency and power factor. Confirm whether the quoted version has a built-in sensor or uses an external CT.</td></tr>
          </tbody>
        </table>
        <p>For a three-phase board, send the system drawing and request the three-phase model code separately. Ask the supplier to identify the readings available per phase and the combined energy total.</p>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "What does IEC 62053-21 cover?",
      content: `
        <p><a class="text-link" href="https://webstore.iec.ch/en/publication/28660">IEC 62053-21:2020</a> covers type testing of static meters that measure AC active energy on 50 Hz or 60 Hz networks. Its scope includes accuracy classes 0.5, 1 and 2.</p>
        <p>If a quotation cites this standard, ask for the report number, issuing laboratory, edition, accuracy class and list of covered models. Match the proposed variant, input arrangement and ratings to the report and nameplate. Ask the supplier to explain any difference in model codes.</p>
        <p>For billing, confirm the destination’s metering requirements with the project owner or relevant authority. A type-test report alone cannot establish permission to use a particular meter for charging customers.</p>
      `,
    },
    {
      id: "energy-meter-rfq",
      title: "Request a meter sample and quotation",
      content: `
        <p>Describe what the customer will do with the reading. For example, a distributor can ask for a sample that shows monthly kWh on the panel and sends the same total to an existing logger.</p>
        <ul>
          <li><strong>Panel.</strong> Give the phase and wire count, voltage, frequency, current range, available space and any existing CT references.</li>
          <li><strong>Readings.</strong> List the values needed on the screen and the values the logger must collect. Name the logger and communication method if known.</li>
          <li><strong>Evidence.</strong> State the required standard, accuracy class and intended use. Request the exact model code, technical drawing and applicable report before accepting a substitute.</li>
          <li><strong>Order.</strong> Separate the sample quantity from the production quantity. Give the delivery country and ask for prices, included accessories and lead times for both.</li>
        </ul>
        <p>Have an existing meter schedule or CT label photo? Use the <a class="text-link" href="/resources/buyer-support#upload">file enquiry form</a> to send it with your request.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions for the meter supplier",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>Does a pulse constant mean the meter connects to my logger?</h3>
            <p>The ADD listing gives a pulse constant of 1600 imp/kWh. Before specifying a logger connection, request the output terminal drawing, signal type and pulse settings for the exact variant. Confirm that the logger accepts that signal.</p>
          </div>
          <div class="faq-item">
            <h3>What should I request for Modbus over RS485?</h3>
            <p>Ask which version supports the protocol. Request its register map, serial settings, units and scaling for the energy total. Have the supplier demonstrate a reading from the proposed sample alongside the display value.</p>
          </div>
          <div class="faq-item">
            <h3>How can I check a sample before a repeat order?</h3>
            <p>Record the model suffix and nameplate, then compare two dated display readings with the corresponding logger records. Keep the accepted register map and drawing with the order. This checks data collection. Accuracy verification requires separate evidence.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Compare meters and sourcing options",
      content: `
        <p>Review the <a class="text-link" href="/products/energy-meter">DIN rail meter range</a> for panel projects. For distributor orders, ask the <a class="text-link" href="/energy-meter-manufacturer">energy meter manufacturer</a> to confirm the label, packaging, sample reference and inspection records for each variant.</p>
        <p>If the customer also wants remote switching, review the <a class="text-link" href="/guides/wifi-circuit-breaker-buying-guide#metering-checks">Wi-Fi breaker metering checks</a> before comparing the two product types.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "energy-meter",
    application: "Commercial",
  },
};

export default dinRailEnergyMeterGuide;
