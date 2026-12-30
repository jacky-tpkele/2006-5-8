export const path = "/tools/electrical-rfq";

export function productLines(ru: boolean) {
  return [
    {
      id: "mcb", product: "MCB", href: "/mcb-manufacturer",
      label: ru ? "Автоматы (MCB)" : "Miniature breakers (MCB)",
      name: ru ? "Модульные автоматы (MCB)" : "Miniature circuit breakers (MCB)",
      hint: ru ? "Укажите AC или DC, число полюсов, ток, характеристику и отключающую способность из спецификации. Разделите разные номиналы по строкам."
        : "List AC or DC, poles, current, curve and breaking capacity from your specification. Use a separate line for each rating.",
      terms: ru ? "Укажите артикул и минимальную партию по каждому номиналу. Отдельно рассчитайте образец и нанесение маркировки."
        : "List the order code and minimum quantity for each rating. Price the sample and custom marking separately.",
    },
    {
      id: "ac-panel", product: "AC Distribution Box", href: "/products/ac-distribution-box",
      label: ru ? "Щит AC для инвертора" : "Inverter AC board",
      name: ru ? "Щит для инвертора (выход AC)" : "Inverter AC distribution board",
      hint: ru ? "Укажите модель и число инверторов, выходное напряжение, фазы и линии по однолинейной схеме. Нужен щит в сборе или только комплект аппаратов?"
        : "Give the inverter model and count, output voltage, phases and feeders from the single-line diagram. Specify a wired board or loose components.",
      terms: ru ? "Разделите стоимость корпуса, аппаратов, сборки и внутренней разводки. Укажите, какие чертежи и протоколы проверки входят в цену."
        : "Itemise the enclosure, devices, assembly and internal wiring. Identify the drawings and inspection records included.",
    },
    {
      id: "dc-spd", product: "SPD", href: "/products/category/spd/dc-spd",
      label: ru ? "УЗИП DC для СЭС" : "DC SPD for solar PV",
      name: ru ? "УЗИП DC для солнечных панелей" : "DC surge protection for solar PV",
      hint: ru ? "Укажите, нужен ли УЗИП с основанием или сменный модуль. Перепишите маркировку основания и модуля, тип и Ucpv с этикетки или из проекта."
        : "Specify a complete device with base or a spare cartridge. Include the base and cartridge codes, type and Ucpv from the label or design.",
      terms: ru ? "Уточните состав каждой позиции и артикул. Для сменного модуля подтвердите совместимость с указанным основанием."
        : "Confirm what each order code includes. For a replacement cartridge, verify compatibility with the specified base.",
    },
    {
      id: "ats", product: "ATS", href: "/products/category/ats",
      name: ru ? "Переключатель АВР" : "Automatic transfer switch",
      hint: ru ? "Укажите напряжение обоих вводов, число полюсов и ток по проекту. Для готового щита АВР выберите отдельную позицию."
        : "Specify both source voltages, the pole count and the current from your design. Use the panel option for a complete assembly.",
      terms: ru ? "Укажите код переключателя, параметры цепи управления и размеры для монтажа. Подтвердите, что входит в комплект."
        : "Give the switch code, control circuit ratings and mounting dimensions. Confirm the scope of supply.",
    },
    {
      id: "ats-panel", product: "ATS Panel", href: "/products/ats-panel",
      name: ru ? "Щит АВР в сборе" : "Assembled transfer panel",
      hint: ru ? "Укажите вводы, нагрузку, габариты шкафа и условия установки по проекту. Если есть схема, укажите её номер и редакцию."
        : "List sources, load, cabinet dimensions and installation conditions from the design. Include the drawing reference and revision if available.",
      terms: ru ? "Укажите состав щита, стоимость сборки и проверки, перечень схем и сроки согласования чертежей."
        : "List the panel components, assembly and test costs, drawings supplied and drawing approval timeline.",
    },
    {
      id: "relay", product: "Voltage Protector", href: "/products/category/voltage-protector",
      name: ru ? "Реле напряжения" : "Voltage protection relay",
      hint: ru ? "Укажите модель или исполнение, способ монтажа, напряжение сети, требуемые функции и количество по каждому варианту."
        : "Give the model or variant, mounting method, supply voltage, functions and quantity for each version.",
      terms: ru ? "Укажите точный артикул, функции защиты и индикации. Приложите паспорт и рассчитайте стоимость образца отдельно."
        : "Confirm the exact order code, protection and display functions. Include the data sheet and a separate sample price.",
    },
  ] as const;
}

export type Item = ReturnType<typeof productLines>[number]["id"];
export const destinations = [
  { id: "ru", ru: "Россия", en: "Russia", city: ["Москва", "Moscow"] },
  { id: "kz", ru: "Казахстан", en: "Kazakhstan", city: ["Алматы", "Almaty"] },
  { id: "uz", ru: "Узбекистан", en: "Uzbekistan", city: ["Ташкент", "Tashkent"] },
  { id: "other", ru: "Другая страна", en: "Other market", city: ["Страна и город", "Country and city"] },
] as const;
export type Destination = typeof destinations[number]["id"];

export function examples(ru: boolean) {
  return [
    {
      country: "ru", item: "mcb",
      title: ru ? "Россия · автоматы оптом" : "Russia · mixed breaker order",
      note: ru ? "Для склада в Москве удобно запросить цену по номиналам и отдельно узнать, можно ли собрать смешанную партию."
        : "For a Moscow stock order, ask for prices per rating and check whether the supplier can combine different ratings in one batch.",
      spec: ru ? "Автоматы AC 1P, 16 А — 60 шт. и 25 А — 40 шт. Рассчитайте смешанную партию и укажите кратность упаковки по артикулам. Остальные параметры согласуем по паспорту."
        : "AC 1P breakers, 60 units at 16 A and 40 units at 25 A. Quote the mixed batch and packing multiple for each code. Other specifications subject to data sheet review.",
    },
    {
      country: "kz", item: "ac-panel",
      title: ru ? "Казахстан · щиты для инверторов" : "Kazakhstan · inverter boards",
      note: ru ? "Для проекта в Алматы попросите поставщика разделить стоимость сборки и перевозки. Так проще сравнить предложения на щиты с одинаковой комплектацией."
        : "For an Almaty project, separate assembly and freight so that quotations for boards with the same scope can be compared.",
      spec: ru ? "Нужны четыре щита переменного тока в сборе для выхода инверторов. Однолинейную схему направим отдельно. Укажите габариты и массу упакованного щита, а также стоимость перевозки до Алматы отдельной строкой."
        : "Four wired AC boards for inverter outputs. Single-line diagram to follow separately. Give packed dimensions and weight per board, with freight to Almaty as a separate line.",
    },
    {
      country: "uz", item: "dc-spd",
      title: ru ? "Узбекистан · УЗИП для СЭС" : "Uzbekistan · solar surge protection",
      note: ru ? "Если в Ташкенте обслуживают уже установленные УЗИП, приложите маркировку. Сравнивайте цену сменных модулей отдельно от цены устройств с основанием."
        : "When servicing installed devices in Tashkent, include the label details. Compare the price of replacement cartridges separately from complete units.",
      spec: ru ? "Нужны 12 сменных модулей УЗИП DC. Фото маркировки модуля и основания направим для сверки. Для сравнения укажите цену одного полного устройства с основанием отдельно."
        : "We need 12 spare DC SPD cartridges. We will provide photos of the base and cartridge labels for verification. Quote one complete unit with base separately for comparison.",
    },
  ] as const;
}

export type Request = { item: Item; country: Destination; place: string; quantity: string; spec: string };

export function preset(params: URLSearchParams): Request {
  const item = productLines(false).find(p => p.id === params.get("item"))?.id ?? "mcb";
  const country = destinations.find(d => d.id === params.get("market"))?.id ?? "other";
  return { item, country, place: "", quantity: "", spec: "" };
}

export function buildRequest(value: Request, ru: boolean) {
  const line = productLines(ru).find(p => p.id === value.item)!;
  const destination = destinations.find(d => d.id === value.country)!;
  const place = [value.country === "other" ? "" : destination[ru ? "ru" : "en"], value.place.trim()].filter(Boolean).join(", ");
  const tbc = ru ? "уточнить" : "to confirm";
  return [
    ru ? "Просим подготовить коммерческое предложение." : "Please provide a quotation.",
    "",
    line.name,
    (ru ? "Количество, шт. — " : "Quantity, units — ") + (value.quantity || tbc),
    (ru ? "Место поставки — " : "Destination — ") + (place || tbc),
    value.spec.trim() || (ru ? "Спецификация — уточнить" : "Specifications to confirm"),
    "",
    line.terms,
    ru ? "Укажите цену за единицу, валюту, срок действия предложения и срок изготовления. Подтвердите возможность поставки, базис и точный пункт передачи товара. Выделите доставку отдельно."
      : "Quote the unit price, currency, offer validity and production lead time. Confirm availability for this destination, delivery terms and exact handover point. Show freight separately.",
    ru ? "Перечислите доступные документы на выбранные модели, язык паспортов и маркировки." : "List documents available for the quoted models, including the language of the data sheets and labels.",
  ].join("\n");
}

// Provide separate rows for the supplier's answers. Keep model codes, addresses
// and buyer-entered lines as text even if they begin with a spreadsheet formula.
function csvCell(value: string) {
  const clean = value.replace(/[\x00-\x1f\x7f]/g, " ").trim();
  const text = /^[=+\-@＝＋－＠]/u.test(clean) ? "'" + clean : clean;
  return '"' + text.replace(/"/g, '""') + '"';
}

export function quoteSheet(value: Request, ru: boolean) {
  const line = productLines(ru).find(p => p.id === value.item)!;
  const dest = destinations.find(d => d.id === value.country)!;
  const notSet = ru ? "Уточнить" : "To confirm";
  const items = value.spec.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const rows = [
    ru ? ["Параметр", "Запрос покупателя", "Ответ поставщика"] : ["Field", "Buyer request", "Supplier response"],
    [ru ? "Оборудование" : "Equipment", line.name],
    [ru ? "Место поставки" : "Destination", [value.country === "other" ? "" : dest[ru ? "ru" : "en"], value.place.trim()].filter(Boolean).join(", ") || notSet],
    [ru ? "Всего, шт." : "Total units", value.quantity || notSet],
    ...(items.length ? items : [notSet]).map((s, i) => [(ru ? "Позиция " : "Line ") + (i + 1), s]),
    [ru ? "Комплектация" : "Scope", line.terms],
    ...(ru ? ["Артикул и минимальная партия", "Цена за единицу и валюта", "Срок изготовления", "Базис и пункт передачи", "Стоимость доставки", "Документы и язык маркировки", "Срок действия предложения"]
      : ["Order code and minimum quantity", "Unit price and currency", "Production lead time", "Delivery terms and handover point", "Freight", "Documents and label language", "Offer validity"]).map(label => [label, ""]),
  ];
  return "\uFEFF" + rows.map(([key, input, reply = ""]) =>
    [key, input, reply].map(csvCell).join(ru ? ";" : ",")).join("\r\n") + "\r\n";
}
