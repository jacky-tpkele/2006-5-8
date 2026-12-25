function orderDetails(slug: string, ru: boolean) {
  switch (slug) {
    case "wifi-smart-mcb-1p":
      return ru ? "Требуемые функции приложения и учёта: " : "Required app and metering features: ";
    case "wifi-smart-mcb-2p":
      return ru ? "Число реле (одно или два) и функции приложения: " : "Relay option (single or dual) and app features: ";
    case "wifi-earthleakage-mcb":
      return ru ? "Требования к контролю утечки и документам на модель: " : "Leakage monitoring and model documentation needed: ";
  }
  if (/^ac-mcb-[1-4]p$/.test(slug)) {
    return ru ? "Номинальный ток (А), характеристика и отключающая способность (кА): "
      : "Rated current (A), trip curve and breaking capacity (kA): ";
  }
  return ru ? "Артикул или исполнение и требования к изделию: " : "Order code or variant and product requirements: ";
}

export function oemRequest(slug: string, ru: boolean) {
  const brief = (ru ? [
    "Страна поставки и напряжение сети (если применимо): ",
    "Количество образцов и объём первой партии: ",
    "Бренд, язык этикетки и упаковка: ",
    "Прошу указать цену образца, цену за единицу в партии, минимальный заказ и сроки. Уточните стоимость макета и порядок его согласования.",
  ] : [
    "Destination and supply voltage (if applicable): ",
    "Sample quantity and first order quantity: ",
    "Brand, label language and packaging: ",
    "Please quote the sample price, bulk unit price, minimum order and lead times. Include artwork charges and how to approve the label proof.",
  ]).join("\n");

  return {
    intent: "quote",
    modelOem: true,
    title: ru ? "Запрос условий OEM" : "Request an OEM proposal",
    initialSubject: ru ? "Запрос цен OEM на образцы и партию" : "OEM sample and bulk pricing",
    initialMessage: orderDetails(slug, ru) + "\n" + brief,
  };
}
