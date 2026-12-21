import { getCategoryContent, getProduct } from "@/lib/i18n";
import { organizationSchema } from "@/lib/search-metadata";
import { modelSearchCopy } from "@/data/product-discovery";

it("ties the existing organization to its ENF supplier record only, excluding pending or ambiguous listings", () => {
  expect(organizationSchema.sameAs).toContain("https://www.enfsolar.com/tpkele-electric?directory=component&list=combiner_box");
  expect(organizationSchema.sameAs.join(" ")).not.toMatch(/solarpage|thepvindex/i);
});

it.each(["en", "ru"])("targets the %s PVM3 model separately from the family catalogue", locale => {
  const copy = modelSearchCopy(getProduct("dc-mccb", locale)!, locale);
  expect(copy.title).toMatch(/PVM3.*250H.*800H/);
  expect(copy.title).not.toBe(getCategoryContent("MCCB", locale).seoTitle);
  expect(copy.description).toContain("PVM3");
});

it.each(["en", "ru"])("uses a purchasing checklist for %s ATS models", locale => {
  const faq = getCategoryContent("ATS", locale).faq;
  expect(faq.some(item => item.a.includes(locale === "ru" ? "перечень нагрузок" : "load schedule"))).toBe(true);
  expect(JSON.stringify(faq)).not.toMatch(/parallel multiple ATS|make-before-break/i);
});
