export function dcMcbQuote(ru: boolean, product = "DC MCB") {
  const model = product !== "DC MCB";
  const lines = ru ? [
    "Страна поставки и номер чертежа: ",
    "Цепь (стринг, выход щита, аккумулятор или другая): ",
    "Максимальное напряжение DC и ток по проекту: ",
    model ? "Количество для выбранной модели: " : "По каждой позиции — модель или число полюсов и количество: ",
    "Укажите для каждой позиции код заказа и цену. Пришлите паспорт и схему подключения предлагаемого исполнения.",
  ] : [
    "Destination country and drawing reference: ",
    "Circuit (PV string, combiner output, battery or other): ",
    "Maximum DC voltage and design current: ",
    model ? "Quantity for the selected model: " : "One line per item — model or pole count and quantity: ",
    "Please quote the order code and unit price for each item. Include the datasheet and wiring diagram for the exact version offered.",
  ];
  return {
    product,
    intent: "quote",
    title: ru ? "Запрос цены по проекту" : "Request a project quote",
    initialSubject: ru ? "Запрос цены по проекту" : "Project quotation",
    initialMessage: lines.join("\n"),
  };
}
