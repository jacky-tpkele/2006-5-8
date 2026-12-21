export const checklistPath = "/tools/wifi-breaker-oem-checklist";

export const variants = [
  { slug: "wifi-smart-mcb-1p", en: "1P · 18 mm", ru: "1P · 18 мм" },
  { slug: "wifi-smart-mcb-2p", en: "2P · 36 mm", ru: "2P · 36 мм" },
  { slug: "wifi-earthleakage-mcb", en: "Leakage monitoring · 36 mm", ru: "Контроль утечки · 36 мм" },
] as const;
export type Model = typeof variants[number]["slug"];
export type Status = "pending" | "match" | "clarify" | "skip";
export type Review = Partial<Record<string, Status>>;

export function checklist(model: Model, ru: boolean) {
  const row = (id: string, en: string, detail: string, titleRu: string, detailRu: string) =>
    ({ id, name: ru ? titleRu : en, detail: ru ? detailRu : detail });
  const variant = {
    "wifi-smart-mcb-1p": row("variant", "18 mm housing", "Check the width, depth and terminal positions against the approved drawing revision.",
      "Корпус 18 мм", "Сверьте ширину, глубину и положение клемм с согласованной версией чертежа."),
    "wifi-smart-mcb-2p": row("variant", "2P relay option", "Compare the single or dual relay version and terminal drawing with the order code on the sample.",
      "Исполнение 2P", "Сопоставьте схему клемм и число реле (одно или два) с кодом согласованного образца."),
    "wifi-earthleakage-mcb": row("variant", "Leakage display", "Compare leakage and temperature screens. Request separate evidence for any protective functions specified in the order.",
      "Индикация утечки", "Сравните экраны тока утечки и температуры. По каждой заказанной защитной функции запросите отдельное подтверждение."),
  };
  return [
    row("code", "Order code", "Match the model, label photo and hardware revision to the signed sample record.",
      "Код заказа", "Сверьте модель, фото этикетки и версию оборудования с утверждённым образцом."),
    variant[model],
    row("app", "App and region", "Record the app name, firmware version, destination region and whether a gateway is needed.",
      "Приложение и регион", "Запишите название приложения, версию прошивки, регион поставки и необходимость шлюза."),
    row("meter", "kWh history", "Compare dated screenshots of energy totals, history intervals and reset settings.",
      "История в кВт·ч", "Сравните снимки экрана с датой, накопленной энергией, интервалами истории и настройками сброса."),
    row("offline", "Offline operation", "Compare supplier demonstrations of schedules and status after the connection returns.",
      "Работа без сети", "Сравните демонстрации работы расписаний и отображения состояния после восстановления связи."),
    row("docs", "Model documents", "Match datasheet and report references to the ordered version and destination requirements.",
      "Документы модели", "Сверьте паспорт и номера протоколов с заказанным исполнением и требованиями страны поставки."),
    row("art", "Private label", "Check logo placement, manual language, QR destination and packaging artwork revision.",
      "Маркировка OEM", "Проверьте логотип, язык инструкции, ссылку в QR-коде и версию макета упаковки."),
    row("pack", "Carton and batch", "Compare units per carton, barcode, batch reference and packing list with the purchase order.",
      "Упаковка и партия", "Сверьте количество в коробке, штрихкод, номер партии и упаковочный лист с заказом."),
  ];
}

export const statusNames = (ru: boolean): Record<Status, string> => ru
  ? { pending: "Не проверено", match: "Совпадает", clarify: "Уточнить", skip: "Не требуется" }
  : { pending: "Not checked", match: "Matches", clarify: "Ask supplier", skip: "Not required" };

export function quoteMessage(model: Model, review: Review, ru: boolean) {
  const sections = checklist(model, ru).filter(item => review[item.id] === "clarify");
  const lines = ru ? [
    "Страна поставки и напряжение сети: ",
    "Количество образцов и объём первой партии: ",
    "Бренд, язык этикетки и упаковка: ",
    "Укажите код заказа, цену образца, цену за единицу в партии, минимальный заказ на модель, стоимость макета и сроки.",
  ] : [
    "Destination and supply voltage: ",
    "Sample quantity and first order quantity: ",
    "Brand, label language and packaging: ",
    "Please quote the order code, sample price, bulk unit price, minimum quantity per model, artwork cost and lead times.",
  ];
  if (sections.length) {
    lines.push(ru ? "Уточните следующие пункты:" : "Please clarify these items:");
    for (const item of sections) lines.push("• " + item.name + " — " + item.detail);
  }
  return lines.join("\n");
}

export function exportReview(model: Model, review: Review, ru: boolean) {
  const names = statusNames(ru);
  const headings = ru
    ? ["Модель", "Пункт", "Что сравнить", "Статус", "Образец", "Первая партия", "Подтверждение"]
    : ["Model", "Item", "What to compare", "Status", "Approved sample", "First shipment", "Evidence reference"];
  // Only catalogue values and fixed checklist options are exported.
  const rows = checklist(model, ru).map(item => [
    model, item.name, item.detail, names[review[item.id] ?? "pending"], "", "", "",
  ]);
  const table = [headings, ...rows, ["TPKELE", "https://www.tpkele.com" + (ru ? "/ru" : "") + checklistPath, "", "", "", "", ""]];
  return "\uFEFF" + table.map(row => row.map(value => '"' + value.replaceAll('"', '""') + '"').join(",")).join("\r\n");
}
