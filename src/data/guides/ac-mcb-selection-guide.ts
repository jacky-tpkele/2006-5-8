import { Guide } from "./index";
import { acRatingArticle } from "../product-discovery";

const acMcbGuide: Guide = {
  slug: "ac-mcb-selection-guide",
  title: "AC MCB Selection Guide | How to Read a Breaker Rating",
  description: "Decode a C16 marking, distinguish amperes from breaking capacity in kA and prepare a model-specific AC miniature circuit breaker enquiry.",
  product: "AC MCB",
  application: "Commercial",
  sections: [
    {
      id: "selection-overview",
      title: "How to read an MCB rating on a breaker label",
      content: `
        <p>On a miniature circuit breaker marked <strong>C16</strong>, C identifies the trip curve and 16 is the rated current in amperes. A B16 and a C16 have the same current rating but different tripping characteristics. The marking alone does not establish whether they are interchangeable.</p>
        <p>Look for a separate short-circuit breaking capacity in the datasheet. A value quoted in kA describes a fault-current rating under specified conditions. Record the voltage and standard beside that value when comparing supplier offers.</p>
        <div class="callout"><strong>Example enquiry</strong><p>Our panel schedule specifies C16. Please confirm the number of poles, rated voltage, breaking capacity at that voltage and applicable standard for the quoted part number. Include the dimensional drawing and trip curve.</p></div>
        <p>Ask the project engineer to verify the circuit requirements. <a class="text-link" href="/products/ac-mcb">View AC MCB models</a> or <a class="text-link" href="/resources/buyer-support#upload">attach an existing label photo or panel schedule</a>.</p>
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
      title: "Key Selection Parameters",
      content: `
        <p>Before comparing suppliers, buyers should list the parameters that truly determine whether the AC MCB fits the project. Good product selection normally combines electrical ratings, application logic, physical arrangement and commercial documentation needs. That approach is more reliable than selecting by a model number alone.</p>
        <p>The most efficient workflow for distributors, EPC engineers and procurement managers is to confirm the project conditions first, then compare a short list of technically suitable products, and finally review destination-market and quotation details.</p>
        <table class="guide-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Meaning</th>
              <th>Typical Options</th>
              <th>Why It Matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rated Voltage</td>
              <td>Operating voltage specified by the manufacturer</td>
              <td>Application-specific</td>
              <td>Confirm the rating for the supply system and pole arrangement</td>
            </tr>
            <tr>
              <td>Rated Current</td>
              <td>Continuous operating current</td>
              <td>Standard current steps</td>
              <td>Check the approved circuit schedule and applicable derating</td>
            </tr>
            <tr>
              <td>Breaking capacity</td>
              <td>Short-circuit interruption rating</td>
              <td>kA at the stated voltage and standard</td>
              <td>Compare with the project fault study</td>
            </tr>
            <tr>
              <td>Trip curve</td>
              <td>Time-current characteristic</td>
              <td>B, C or D where offered</td>
              <td>Confirm the curve specified for the load</td>
            </tr>
            <tr>
              <td>Poles / Configuration</td>
              <td>Mechanical and electrical arrangement</td>
              <td>1P / 2P / 3P / 4P</td>
              <td>Depends on system wiring</td>
            </tr>
            <tr>
              <td>Standards Basis</td>
              <td>Technical evaluation foundation</td>
              <td>IEC / project-specific</td>
              <td>Supports engineering review</td>
            </tr>
          </tbody>
        </table>
      `,
    },
    {
      id: "application-match",
      title: "Application Matching",
      content: `
        <p>The same AC MCB family can be used in different projects, but the best specification often changes with the application. Residential systems usually focus on compactness, ease of installation and stable everyday use. Commercial and industrial projects may require higher ratings, more coordination and deeper documentation for internal review or export submission.</p>
        <p>Next, shortlist products that fit the technical envelope, check supporting documents such as datasheets or test reports, and then align the final choice with the buyer type. For example, a distributor may care more about standardized models and market breadth, while a project buyer may prioritize exact ratings, lead time and documentation completeness.</p>
        <figure class="guide-figure">
          <img src="/images/guides/ac-mcb-selection-guide/quick-flow.png" alt="Quick selection workflow for AC MCB" />
          <figcaption>Figure 2. Quick selection workflow for AC MCB</figcaption>
        </figure>
      `,
    },
    {
      id: "standards-and-compliance",
      title: "Standards and Compliance Perspective",
      content: `
        <p>Technical standards and market-access expectations should be understood as related but separate topics. A technical standard helps define how a product is evaluated, tested or described. However, mentioning a standard does not automatically mean that every destination market imposes the same mandatory certification route for every product scope.</p>
        <p>Commercially, another error is waiting too long to review certification documents and market-specific requirements. When this review happens late, quotation and shipment timelines become harder to control. A stronger process combines technical selection and document preparation from the beginning.</p>
      `,
    },
    {
      id: "faq",
      title: "FAQ",
      content: `
        <div class="faq-section">
          <div class="faq-item">
            <h3>What is the first parameter to confirm?</h3>
            <p>Start from the maximum system voltage and the actual circuit architecture before checking current and accessory details.</p>
          </div>
          <div class="faq-item">
            <h3>Can I select only by current rating?</h3>
            <p>No. Current alone is not enough. Voltage, fault level, poles and application environment also matter.</p>
          </div>
          <div class="faq-item">
            <h3>Why does breaking capacity matter?</h3>
            <p>Because the device must safely interrupt the fault level that can appear at the installation point.</p>
          </div>
          <div class="faq-item">
            <h3>How does the guide connect to export work?</h3>
            <p>After product selection, use the Market Access Advisor to review likely standards, document expectations and market-specific questions.</p>
          </div>
        </div>
      `,
    },
    {
      id: "related-products",
      title: "Related Products and Next Steps",
      content: `
        <p>A complete electrical protection system typically includes more than a single AC MCB. Projects often combine these devices with related products such as circuit breakers, surge protection devices, and monitoring equipment to create a coordinated protection system.</p>
        <p>After completing the technical review, open the TPKELE Market Access Advisor to continue with the next step: checking likely market requirements, evidence expectations and buyer-facing compliance context for the target product and application.</p>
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
