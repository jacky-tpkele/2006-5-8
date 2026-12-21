import type { Guide } from "./index";

const wifiGuide: Guide = {
  slug: "wifi-circuit-breaker-buying-guide",
  published: "2026-12-17",
  updated: "2026-12-21",
  title: "Wi-Fi Circuit Breakers with kWh Metering: A Buyer’s Guide",
  description: "Compare 18 mm, 2P and earth leakage models. Check what the app measures, which documents to request and how to order a sample for your market.",
  product: "Smart Wi-Fi MCB",
  application: "Panel builders and distributors",
  sections: [
    {
      id: "compare-versions",
      title: "Which Wi-Fi model should I request?",
      content: `
        <p>If your customer wants to see how much electricity a circuit uses each day, ask for a sample that shows <strong>energy in kWh</strong> and an example of the history screen. A live power reading in watts only tells you what the circuit is drawing at that moment.</p>
        <p>All three TPKELE models below list energy monitoring. The space available on the rail, relay arrangement and extra measurements determine which sample to request. <a class="text-link" href="#sample-request">Prepare a sample inquiry</a>.</p>
        <table class="guide-table">
          <thead><tr><th scope="col">Model</th><th scope="col">Width</th><th scope="col">What to verify on the sample</th></tr></thead>
          <tbody>
            <tr><th scope="row"><a class="text-link" href="/products/wifi-smart-mcb-1p">Compact 1P</a></th><td>18 mm</td><td>Single relay. Ask for the terminal drawing and check the available depth in the panel.</td></tr>
            <tr><th scope="row"><a class="text-link" href="/products/wifi-smart-mcb-2p">2P Wi-Fi</a></th><td>36 mm</td><td>Single or dual relay. Ask which conductors the quoted version switches and confirm its supply voltage.</td></tr>
            <tr><th scope="row"><a class="text-link" href="/products/wifi-earthleakage-mcb">Earth leakage model</a></th><td>36 mm</td><td>Ask for a screen showing leakage current and separate documentation for any required trip function.</td></tr>
          </tbody>
        </table>
        <p>For a repeat order, match the part number, relay version and nameplate to the approved sample. Two units can take the same space in a panel and have different switching functions.</p>`,
    },
    {
      id: "metering-checks",
      title: "Can I use the kWh reading for billing?",
      content: `
        <p>A kWh display alone cannot establish billing accuracy. If the goal is to allocate tenant charges, give the supplier the destination country and metering requirements. Request the applicable accuracy class and supporting documents for the exact meter. Check local acceptance before specifying it for billing.</p>
        <p>For example, a shop manager comparing overnight energy use needs readings over a known interval. Ask for two dated readings from the same device, details of when the counter resets and a sample of any downloadable records. Confirm which functions are available in the destination market.</p>
        <p>For a separate meter, compare <a class="text-link" href="/products/category/energy-meter">DIN rail energy meters</a>. The <a class="text-link" href="https://webstore.iec.ch/en/publication/28660">IEC 62053-21 scope</a> describes accuracy requirements for certain AC active energy meters. A reference to this standard is not evidence that a particular Wi-Fi model has passed testing.</p>`,
    },
    {
      id: "app-and-protection",
      title: "What happens if Wi-Fi goes offline?",
      content: `
        <p>Ask the manufacturer to demonstrate the exact sample with its normal app connection and with the network unavailable. Record which schedules run locally, whether the energy total is retained, how status is reported on reconnection and what happens after a supply interruption. Document the firmware and app versions used for the demonstration.</p>
        <p>Have the panel designer review the protective devices separately. Remote switching, a configurable current value and a leakage display do not establish short-circuit breaking capacity or residual-current protection. Request the relevant model-specific test evidence and the proposed protection arrangement.</p>`,
    },
    {
      id: "sample-request",
      title: "What should an importer request before a bulk order?",
      content: `
        <p>Send the <a class="text-link" href="/products/smart-circuit-breaker">Wi-Fi circuit breaker manufacturer</a> the destination, panel space, supply details, sample quantity and estimated order size. If you need your own brand, include the label language, packaging and user manual requirements.</p>
        <p>Ask the exporter to identify the sample version on the quote. Keep its label photo, dimension drawing and app screens with your purchase specification so you can compare the first shipment with the approved sample.</p>
        <p>Use the <a class="text-link" href="/tools/wifi-breaker-oem-checklist">Wi-Fi breaker OEM checklist</a> to flag differences in the relay option, app settings and carton labels. Print a copy for the receiving team or export the comparison as a CSV file.</p>`,
    },
  ],
  relatedReading: [{
    title: "Smart circuit breaker vs traditional breaker",
    href: "/blog/smart-circuit-breaker-vs-traditional-breaker",
    description: "Compare switching, monitoring and protection functions when reviewing a panel specification.",
  }],
};

export default wifiGuide;
