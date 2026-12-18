import type { Guide } from "./index";

const solarPvProtectionSystemGuide: Guide = {
  slug: "solar-pv-protection-system-guide",
  updated: "2026-12-18",
  title: "Solar PV Protection Guide for Array, Battery and AC Boxes",
  description: "Specify a custom power distribution box for each part of a solar project. Compare PV combiners, battery DC boxes and AC panels using a Mongolia project example.",
  product: "PV Protection System",
  application: "Solar PV",
  sections: [
    {
      id: "selection-overview",
      title: "Which box does the solar project need?",
      content: `
        <p>A request for a “solar distribution box” can describe several different assemblies. Start with the single-line diagram and give each box a reference. Write down what feeds it, what it supplies and which equipment the customer already owns.</p>
        <p>For a hybrid installation, price the PV array, battery circuit and inverter AC output separately wherever the design shows separate boxes. The <a class="text-link" href="#application-match">Mongolia project example</a> shows how a buyer distinguished two of these assemblies on one order.</p>
      `,
    },
    {
      id: "what-is-it",
      title: "PV combiner box vs battery DC box vs AC panel",
      content: `
        <div class="tpk-guide__tableWrap">
          <table class="guide-table">
            <thead><tr><th scope="col">Position on the drawing</th><th scope="col">What to put on the quotation line</th></tr></thead>
            <tbody>
              <tr><th scope="row">Solar array to inverter</th><td><a class="text-link" href="/products/combiner-box">PV combiner box</a>. Show the incoming strings, output groups and destination inverter inputs. Include the module datasheet and the protection shown for each group.</td></tr>
              <tr><th scope="row">Battery bank to DC bus or inverter</th><td><a class="text-link" href="/products/dc-distribution-box">Battery DC distribution box</a>. Give the number of battery cabinets, nominal and maximum voltage, charge and discharge currents, and circuit references for the DC feeders.</td></tr>
              <tr><th scope="row">Inverter AC output to loads or switchboard</th><td><a class="text-link" href="/products/ac-distribution-box">AC distribution box</a>. List the inverter outputs, voltage, phase and wire arrangement, outgoing feeders and any required metering.</td></tr>
            </tbody>
          </table>
        </div>
        <p>If a parts list just says “battery box”, clarify whether it means a cabinet holding battery modules or a separate electrical panel between the batteries and inverters. State who supplies the battery modules, racks and interconnecting cables.</p>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "How to read the protection schedule",
      content: `
        <p>Give each device in the bill of materials a circuit reference and a quantity per panel. These are the distinctions to check when a supplier proposes an alternative.</p>
        <ul>
          <li><strong>PV fuse and holder.</strong> Match both part numbers to the string circuit shown. Ask which fuse links ship installed and how many spares are included.</li>
          <li><strong>DC circuit breaker.</strong> Distinguish a <a class="text-link" href="/products/dc-mcb">miniature breaker (MCB)</a> from a <a class="text-link" href="/products/dc-mccb">molded case breaker (MCCB)</a>. Request the DC voltage, rated current, pole diagram and breaking capacity for the proposed version.</li>
          <li><strong>Surge protective device (SPD).</strong> Label the circuit on every line. A <a class="text-link" href="/products/dc-spd">PV DC SPD</a> on the array and an <a class="text-link" href="/products/ac-spd">AC SPD</a> on an inverter output have different applications. Ask for the device code and applicable voltage data for each position.</li>
          <li><strong>DC isolator.</strong> Identify where the design calls for isolation. Ask for the switch designation, intended switching duty and whether the inverter already includes that function.</li>
        </ul>
        <p>Ask the project engineer to confirm the prospective fault current and protection requirements at each location. Keep any proposed substitutions visible until the engineer has checked them against the design.</p>
      `,
    },
    {
      id: "application-match",
      title: "How the Mongolia project split the DC and AC boxes",
      content: `
        <p>The <a class="text-link" href="/projects/mongolia-ulaanbaatar-battery-storage">Ulaanbaatar solar and battery project</a> covered two hybrid systems. The 30 kW system had three inverters and the 20 kW system had two. The customer supplied the PV modules, batteries and inverters. TPKELE's scope covered the distribution boxes.</p>
        <ul>
          <li><strong>DC-01 and DC-02.</strong> The project parts list specified a two-pole 300 A DC MCCB and twelve PG21 cable glands per battery-side box. These were requirements for this particular drawing.</li>
          <li><strong>AC-01 and AC-02.</strong> The parts list included a four-pole AC breaker and a four-pole AC SPD for each inverter output. AC-01 also listed six outgoing feeders.</li>
        </ul>
        <p>Compare the <a class="text-link" href="/projects/mongolia-ulaanbaatar-battery-storage#equipment">box contents and customer-supplied equipment</a>. The inverter count explains the different quantities of AC devices. The DC box line identifies a battery feeder, even though the overall project includes solar strings.</p>
      `,
    },
    {
      id: "distribution-box-rfq",
      title: "How to request a custom power distribution box quote",
      content: `
        <p>Send the latest drawing revision with a numbered equipment list. For repeat installations, separate the number of boxes from the number of devices inside each box.</p>
        <ol>
          <li><strong>Identify each panel.</strong> Supply the reference, quantity, circuit endpoints, equipment models and any reserved ways. Include the battery and inverter datasheets for storage projects.</li>
          <li><strong>Define the enclosure.</strong> Mark the mounting location, available dimensions, entry side, cable sizes, environmental conditions and label language.</li>
          <li><strong>Separate supply responsibilities.</strong> Identify who provides the breakers, glands, internal wiring, field cables and equipment outside the box.</li>
          <li><strong>Compare the offers.</strong> Ask for unit prices by panel, the proposed parts list, marked-up drawing, exclusions and delivery schedule to the stated destination.</li>
        </ol>
        <div class="callout">
          <p><strong>Drawing review question.</strong> “Does the quantity shown for AC-02 cover one panel or all identical panels? Please show the device count per panel and the total number of panels in separate columns.”</p>
        </div>
        <p><a class="text-link" href="/resources/buyer-support#upload">Attach the drawing and parts list</a>. If the drawing is still in progress, <a class="text-link" href="/resources/buyer-support#request">send the panel references and known equipment details</a> and flag any undecided items.</p>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which requirements apply to each part of the system?",
      content: `
        <p><a class="text-link" href="https://webstore.iec.ch/en/publication/110893">IEC 62548-1 with its 2025 amendment</a> addresses PV array design. Its scope includes provisions for arrays directly connected to batteries and excludes the storage devices themselves. <a class="text-link" href="https://webstore.iec.ch/en/publication/65748">IEC 60364-7-712:2025</a> addresses PV electrical installations, including installations with energy storage.</p>
        <p>Ask the engineer and importer which editions and local requirements apply to the project. In the quotation, match the requested records to the relevant assembly, component or installation. Check that any test report identifies the item being offered.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions about hybrid solar projects",
      content: `
        <h3>Can the supplier quote a battery DC box from the battery capacity in kWh?</h3>
        <p>Energy capacity alone leaves the voltage, feeder currents and fault conditions open. Use the <a class="text-link" href="/guides/dc-mcb-selection-guide#battery-breaker-rfq">battery breaker checklist</a> to identify the missing inputs.</p>
        <h3>Does a solar installation always need a separate PV combiner?</h3>
        <p>Check the inverter input schedule and the external equipment on the approved drawing. A battery-side box on the equipment list does not establish that the array needs another enclosure.</p>
        <h3>Where should automatic changeover appear?</h3>
        <p>If the drawing calls for transfer between two power sources, specify those sources and the load supplied. Identify whether the buyer wants a separate <a class="text-link" href="/products/ats-panel">automatic transfer switch panel</a> or a section in another board. The <a class="text-link" href="/projects/zimbabwe-sirdc-solar-project">Zimbabwe procurement brief</a> shows how a buyer listed changeover equipment.</p>
      `,
    },
    {
      id: "related-products",
      title: "Prepare separate equipment lists",
      content: `
        <p><a class="text-link" href="/products/distribution-boxes">Compare custom power distribution boxes</a> across the project. For the solar array, use the <a class="text-link" href="/guides/pv-combiner-box-guide#combiner-box-rfq">PV combiner box RFQ checklist</a>. For the inverter output, <a class="text-link" href="/products/distribution-boxes/configurator?type=ac">start an AC panel configuration</a>.</p>
        <p>For a battery feeder with a project-specific MCCB, include the breaker reference on the drawing. If the required device is missing from the configurator, list it separately for technical review.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "dc-mcb",
    application: "Solar PV",
  },
};

export default solarPvProtectionSystemGuide;
