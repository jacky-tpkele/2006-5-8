import { expect, it } from "@jest/globals";
import { buyerAction } from "@/app/[locale]/blog/components/buyer-action";
import { rcboAuNzGuide, type RichBlock } from "@/data/blog/rcbo-au-nz-guide";

const acArticle = "ac-miniature-circuit-breaker-mcb-technical-guide-to-ratings-curves-selection-202";
const acSection = "tpkele-ac-mcb-range-and-technical-support";
const action: RichBlock = {
  kind: "productAction", title: "Specify the Right MCB for Your Project",
  text: "Send your requirements", eyebrow: "Engineering Support", href: "/contact", label: "Contact Engineering Team",
};

it.each(["en", "ru"])("keeps the RCBO document path and replaces just the final quote step in %s", locale => {
  const section = rcboAuNzGuide.sections.find(s => s.id === "buy")!;
  const steps = section.blocks.find(block => block.kind === "purchaseSteps")!;
  const next = buyerAction(rcboAuNzGuide.slug, section.id, steps, locale);
  if (next.kind !== "purchaseSteps" || steps.kind !== "purchaseSteps") throw new Error("Missing purchase steps");
  expect(next.items.slice(0, 3)).toEqual(steps.items.slice(0, 3));
  expect(next.items.at(-1)).toMatchObject({
    href: "/products/rcbo-australia-new-zealand#rcbo-bulk-quote",
    title: locale === "ru" ? "Цены на образцы и партию" : "Sample and bulk pricing",
  });
  expect(steps.items.at(-1)?.href).toBe("/contact");
  expect(JSON.stringify(rcboAuNzGuide.sections)).toContain("#type-a-documents");
});

it.each(["en", "ru"])("reuses the AC MCB article's existing support action in %s", locale => {
  expect(buyerAction(acArticle, acSection, action, locale)).toMatchObject({
    href: "/products/ac-mcb#india-mcb-ratings",
    label: locale === "ru" ? "Заявка для Индии" : "Prepare an India quote request",
  });
  expect(action.href).toBe("/contact");
  expect(buyerAction("another-article", acSection, action, locale)).toBe(action);
  expect(buyerAction(acArticle, "another-section", action, locale)).toBe(action);
  const edited = { ...action, href: "/products/ac-mcb" };
  expect(buyerAction(acArticle, acSection, edited, locale)).toBe(edited);
});
