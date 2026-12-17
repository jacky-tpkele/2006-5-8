import { Guide } from "./index";
import { acRatingArticle } from "../product-discovery";

const acMcbGuide: Guide = {
  slug: "ac-mcb-selection-guide",
  updated: "2026-12-17",
  title: "AC MCB Selection Guide | How to Read a Breaker Rating",
  description: "Read a C16 breaker rating, check breaking capacity in kA and use a sample C-curve MCB enquiry to compare factory prices from AC MCB suppliers.",
  product: "AC MCB",
  application: "Commercial",
  sections: [
    {
      id: "selection-overview",
      title: "How to read an MCB rating on a breaker label",
      content: `
        <p>On a miniature circuit breaker marked <strong>C16</strong>, C identifies the trip curve and 16 is the rated current in amperes. A B16 and a C16 have the same current rating but different tripping characteristics. The marking alone does not establish whether they are interchangeable.</p>
        <p>Look for a separate short-circuit breaking capacity in the datasheet. A value quoted in kA describes a fault-current rating under specified conditions. Record the voltage and standard beside that value when comparing supplier offers.</p>
        <p>Ask the project engineer to verify the circuit requirements. <a class="text-link" href="/products/ac-mcb">View AC MCB models</a> or <a class="text-link" href="/resources/buyer-support#upload">attach an existing label photo or panel schedule</a>.</p>
      `,
    },
    {
      id: "c-curve-quote",
      title: "How to request a factory price for a C-curve MCB",
      content: `
        <p>Give each AC MCB supplier the same specification and quantities. This example uses the <a class="text-link" href="/products/ac-mcb-1p">TPKELE AC MCB 1P</a> as a starting point. Replace the values with those on your approved schedule.</p>
        <div class="callout"><strong>Example enquiry for a C16 breaker</strong>
          <p>Please confirm whether you can supply a 1P, C-curve, 16 A MCB for 230 V AC, 50 Hz, with a rated short-circuit capacity (Icn) of 6 kA at 230 V under IEC 60898-1. Send the exact part number, trip curve and dimensional drawing.</p>
          <p>Quote 100 and 500 units separately in the same currency. Show the minimum order, packing, lead time and factory collection point. List freight to [city, country] and any private-label charges separately.</p>
        </div>
        <p>These are sample requirements. Ask the factory to confirm the combination and flag any substitutions before you compare unit prices.</p>
      `,
    },
    {
      id: "what-is-it",
      title: "What is an AC MCB?",
      content: `
        <p>An AC miniature circuit breaker (MCB) provides overload and short-circuit protection for an alternating-current circuit. If the panel schedule also calls for residual current protection, look for the separate requirement in the design. A standard MCB does not provide that function.</p>
        <p>Compare the protection functions in the <a class="text-link" href="/guides/rccb-rcbo-selection-guide">RCCB and RCBO guide</a> before requesting a combined device.</p>
        <figure class="guide-figure">
          <img src="/images/guides/ac-mcb-selection-guide/figure.png" alt="Functional selection view for AC MCB" />
          <figcaption>Figure 1. Functional selection view for AC MCB</figcaption>
        </figure>
      `,
    },
    {
      id: "key-selection-parameters",
      title: "Which ratings should match the panel schedule?",
      content: `
        <table class="guide-table">
          <thead><tr><th>Check</th><th>Example</th><th>What to verify</th></tr></thead>
          <tbody>
            <tr><td>Supply</td><td>230 V AC, 50 Hz</td><td>Voltage and frequency for this pole arrangement</td></tr>
            <tr><td>Rated current</td><td>16 A</td><td>Approved current and any derating for the enclosure</td></tr>
            <tr><td>Trip curve</td><td>C</td><td>Time-current curve for the specified load</td></tr>
            <tr><td>Poles</td><td>1P</td><td>Which conductors the device switches and protects</td></tr>
            <tr><td>Breaking capacity</td><td>6 kA Icn</td><td>Fault level at the installation point, voltage and test standard</td></tr>
          </tbody>
        </table>
      `,
    },
    {
      id: "application-match",
      title: "Replacement orders and new panels",
      content: `
        <p><strong>Replacement order.</strong> Send the original part number, label photo and panel dimensions. Ask for a drawing showing module width, terminals and busbar connections so the panel builder can check fit.</p>
        <p><strong>New panel or distributor order.</strong> List each pole count, current and trip curve on its own line with a quantity. Keep the <a class="text-link" href="/products/ac-mcb-2p">2P</a>, <a class="text-link" href="/products/ac-mcb-3p">3P</a> and <a class="text-link" href="/products/ac-mcb-4p">4P</a> options separate when requesting samples.</p>
        <figure class="guide-figure">
          <img src="/images/guides/ac-mcb-selection-guide/quick-flow.png" alt="Quick selection workflow for AC MCB" />
          <figcaption>Figure 2. Quick selection workflow for AC MCB</figcaption>
        </figure>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Which documents should accompany the quote?",
      content: `
        <p><a class="text-link" href="https://webstore.iec.ch/en/publication/66269">IEC 60898-1</a> covers AC circuit breakers for household and similar installations. If the project specifies it, ask for the applicable edition and evidence covering the quoted model, pole count and rating. Check destination-market requirements before approving the order.</p>
      `,
    },
    {
      id: "faq",
      title: "Questions about breaker ratings and price",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>Can a supplier replace a C16 with a B16?</h3>
            <p>Both are rated 16 A. Ask for both trip curves and have the project engineer review load starting current and fault protection before accepting a change.</p>
          </div>
          <div class="faq-item">
            <h3>Why does the same breaker have two kA values?</h3>
            <p>A datasheet may list Icn under IEC 60898-1 and Icu under IEC 60947-2. Compare the value specified by the project at the same voltage and under the same standard. Ask the engineer to check it against the fault study.</p>
          </div>
          <div class="faq-item">
            <h3>Does a bulk price apply to a mixed order?</h3>
            <p>Ask whether the quantity threshold applies to each part number or the whole order. Request separate costs for samples, branded cartons and label setup.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Before placing a factory order",
      content: `
        <p>Review <a class="text-link" href="/mcb-manufacturer">TPKELE’s MCB manufacturing options</a> and check the destination in the <a class="text-link" href="/resources/market-access-advisor">Market Access Advisor</a>. Record the approved sample number, label artwork and document list on the purchase order.</p>
      `,
    },
  ],
  relatedReading: [{
    title: "AC MCB ratings and trip curves",
    href: acRatingArticle,
    description: "Review device markings, coordination and derating in the detailed technical article.",
  }],
  marketAccessAdvisor: {
    enabled: true,
    product: "ac-mcb",
    application: "Commercial",
  },
};

export default acMcbGuide;
