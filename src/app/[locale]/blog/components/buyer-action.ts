import type { RichBlock } from "@/data/blog/rcbo-au-nz-guide";

// Replace the generic contact action in place. Keep the CMS body and any
// more specific link subsequently supplied by the editor intact.
export function buyerAction(slug: string, section: string, block: RichBlock, locale: string): RichBlock {
  const ru = locale === "ru";
  if (slug === "rcbo-australia-new-zealand-selection-guide" && section === "buy" && block.kind === "purchaseSteps") {
    return {
      ...block,
      items: block.items.map(item => (item.step === "STEP 4" || item.step === "ШАГ 4") && item.href === "/contact" ? {
        step: ru ? "ШАГ 4" : item.step,
        title: ru ? "Цены на образцы и партию" : "Sample and bulk pricing",
        sub: ru ? "Укажите количество по каждому номиналу" : "List quantities by RCBO rating",
        href: "/products/rcbo-australia-new-zealand#rcbo-bulk-quote",
      } : item),
    };
  }
  if (slug === "ac-miniature-circuit-breaker-mcb-technical-guide-to-ratings-curves-selection-202"
    && section === "tpkele-ac-mcb-range-and-technical-support"
    && block.kind === "productAction" && block.href === "/contact") {
    return {
      kind: block.kind,
      eyebrow: ru ? "Поставка в Индию" : "Delivery to India",
      title: ru ? "Запрос цен по номиналам AC MCB" : "Request AC MCB prices by rating",
      text: ru
        ? "Укажите число полюсов, номинальный ток, характеристику срабатывания и количество по каждой позиции. Добавьте город поставки и перечень нужных документов."
        : "List the pole count, current rating, trip curve and quantity for each item. Include the delivery city and the documents you need.",
      href: "/products/ac-mcb#india-mcb-ratings",
      label: ru ? "Заявка для Индии" : "Prepare an India quote request",
    };
  }
  return block;
}
