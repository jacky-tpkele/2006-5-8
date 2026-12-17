export const featuresFor = (ru: boolean) => [
  {
    title: ru ? "Отключающая способность" : "DC breaking capacity",
    text: ru ? "Уточните отключающую способность при рабочем напряжении постоянного тока для выбранной схемы подключения." : "Check the breaking capacity at the specified DC voltage for the proposed pole arrangement.",
    image: "/assets/landing/circuit-breakers/feat-protection.png",
  },
  {
    title: ru ? "Полярность и клеммы" : "Polarity and terminals",
    text: ru ? "Запросите схему подключения с обозначением полярности и маркировкой клемм." : "Request the wiring diagram for your exact model to confirm polarity and terminal markings.",
    image: "/assets/landing/circuit-breakers/feat-options.png",
  },
  {
    title: ru ? "Монтаж на DIN-рейку" : "DIN rail mounting",
    text: ru ? "Сверьте ширину аппарата и расположение клемм с чертежом щита." : "Compare the device width and terminal positions with the space available in your panel.",
    image: "/assets/landing/circuit-breakers/feat-installation.png",
  },
  {
    title: ru ? "Место установки" : "Circuit location",
    text: ru ? "Отметьте на однолинейной схеме вход стринга, выход щита или линию аккумуляторной батареи." : "Mark the PV string input, combiner output or battery feeder on the single-line diagram.",
    image: "/assets/landing/circuit-breakers/feat-applications.png",
  },
];

export const specsFor = (ru: boolean) => [
  { label: ru ? "Изделие" : "Product name", value: ru ? "Модульный автоматический выключатель постоянного тока" : "DC miniature circuit breaker" },
  { label: ru ? "Полюса" : "Poles", value: "1P, 2P, 3P, 4P" },
  { label: ru ? "Номинальный ток" : "Rated current", value: "6A, 10A, 16A, 20A, 25A, 32A, 40A, 50A, 63A, 80A, 100A, 125A" },
  { label: ru ? "Напряжение" : "Rated voltage", value: "DC 250V / 500V / 750V / 1000V / 1500V" },
  { label: ru ? "Характеристика отключения" : "Trip curve", value: "B, C, D, K" },
  { label: ru ? "Отключающая способность" : "Breaking capacity", value: "6kA / 10kA DC" },
  { label: ru ? "Полярность" : "Polarity", value: ru ? "См. схему подключения конкретной модели." : "Refer to the model-specific wiring diagram." },
  { label: ru ? "Монтаж" : "Mounting", value: ru ? "DIN-рейка 35 мм" : "35mm DIN rail" },
  { label: ru ? "Применение" : "Application", value: ru ? "Солнечные установки, накопители энергии, зарядные станции, сети постоянного тока" : "Solar PV, battery storage, EV charging, DC power systems" },
  { label: ru ? "Стандарты для проверки" : "Standards to verify", value: "IEC 60947-2 / EN 60947-2" },
  { label: ru ? "Оформление" : "Customization", value: ru ? "Уточните варианты логотипа, маркировки и упаковки." : "Ask about logo, label and packaging options." },
];

export const options = [
  {
    name: "1P DC MCB",
    slug: "dc-mcb-1p",
    ru: "Запросите номинальное напряжение и схему подключения однополюсной модели.",
    description: "Single-pole DC breaker for PV strings. Request the exact model’s DC voltage rating and wiring diagram.",
    image: "/assets/products/gallery/dc-mcb-1p-1.webp",
  },
  {
    name: "2P DC MCB",
    slug: "dc-mcb-2p",
    ru: "Двухполюсное исполнение для щитов постоянного тока и солнечных систем.",
    description: "Two-pole DC breaker for PV distribution and combiner boxes. Confirm the rated voltage for the selected model.",
    image: "/assets/products/gallery/dc-mcb-2p-1.webp",
  },
  {
    name: "3P DC MCB",
    slug: "dc-mcb-3p",
    ru: "Трёхполюсное исполнение для систем накопления энергии и сетей постоянного тока.",
    description: "Three-pole option for DC bus applications. Request the wiring drawing for the quoted model.",
    image: "/assets/products/gallery/dc-mcb-3p-1.webp",
  },
  {
    name: "4P DC MCB",
    slug: "dc-mcb-4p",
    ru: "Запросите схему подключения и характеристики четырёхполюсной модели.",
    description: "Four-pole option for PV and DC bus projects. Check the rated DC voltage and pole arrangement.",
    image: "/assets/products/gallery/dc-mcb-4p-1.webp",
  },
];

export const applicationsFor = (ru: boolean) => [
  {
    title: ru ? "Солнечные установки" : "Solar PV systems",
    description: ru
      ? "Укажите число модулей в стринге и количество параллельных стрингов. Отметьте автомат на входе или выходе щита."
      : "Include the modules per string and number of parallel strings. Mark the breaker at the string input or the combined output.",
    link: { href: "/products/combiner-box", label: ru ? "Щиты для солнечных панелей" : "View PV combiner boxes" },
  },
  {
    title: ru ? "Аккумуляторные системы" : "Battery energy storage",
    description: ru
      ? "Укажите модель батареи и инвертора, максимальное напряжение, токи заряда и разряда. Уточните, нужен отдельный автомат или щит в сборе."
      : "Include the battery and inverter models, maximum DC voltage and charge and discharge currents. Specify a loose breaker or an assembled box.",
    link: { href: "/products/dc-distribution-box", label: ru ? "Щиты постоянного тока" : "View DC distribution boxes" },
  },
  {
    title: ru ? "Зарядные станции" : "EV charging stations",
    description: ru
      ? "Пришлите модель зарядной станции, требования изготовителя к защите и схему с отмеченным местом установки автомата."
      : "Share the charger model, equipment manufacturer's protection requirements and a drawing showing the proposed breaker position.",
    link: { href: "/resources/buyer-support#upload", label: ru ? "Прикрепить схему" : "Attach a charger diagram" },
  },
];

export const faqFor = (ru: boolean) => [
  {
    question: ru ? "Как выбрать между DC MCB и DC MCCB?" : "Should I request a DC MCB or a DC MCCB?",
    answer: ru
      ? "Укажите место установки и тип корпуса по проекту. Для модульного автомата DC MCB проверьте ширину на DIN-рейке. Для автомата в литом корпусе DC MCCB уточните типоразмер, номинальный ток и габариты. Для обоих вариантов запросите схему и параметры при нужном напряжении."
      : "Start with the device type and position on your drawing. For a miniature breaker, check the DIN rail space. For a molded case breaker, confirm the frame, rated current and dimensions. For either type, request the wiring diagram and ratings at your DC voltage.",
  },
  {
    question: ru ? "Какие данные нужны для солнечной установки?" : "What details do you need for a solar PV string?",
    answer: ru
      ? "Приложите паспорт модуля и схему стрингов. Укажите расчётное максимальное напряжение стринга и ожидаемый ток короткого замыкания в точке установки по данным проектировщика."
      : "Send the module datasheet and string layout. Include the maximum string voltage and prospective short-circuit current at the breaker position from your project's design calculations.",
  },
  {
    question: ru ? "Как проверить документы по IEC 60947-2?" : "How can I check IEC 60947-2 documentation?",
    answer: ru
      ? "Укажите требуемую редакцию стандарта и страну назначения. Уточните наличие протокола испытаний и сверьте обозначение модели и параметры постоянного тока с предложением."
      : "Specify the required edition and destination market. Ask which test reports are available and match the model code and DC ratings in the report to the quoted item.",
  },
  {
    question: ru ? "Достаточно ли маркировки AC для цепи постоянного тока?" : "Is an AC rating enough for a DC circuit?",
    answer: ru
      ? "Нет. Запросите характеристики для постоянного тока и схему подключения конкретной модели. Передайте их проектировщику для проверки."
      : "No. Request explicit DC ratings and wiring instructions for the exact breaker. Have the project engineer confirm suitability for the circuit.",
  },
  {
    question: ru ? "Как проверить характеристику отключения?" : "How do I verify the trip curve for a DC MCB?",
    answer: ru
      ? "Запросите время-токовую характеристику выбранной модели и данные о влиянии температуры. Проектировщик сможет сверить их с условиями работы цепи."
      : "Request the time-current curve and temperature correction data for the proposed model. The project engineer can then check the curve against the circuit's operating conditions.",
  },
  {
    question: ru ? "Как уточнить срок поставки партии?" : "How do I confirm lead time for a bulk order?",
    answer: ru
      ? "Укажите количество по каждой модели, страну назначения, желаемую дату поставки и требования к маркировке или упаковке. Попросите указать сроки производства и перевозки отдельно."
      : "List quantities by model, destination, requested delivery date and any label or packaging requirements. Ask for production and transit times separately.",
  },
];
