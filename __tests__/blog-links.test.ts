import { describe, expect, it } from "@jest/globals";
import { blogInquiryProduct, resolveBlogJourney, resolveBlogLinks } from "@/lib/blog-links";
import { rcboAuNzGuide } from "@/data/blog/rcbo-au-nz-guide";
import { findProduct } from "@/data/site";

describe("Blog references", () => {
  it("routes outdated internal suggestions to existing resources without changing the input", () => {
    const urls = [
      "/products/dc-mcb-1p-2p-3p-4p",
      "/products/category/mcb/dc-mcb",
      "/blog/pv-combiner-box-components",
      "/blog/pv-combiner-box-selection",
      "/blog/dc-spd-installation",
      "/blog/solar-pv-protection-guide",
      "/blog/surge-protection-basics",
    ];
    const links = urls.map((url) => ({ url, title: "Original" }));
    expect(resolveBlogLinks(links, "example").map((link) => link.url)).toEqual([
      "/products/dc-mcb",
      "/blog/how-to-specify-a-pv-dc-combiner-box-strings-voltage-and-protection",
      "/guides/pv-combiner-box-guide",
      "/guides/dc-spd-selection-guide",
      "/guides/solar-pv-protection-system-guide",
      "/blog/understanding-spd-surge",
    ]);
    expect(links.map((link) => link.url)).toEqual(urls);
  });

  it("avoids a self-link and preserves unrelated links, including query strings", () => {
    const other = { title: "Keep this", url: "/blog/surge-protection-basics-2?q=1", reason: "Keep" };
    expect(resolveBlogLinks([
      { title: "Self", url: "/blog/surge-protection-basics" }, other,
    ], "understanding-spd-surge")).toEqual([other]);
  });

  it("points the AC MCB journey only at sections that exist, including changed section IDs", () => {
    const steps = [
      "what-is-an-ac-mcb-and-how-does-it-operate",
      "key-ratings-and-what-they-mean",
      "trip-curve-types-b-c-d-characteristics",
      "iec-60898-1-vs-en-60947-2-standard-compliance",
      "coordination-with-upstream-and-downstream-devices",
    ].map((anchor, i) => ({ anchor, label: `Step ${i + 1}` }));
    const sections = [
      { id: "what-is-ac-mcb-and-operation", heading: "What Is an AC MCB and How Does It Operate?" },
      { id: steps[1].anchor, heading: "Key Ratings and What They Mean" },
      { id: "iec-60898-1-vs-en-60947-2", heading: "IEC 60898-1 vs EN 60947-2: Standard Compliance" },
      { id: steps[4].anchor, heading: "Coordination with Upstream and Downstream Devices" },
    ];
    expect(resolveBlogJourney(steps, sections)).toEqual(
      sections.map(({ id }, i) => ({ anchor: `#${id}`, label: `Step ${i + 1}` })),
    );
    expect(resolveBlogJourney(rcboAuNzGuide.journey, rcboAuNzGuide.sections)).toEqual(rcboAuNzGuide.journey);
  });

  it("only preselects a known product or a single clearly identified family", () => {
    const rcbo = findProduct("1pn-rcbo")!;
    const ac = findProduct("ac-spd-4p")!;
    const dc = findProduct("dc-spd-2p")!;
    expect(blogInquiryProduct([rcbo])).toBe(rcbo.name);
    expect(blogInquiryProduct([ac, dc])).toBe("SPD");
    expect(blogInquiryProduct([rcbo, ac])).toBeUndefined();
    expect(blogInquiryProduct([])).toBeUndefined();
  });
});
