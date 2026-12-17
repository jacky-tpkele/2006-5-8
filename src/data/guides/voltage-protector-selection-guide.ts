import type { Guide } from "./index";

const voltageProtectorSelectionGuide: Guide = {
  slug: "voltage-protector-selection-guide",
  updated: "2026-12-17",
  title: "Voltage Protector Selection Guide for Single- and Three-Phase AC",
  description: "Compare overvoltage and undervoltage protectors, monitoring relays, SPDs and MCBs. Check reset delays and find a DIN rail or plug-in model for a quote.",
  product: "Voltage Protector",
  application: "Residential",
  sections: [
    {
      id: "selection-overview",
      title: "Which circuit needs voltage protection?",
      content: `
        <p>A building with a three-phase supply can have a single-phase appliance on one branch. Identify the circuit you want to protect and what should happen if its voltage goes outside the permitted range. Should the device disconnect the load directly, signal a controller or operate an external contactor?</p>
        <p><a class="text-link" href="/products/category/voltage-protector#compare-models">Compare voltage protector models</a> or use the <a class="text-link" href="#voltage-protector-rfq">quotation checklist</a> if you are working from a drawing.</p>
      `,
    },
    {
      id: "what-is-it",
      title: "Voltage protector vs monitoring relay, SPD and MCB",
      content: `
        <p>An overvoltage and undervoltage protector monitors the supply against upper and lower limits. In a direct-switching model, the device disconnects the load when its trip conditions are met. The reset logic determines how it restores supply.</p>
        <div class="tpk-guide__tableWrap">
          <table class="guide-table">
            <thead><tr><th scope="col">Device</th><th scope="col">What to specify in the inquiry</th></tr></thead>
            <tbody>
              <tr><th scope="row">Adjustable voltage protector</th><td>Identify the load to disconnect. Request the voltage limits, switching rating for that load and reconnection sequence.</td></tr>
              <tr><th scope="row">Voltage monitoring relay</th><td>Identify which conditions the relay should detect and what its output will control. Ask for the contact diagram and output rating for the controller or contactor coil.</td></tr>
              <tr><th scope="row"><a class="text-link" href="/products/ac-spd">AC SPD</a></th><td>A surge protective device limits transient overvoltages. List surge protection separately from a requirement to disconnect during sustained high or low mains voltage.</td></tr>
              <tr><th scope="row"><a class="text-link" href="/products/ac-mcb">AC MCB</a></th><td>A miniature circuit breaker provides overcurrent protection. Identify the breaker on the circuit drawing and specify any voltage monitoring separately.</td></tr>
            </tbody>
          </table>
        </div>
        <figure class="guide-figure">
          <img src="/images/guides/voltage-protector-selection-guide/figure.png" alt="Voltage protector with monitoring, delay logic, display and switching output" />
          <figcaption>Ask which terminals measure the supply and which switch the load or signal a control circuit.</figcaption>
        </figure>
      `,
    },
    {
      id: "single-phase-vs-three-phase",
      title: "Single-phase vs three-phase voltage protectors",
      content: `
        <h3>Single-phase branch or appliance</h3>
        <p>Give the voltage across the conductors supplying the load and identify them on the diagram. State whether you need a DIN rail unit in a panel or a plug-in protector at the appliance. For a plug-in model, include the destination country and the plug and socket types.</p>
        <h3>Three-phase panel or feeder</h3>
        <p>State whether the circuit has three wires or four and whether a neutral is available at the monitoring point. Label line-to-line and line-to-neutral voltages separately where applicable. List the faults to detect, such as phase loss, incorrect phase sequence, voltage unbalance or an open neutral.</p>
        <p>The <a class="text-link" href="/products/stats-06">STATS-06</a> catalog entry specifies a three-phase, four-wire supply. If the drawing shows three wires without a neutral, flag that difference and request a compatible model and terminal diagram before approving the quote.</p>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "Which current rating belongs in the quote?",
      content: `
        <p><strong>Direct load switching.</strong> Send the equipment type, running current and any starting-current data from its manufacturer. Ask the supplier to identify the permissible load for the quoted device and the conditions that apply to its current rating.</p>
        <p><strong>Relay output.</strong> If a separate contactor switches the load, include the coil voltage, AC or DC supply and coil data. Ask for the relay contact rating for that duty. Keep the main load current and control-circuit current on separate lines.</p>
      `,
    },
    {
      id: "reset-and-delay",
      title: "Trip delay, recovery delay and automatic reset",
      content: `
        <p>A quote that says “adjustable delay” leaves the event that starts the timer unclear. Ask for a timing diagram covering these four events.</p>
        <ol>
          <li><strong>Power on.</strong> What happens when the supply first appears or returns after an outage?</li>
          <li><strong>Trip.</strong> How long must voltage remain above or below the trip limit before the output changes? Check the two limits separately.</li>
          <li><strong>Recovery.</strong> At what voltage does the device recognize recovery? How long must the supply remain in range, and what happens if it leaves that range again?</li>
          <li><strong>Reset.</strong> Does the device reconnect automatically or wait for manual acknowledgement? Ask whether the answer changes with the fault type.</li>
        </ol>
        <p>The PN2-VA2 specification lists overvoltage trip delay and reset delay separately. The STATS-06 specification distinguishes power-on delay from protection recovery delay. Ask the equipment manufacturer and project engineer to confirm the permitted restart sequence before accepting automatic reconnection.</p>
      `,
    },
    {
      id: "application-match",
      title: "Which TPKELE model should I ask about?",
      content: `
        <ul>
          <li><a class="text-link" href="/products/pn2-va2">PN2-VA2</a> is a self-resetting DIN rail protector with voltage and current displays. Request the supply variant and wiring diagram for your panel.</li>
          <li><a class="text-link" href="/products/pn2-vak">PN2-VAK</a> adds an accumulated energy display in kWh. Specify whether local readings meet the project requirement.</li>
          <li><a class="text-link" href="/products/stats-06">STATS-06</a> lists phase loss, sequence, unbalance and open-neutral detection. Ask how the output responds to each fault on a three-phase, four-wire installation.</li>
          <li>For a plug-in voltage protector, compare the adjustable recovery delay on <a class="text-link" href="/products/czva1">CZVA1</a> with the fixed recovery delay on <a class="text-link" href="/products/czva2">CZVA2</a>. Confirm the plug, socket and load rating for the exact version.</li>
        </ul>
      `,
    },
    {
      id: "voltage-protector-rfq",
      title: "Voltage protector quotation checklist",
      content: `
        <p>Use one line per circuit or model in your request for quotation (RFQ). Mark any missing design values as pending.</p>
        <ul>
          <li><strong>Supply and load.</strong> Include the phase and wire count, voltage, frequency, load type, running current and starting data.</li>
          <li><strong>Operation.</strong> State whether the device switches the load or sends a control signal. List the faults, approved voltage limits, timing requirements and reset mode.</li>
          <li><strong>Installation.</strong> Include the single-line diagram, equipment nameplate or existing model number. Give available panel space or the plug and socket details.</li>
          <li><strong>Order.</strong> Specify sample and batch quantities, destination, desired delivery date and any private-label or packaging requirements.</li>
        </ul>
        <div class="callout">
          <p><strong>Example inquiry for a panel.</strong> “Please quote the STATS-06 for the three-phase, four-wire feeder shown on our drawing. We need phase-loss and phase-sequence monitoring. Please confirm the output arrangement, power-on and recovery delays, and whether manual reset is available. Quote the sample and production batch separately.”</p>
          <p><a class="text-link" href="/resources/buyer-support#upload">Attach a drawing or equipment list</a> with your inquiry. If you already have a model and quantity, <a class="text-link" href="/voltage-protector-manufacturer">request a sample or bulk quote</a>.</p>
        </div>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which documents should accompany the offer?",
      content: `
        <p>Ask for the exact model code, datasheet, terminal drawing, timing diagram and parameter list. For a tender, identify the destination and required standard edition, then check which models and functions each report or declaration covers.</p>
        <p>For example, <a class="text-link" href="https://webstore.iec.ch/en/publication/26395">IEC 63052</a> has a defined scope for household and similar power-frequency overvoltage protection. <a class="text-link" href="https://webstore.iec.ch/en/publication/65314">IEC 61643-11</a> covers AC surge protective devices, and <a class="text-link" href="https://webstore.iec.ch/en/publication/21972">IEC 60898-1</a> addresses AC overcurrent circuit breakers for household and similar installations. Confirm applicability for the actual equipment with the project engineer.</p>
      `,
    },
    {
      id: "faq",
      title: "Frequently asked questions",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>Can a voltage monitoring relay switch my appliance directly?</h3>
            <p>Check the output diagram and the contact rating for that load. A relay intended to operate a contactor coil may only carry control-circuit current. Ask the supplier to identify which component carries the appliance current.</p>
          </div>
          <div class="faq-item">
            <h3>Does an overcurrent setting mean I can remove the circuit breaker?</h3>
            <p>An adjustable current threshold alone does not establish short-circuit breaking capacity. Have the circuit designer verify the protective devices and their coordination before any change.</p>
          </div>
          <div class="faq-item">
            <h3>Does self-resetting mean the delay is adjustable?</h3>
            <p>Self-resetting describes how the device returns to service. The waiting time may be fixed or adjustable. Request both the reset method and the delay specification for the exact model.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Compare models or request pricing",
      content: `
        <p><a class="text-link" href="/products/category/voltage-protector#compare-models">Compare DIN rail and plug-in voltage protectors</a> and open a model page to request its datasheet or price.</p>
        <p>For several models or a private-label order, <a class="text-link" href="/voltage-protector-manufacturer">send a wholesale or OEM inquiry</a> with quantities by model and the destination market.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "voltage-protector",
    application: "Residential",
  },
};

export default voltageProtectorSelectionGuide;
