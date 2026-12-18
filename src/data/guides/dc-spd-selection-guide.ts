import type { Guide } from "./index";

const dcSpdGuide: Guide = {
  slug: "dc-spd-selection-guide",
  updated: "2026-12-18",
  title: "DC SPD Selection and Replacement Cartridges for Solar PV",
  description: "Compare PV surge protector ratings, match a replacement cartridge to its base and see which documents to request from a DC SPD supplier.",
  product: "DC SPD",
  application: "Solar PV",
  sections: [
    {
      id: "selection-overview",
      title: "Complete SPD or spare cartridge?",
      content: `
        <p>A parts list that says “1000 V DC, 40 kA” leaves the supplier with two questions. Does the price need to include the mounting base? If the base is already in the panel, which cartridge does it accept?</p>
        <p>For a new combiner box, start with the <a class="text-link" href="#key-selection-parameters">PV design and ratings</a>. For a replaceable DC SPD cartridge, give the supplier the manufacturer, base reference and cartridge code. Use the <a class="text-link" href="#spd-replacement-rfq">replacement request checklist</a> to obtain a price for the correct part.</p>
      `,
    },
    {
      id: "what-is-it",
      title: "What does a DC SPD do?",
      content: `
        <p>A surge protective device (SPD) limits transient overvoltages and diverts surge current. In a solar project, identify where the device appears on the electrical drawing. A PV combiner box and the AC distribution board at the inverter output can have different surge protection requirements.</p>
        <p>On a pluggable model such as the <a class="text-link" href="/products/dc-spd-2p">TPKELE DC 2P SPD</a>, the base and replaceable module are separate parts. The complete device rating helps identify the assembly. The manufacturer’s spare-parts list identifies which module belongs in that base.</p>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "Which ratings belong on the quotation?",
      content: `
        <p>Use the approved project schedule and the supplier’s datasheet side by side. Ask the supplier to fill in missing fields for the exact order code.</p>
        <table class="guide-table">
          <thead><tr><th scope="col">Field</th><th scope="col">What to compare</th></tr></thead>
          <tbody>
            <tr><th scope="row">PV voltage</th><td>Record the array’s maximum open-circuit voltage from the design and the SPD’s maximum continuous operating voltage (Ucpv) in separate fields.</td></tr>
            <tr><th scope="row">Type and poles</th><td>Copy the specified SPD type and circuit arrangement. Ask for the manufacturer’s diagram showing the protection paths.</td></tr>
            <tr><th scope="row">In and Imax</th><td>List nominal and maximum discharge current separately, with the test waveform. Ask which current the advertised kA rating refers to.</td></tr>
            <tr><th scope="row">Up</th><td>Request the voltage protection level for each applicable protection path so the project engineer can review it against the equipment specification.</td></tr>
            <tr><th scope="row">Base options</th><td>Check the mounting width, module references and any required remote alarm contact against the order drawing.</td></tr>
          </tbody>
        </table>
      `,
    },
    {
      id: "application-match",
      title: "PV DC and AC models compared",
      content: `
        <p>These two TPKELE Type 2 assemblies both list a nominal discharge current of 20 kA and a maximum discharge current of 40 kA for an 8/20 µs waveform. Their voltage markings and base arrangements differ.</p>
        <table class="guide-table">
          <thead><tr><th scope="col">Assembly</th><th scope="col">Catalogue details to check</th></tr></thead>
          <tbody>
            <tr><th scope="row"><a class="text-link" href="/products/dc-spd-2p">DC 2P SPD</a></th><td>PV DC, two poles, Ucpv 1000 V DC, 36 mm wide. Request the PV cartridge reference for the exact base.</td></tr>
            <tr><th scope="row"><a class="text-link" href="/products/ac-spd-4p">AC 4P SPD</a></th><td>Three phases and neutral, Uc 385 V AC, 72 mm wide. Ask the manufacturer to identify the replacement module for each required position.</td></tr>
          </tbody>
        </table>
        <p>Keep separate stock codes for the two assemblies. A matching current rating, colour or housing width cannot establish cartridge compatibility.</p>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which documents cover the assembly?",
      content: `
        <p><a class="text-link" href="https://webstore.iec.ch/en/publication/26931">IEC 61643-31</a> covers product requirements and tests for SPDs on the DC side of PV installations. <a class="text-link" href="https://webstore.iec.ch/en/publication/30774">IEC 61643-32</a> covers selection and coordination in PV systems. For the AC side, check the scope of <a class="text-link" href="https://webstore.iec.ch/en/publication/65314">IEC 61643-11</a>.</p>
        <p>Ask for the report number, edition tested and model list. If a report names the complete assembly while the quote names a loose cartridge, request the manufacturer’s document linking that spare to the tested assembly.</p>
      `,
    },
    {
      id: "spd-replacement-rfq",
      title: "Request a replacement DC SPD cartridge",
      content: `
        <p>Send one line per base and cartridge combination. Copy the codes from existing equipment records, label photos or the original order. If a reference is missing, mark it as unknown.</p>
        <ul>
          <li><strong>Identify the device.</strong> Include the manufacturer, base code, cartridge code, position and voltage markings.</li>
          <li><strong>Define the quantity.</strong> Specify individual cartridges, complete sets or complete SPDs with bases. Give the delivery country and required date.</li>
          <li><strong>Ask for a written match.</strong> Request the spare part number, compatible base list, separate price and lead time. If the supplier can only offer a complete unit, ask for a separate quotation for engineering review.</li>
        </ul>
        <p>To send a label photo or parts list, use the <a class="text-link" href="/resources/buyer-support#upload">file enquiry form</a>. For an inverter’s AC output, use the <a class="text-link" href="/products/category/spd/ac-spd#replacement">AC SPD replacement module request</a>.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions about replacement modules",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>Can a supplier match a DC SPD cartridge from a photo?</h3>
            <p>A legible photo can narrow down the series. Ask for the manufacturer’s compatibility list or a written cross-reference covering the exact base and module before ordering, especially if the proposed spare carries a different brand.</p>
          </div>
          <div class="faq-item">
            <h3>What if the manufacturer has renumbered an AC SPD replacement module?</h3>
            <p>Request the change notice showing both codes, the affected base revisions and the applicable pole positions. Keep it with the purchase order so the receiving team can check the new label.</p>
          </div>
          <div class="faq-item">
            <h3>Does a pluggable design mean I can buy one spare?</h3>
            <p>Separate supply depends on the model and packing policy. Ask whether the unit price covers one plug, a set or the complete assembly, and confirm the minimum order for that item.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Plan spare stock for a PV project",
      content: `
        <p>Compare the <a class="text-link" href="/products/category/spd/dc-spd#replacement">DC SPD cartridge options</a> with the device list in the <a class="text-link" href="/guides/pv-combiner-box-guide">PV combiner box specification</a>. Keep the accepted spare code beside each installed base code.</p>
        <p>For repeat orders, ask the <a class="text-link" href="/spd-manufacturer">SPD manufacturer</a> to confirm the packaging unit and how it will communicate changes to spare part numbers.</p>
      `,
    },
  ],
  marketAccessAdvisor: {
    enabled: true,
    product: "dc-spd",
    application: "Solar PV",
  },
};

export default dcSpdGuide;
