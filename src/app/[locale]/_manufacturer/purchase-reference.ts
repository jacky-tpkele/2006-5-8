import { guideVisuals, type Photo } from "@/data/guides/images";

type QuestionCopy = { q: string; a: string; label: string };
type BuyerTopic = { href: string; en: QuestionCopy; ru: QuestionCopy };

function buyerQuestions(...topics: [BuyerTopic, BuyerTopic]) {
  const localize = (locale: "en" | "ru") =>
    topics.map(topic => ({ ...topic[locale], href: topic.href }));
  return { en: localize("en"), ru: localize("ru") };
}

type Reference = {
  photo: Photo;
  label: string;
  href: string;
  titleRu: string;
  question: [string, string];
  buyerQuestions: ReturnType<typeof buyerQuestions>;
  guide: [string, string, string];
  secondGuide?: [string, string, string];
};

export const atsStPhoto: Photo = {
  src: "/assets/products/gallery/ats-st-2p-1.webp",
  crop: [49, 10, 45, 88],
  alt: "ATS-ST-2P automatic transfer switch, catalogue view",
};

function catalogue(slug: string) {
  const { cover: photo, label, href } = guideVisuals[slug];
  return { photo, label, href };
}

export const purchaseReferences: Record<string, Reference> = {
  "mcb-manufacturer": {
    ...catalogue("ac-mcb-selection-guide"),
    titleRu: "Автоматические выключатели оптом от производителя",
    question: [
      "Send TPKELE your AC and DC breaker list. Request a unit price and minimum quantity per model, with separate prices for samples and private label packaging.",
      "Запросите оптовую цену и минимальную партию по каждой модели AC и DC MCB. Сравните стоимость образцов, серийного заказа и выпуска под вашей маркой (OEM).",
    ],
    buyerQuestions: buyerQuestions(
      {
        href: "/products/category/mcb/smart-circuit-breaker",
        en: {
          q: "Which Wi-Fi circuit breaker should I request as a sample?",
          a: "Compare the compact 1P and 2P versions. If you need energy monitoring, request a sample screen showing the kWh total and confirm the app version for your market.",
          label: "Compare Wi-Fi models",
        },
        ru: {
          q: "Какой автомат с Wi-Fi запросить для образца?",
          a: "Сравните компактное исполнение 1P и модель 2P. Для учёта энергии запросите снимок экрана с показаниями в кВт·ч и уточните версию приложения для вашей страны.",
          label: "Сравнить автоматы с Wi-Fi",
        },
      },
      {
        href: "/products/dc-mcb",
        en: {
          q: "How do I order solar DC breakers for several panels?",
          a: "List the drawing reference, breaker code and quantity for each panel. Ask for spare units on a separate line so the installer can check the delivery against the panel schedule.",
          label: "View solar DC breakers",
        },
        ru: {
          q: "Как заказать автоматы DC для нескольких солнечных щитов?",
          a: "Для каждого щита укажите номер чертежа, артикул и количество автоматов. Выделите запасные устройства отдельной строкой для сверки поставки со спецификацией.",
          label: "Автоматы DC для солнечных систем",
        },
      },
    ),
    guide: ["/guides/ac-mcb-selection-guide#c-curve-quote", "AC breaker quotation checklist", "Запрос цены на автомат AC"],
    secondGuide: ["/guides/dc-mcb-selection-guide#battery-breaker-rfq", "DC battery breaker checklist", "Автомат для цепи аккумулятора"],
  },
  "ats-manufacturer": {
    photo: atsStPhoto,
    label: "ATS-ST-2P",
    href: "/products/ats-st-2p",
    titleRu: "Производство устройств автоматического ввода резерва (АВР)",
    question: [
      "Compare TPKELE automatic transfer switches for mains and backup power. For a 110 V enquiry, specify both sources and the control supply so the quotation identifies the exact version.",
      "Сравните переключатели TPKELE для основного и резервного питания. Для запроса на 110 В укажите параметры обоих вводов и питания цепи управления.",
    ],
    buyerQuestions: buyerQuestions(
      {
        href: "/products/ats-w2r-2p",
        en: {
          q: "Does “single input” mean a single-phase ATS?",
          a: "A single-phase ATS can have two inputs, as the W2R 2P does. If your drawing shows only one, ask the designer to identify the backup supply before requesting a quote.",
          label: "Review the W2R 2P example",
        },
        ru: {
          q: "Один ввод и одна фаза означают одно и то же?",
          a: "У однофазного W2R 2P два источника питания. Если на схеме показан один ввод, уточните у проектировщика, где обозначен резервный источник.",
          label: "Посмотреть пример W2R 2P",
        },
      },
      {
        href: "/products/ats-panel",
        en: {
          q: "Can I compare a dual-input ATS with a complete panel?",
          a: "Request two prices against the same drawing. For the panel, ask for a breakdown of the enclosure, terminals, internal wiring and inspection records included in the offer.",
          label: "Review ATS panel options",
        },
        ru: {
          q: "Как сравнить цену АВР на два ввода и щита в сборе?",
          a: "Запросите два расчёта по одной схеме. Для щита уточните, включены ли в цену корпус, клеммы, внутренняя разводка и протоколы проверки.",
          label: "Варианты щитов АВР",
        },
      },
    ),
    guide: ["/guides/ats-selection-guide#ats-source-check", "Check both power sources", "Проверка обоих вводов"],
  },
  "voltage-protector-manufacturer": {
    ...catalogue("voltage-protector-selection-guide"),
    titleRu: "Производство реле напряжения для оптовых и OEM-заказов",
    question: [
      "Compare TPKELE automatic voltage protectors for single-phase panels, three-phase systems and home appliances. Specify the display and adjustable limits you need for an OEM sample.",
      "Сравните реле напряжения TPKELE для однофазных щитов, трёхфазных сетей и бытовых приборов. Для образца под вашим брендом укажите тип индикации и нужные диапазоны регулировки.",
    ],
    buyerQuestions: buyerQuestions(
      {
        href: "/products/czva2",
        en: {
          q: "How do the two home voltage protector displays differ?",
          a: "CZVA1 has a digital LED display. CZVA2 uses three lights for normal, low and high voltage. For a retail sample, specify the plug type and request a front view for your packaging.",
          label: "See the CZVA2 indicator layout",
        },
        ru: {
          q: "Чем отличается индикация у двух розеточных моделей?",
          a: "CZVA1 показывает числовое значение. У CZVA2 три индикатора для нормального, низкого и высокого напряжения. Укажите тип вилки и запросите вид спереди для макета упаковки.",
          label: "Индикация CZVA2",
        },
      },
      {
        href: "/products/pn2-vafdm",
        en: {
          q: "Can a DIN rail model display more than voltage and current?",
          a: "PN2-VA2 shows voltage and current. PN2-VAFDM adds power, frequency and energy in kWh. Ask for the display sequence and the adjustable overvoltage and undervoltage ranges for the version on your order.",
          label: "Check PN2-VAFDM readings",
        },
        ru: {
          q: "Какие ещё параметры показывает реле на DIN-рейку?",
          a: "PN2-VA2 показывает напряжение и ток. У PN2-VAFDM также есть мощность, частота и энергия в кВт·ч. Уточните порядок индикации и диапазоны регулировки верхнего и нижнего порогов.",
          label: "Показания PN2-VAFDM",
        },
      },
    ),
    guide: ["/guides/voltage-protector-selection-guide#voltage-protector-rfq", "Voltage protector quotation checklist", "Выбор реле напряжения"],
  },
  "spd-manufacturer": {
    ...catalogue("dc-spd-selection-guide"),
    titleRu: "Производство УЗИП для сетей AC и солнечных систем DC",
    question: [
      "Compare TPKELE surge protective devices for AC boards and solar PV circuits. For replacement modules, send both the base and cartridge codes for a compatibility check.",
      "Сравните УЗИП TPKELE для щитов AC и солнечных систем DC. Для проверки совместимости сменного модуля укажите маркировку основания и картриджа.",
    ],
    buyerQuestions: buyerQuestions(
      {
        href: "/products/ac-spd-4p",
        en: {
          q: "Which AC SPD replacement module belongs on the order?",
          a: "For a four-pole assembly, list the position marked on the base and the code on the existing plug. Ask the manufacturer to match each position to a spare part number in writing.",
          label: "Check the four-pole AC model",
        },
        ru: {
          q: "Как указать сменный модуль УЗИП AC в заказе?",
          a: "Для четырёхполюсного устройства укажите обозначение позиции на основании и маркировку установленного модуля. Запросите письменное подтверждение артикула для каждой позиции.",
          label: "Четырёхполюсная модель AC",
        },
      },
      {
        href: "/products/category/spd/dc-spd#replacement",
        en: {
          q: "Can I buy a replaceable DC SPD cartridge separately?",
          a: "Ask whether the supplier sells the spare individually or as a set. For distributor stock, confirm the packing quantity, compatible base list and price per cartridge.",
          label: "Request a PV cartridge match",
        },
        ru: {
          q: "Можно ли заказать сменный модуль УЗИП DC отдельно?",
          a: "Уточните, поставляется ли модуль поштучно или комплектом. Для складского запаса запросите количество в упаковке, список совместимых оснований и цену за модуль.",
          label: "Проверить совместимость модуля DC",
        },
      },
    ),
    guide: ["/guides/dc-spd-selection-guide#spd-replacement-rfq", "DC SPD cartridge checklist", "Сменный модуль УЗИП DC"],
    secondGuide: ["/products/category/spd/ac-spd#replacement", "Identify an AC replacement module", "Подбор сменного модуля УЗИП AC"],
  },
  "energy-meter-manufacturer": {
    ...catalogue("din-rail-energy-meter-guide"),
    titleRu: "Производство счётчиков электроэнергии на DIN-рейку",
    question: [
      "Compare TPKELE DIN rail energy meters by panel space and displayed readings. If a logger will collect kWh totals, include its model with your sample request.",
      "Сравните счётчики TPKELE по ширине на DIN-рейке и набору показаний. Если данные в кВт·ч собирает регистратор, укажите его модель в запросе образца.",
    ],
    buyerQuestions: buyerQuestions(
      {
        href: "/products/add-single-phase-energy-meter",
        en: {
          q: "Which meter should I review for a narrow panel opening?",
          a: "The single-phase ADD meter has an 18 mm body. Send the cutout dimensions and ask for the outline drawing so your panel builder can check the display position and depth.",
          label: "View the ADD meter dimensions",
        },
        ru: {
          q: "Какую модель рассмотреть для узкого окна щита?",
          a: "Ширина корпуса однофазного счётчика ADD составляет 18 мм. Укажите размеры окна и запросите габаритный чертёж для проверки положения дисплея и глубины установки.",
          label: "Габариты счётчика ADD",
        },
      },
      {
        href: "/products/dds-series-energy-meter",
        en: {
          q: "How do I distinguish DDS meters in a wholesale order?",
          a: "List each suffix separately. DDS667 adds a backlight and frequency readings to the DDS662 feature set. DDS668 also shows power factor. Check the sample display against the carton description.",
          label: "Compare DDS662, DDS667 and DDS668",
        },
        ru: {
          q: "Как различать счётчики DDS в оптовом заказе?",
          a: "Укажите каждую модификацию отдельно. По сравнению с DDS662 у DDS667 есть подсветка и индикация частоты. DDS668 также показывает коэффициент мощности. Сверьте дисплей образца с описанием на упаковке.",
          label: "Сравнить DDS662, DDS667 и DDS668",
        },
      },
    ),
    guide: ["/guides/din-rail-energy-meter-guide#energy-meter-rfq", "DIN rail meter sample checklist", "Запрос образца счётчика"],
  },
  "combiner-box-manufacturer": {
    ...catalogue("pv-combiner-box-guide"),
    titleRu: "Производство щитов объединения солнечных стрингов",
    question: [
      "Send TPKELE your PV string diagram and the quantity of each box. Request separate prices for empty enclosures, component kits or complete wired assemblies.",
      "Пришлите в TPKELE схему солнечных стрингов и количество щитов каждого типа. Запросите отдельные цены на корпуса, комплекты компонентов или щиты в сборе.",
    ],
    buyerQuestions: buyerQuestions(
      {
        href: "/products/distribution-boxes",
        en: {
          q: "Is the custom power distribution box on my drawing a PV combiner?",
          a: "Identify the circuits entering the box and where each output goes. Separate PV string combiners, battery DC boxes and AC panels on your parts list so suppliers price the same equipment.",
          label: "Compare distribution box types",
        },
        ru: {
          q: "Как определить тип распределительного щита на схеме?",
          a: "Укажите входящие цепи и назначение каждого выхода. Разделите в спецификации щиты солнечных стрингов, щиты DC для аккумуляторов и щиты AC, чтобы сравнить цены на одинаковое оборудование.",
          label: "Сравнить типы щитов",
        },
      },
      {
        href: "/products/distribution-boxes/configurator?type=dc",
        en: {
          q: "How do I price several enclosure layouts for one site?",
          a: "Give each layout a reference and quantity. Mark the cable entries, spare space and labelling that change between versions. Request a separate line price for each reference.",
          label: "Prepare a DC box request",
        },
        ru: {
          q: "Как запросить цены на несколько компоновок для одного объекта?",
          a: "Присвойте каждой компоновке обозначение и укажите количество. Отметьте отличия в кабельных вводах, резервном месте и маркировке. Запросите цену по каждой позиции.",
          label: "Подготовить запрос на щит DC",
        },
      },
    ),
    guide: ["/guides/pv-combiner-box-guide#combiner-box-rfq", "PV combiner box quotation checklist", "Запрос цены на щит солнечных стрингов"],
  },
};
