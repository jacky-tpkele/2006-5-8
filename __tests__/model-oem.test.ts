import { expect, it, jest } from "@jest/globals";
import React, { Children, isValidElement, type ReactNode } from "react";
import ProductDetailPage, { generateStaticParams } from "@/app/[locale]/products/[slug]/page";
import { InquiryModal } from "@/components/InquiryModal";
import { getProduct } from "@/lib/i18n";

Object.assign(globalThis, { React });
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));

type Request = React.ComponentProps<typeof InquiryModal>;
function requests(node: ReactNode): Request[] {
  const found: Request[] = [];
  Children.forEach(node, child => {
    if (!isValidElement<Request & { children?: ReactNode }>(child)) return;
    if (child.type === InquiryModal) found.push(child.props);
    else if (child.props.children) found.push(...requests(child.props.children));
  });
  return found;
}

it.each(["en", "ru"])("keeps the OEM button tied to a model quote on every %s detail page", async locale => {
  const ru = locale === "ru";
  const params = generateStaticParams();
  expect(params.length).toBeGreaterThan(0);
  for (const { slug } of params) {
    const page = await ProductDetailPage({ params: Promise.resolve({ slug, locale }) });
    const actions = requests(page);
    const oem = actions.filter(item => item.triggerLabel === (ru ? "Запросить условия OEM" : "Get OEM Proposal"));
    expect(oem).toHaveLength(1);
    expect(oem[0]).toMatchObject({
      product: getProduct(slug, locale)!.name,
      intent: "quote",
      title: expect.stringContaining("OEM"),
      initialSubject: expect.stringContaining("OEM"),
    });
    const draft = oem[0].initialMessage!;
    for (const term of ru ? ["Страна поставки", "образцов", "первой партии", "упаковка", "сроки"]
      : ["Destination", "Sample quantity", "first order quantity", "packaging", "lead times"]) {
      expect(draft).toContain(term);
    }
    expect(actions.find(a => a.triggerLabel === "getDatasheet")?.intent).toBe("datasheet");
    expect(actions.find(a => a.triggerLabel === "askTechnical")?.intent).toBe("technical");
    if (slug === "wifi-smart-mcb-2p") expect(draft).toContain(ru ? "реле" : "single or dual");
    if (slug === "wifi-earthleakage-mcb") expect(draft).toContain(ru ? "утечки" : "Leakage monitoring");
    if (slug.startsWith("ac-mcb-")) expect(draft).toContain(ru ? "кА" : "kA");
  }
});
