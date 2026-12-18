import { guideVisuals, type Photo } from "@/data/guides/images";

type Reference = {
  photo: Photo;
  label: string;
  href: string;
  titleRu: string;
  question: [string, string];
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
    titleRu: "Производство автоматических выключателей AC и DC",
    question: [
      "Specify AC or DC, the pole count and the required ratings. Ask for the model drawing and test evidence for the exact variant before ordering samples.",
      "Укажите род тока, число полюсов и номинальные параметры. Перед заказом образцов запросите чертёж и протокол испытаний для выбранного исполнения.",
    ],
    guide: ["/guides/ac-mcb-selection-guide#c-curve-quote", "AC breaker quotation checklist", "Запрос цены на автомат AC"],
    secondGuide: ["/guides/dc-mcb-selection-guide#battery-breaker-rfq", "DC battery breaker checklist", "Автомат для цепи аккумулятора"],
  },
  "ats-manufacturer": {
    photo: atsStPhoto,
    label: "ATS-ST-2P",
    href: "/products/ats-st-2p",
    titleRu: "Производство устройств автоматического ввода резерва",
    question: [
      "Sourcing an ATS for a 110 V project? Send both source voltages, frequency and pole count. Request written confirmation of the switching and control ratings for the quoted model.",
      "Подбираете АВР для проекта на 110 В? Укажите напряжение обоих вводов, частоту и число полюсов. Запросите подтверждение параметров силовой цепи и цепи управления для конкретной модели.",
    ],
    guide: ["/guides/ats-selection-guide#ats-source-check", "Check both power sources", "Проверка обоих вводов"],
  },
  "voltage-protector-manufacturer": {
    ...catalogue("voltage-protector-selection-guide"),
    titleRu: "Производство реле напряжения для оптовых и OEM-заказов",
    question: [
      "Compare DIN rail and plug-in models. Tell us which readings the display should show and request the adjustment ranges and reset options for your sample.",
      "Сравните модели на DIN-рейку и в розетку. Укажите нужные показания дисплея и запросите диапазоны регулировки и варианты повторного включения.",
    ],
    guide: ["/guides/voltage-protector-selection-guide#voltage-protector-rfq", "Voltage protector quotation checklist", "Выбор реле напряжения"],
  },
  "spd-manufacturer": {
    ...catalogue("dc-spd-selection-guide"),
    titleRu: "Производство УЗИП для сетей AC и солнечных систем DC",
    question: [
      "Specify the AC or PV DC application. For a replacement module, send the existing base and cartridge references and ask which spare part number the manufacturer can confirm.",
      "Укажите, нужен ли УЗИП для сети AC или солнечной цепи DC. Для замены пришлите маркировку основания и модуля и запросите подтверждение совместимого артикула.",
    ],
    guide: ["/guides/dc-spd-selection-guide#spd-replacement-rfq", "DC SPD cartridge checklist", "Сменный модуль УЗИП DC"],
    secondGuide: ["/products/category/spd/ac-spd#replacement", "Identify an AC replacement module", "Подбор сменного модуля УЗИП AC"],
  },
  "energy-meter-manufacturer": {
    ...catalogue("din-rail-energy-meter-guide"),
    titleRu: "Производство счётчиков электроэнергии на DIN-рейку",
    question: [
      "Choose the display and connection method for your panel. For data collection, request the output specification and a sample reading from the exact DIN rail meter.",
      "Выберите индикацию и способ подключения. Для сбора данных запросите параметры выхода и пример показаний конкретной модели счётчика на DIN-рейку.",
    ],
    guide: ["/guides/din-rail-energy-meter-guide#energy-meter-rfq", "DIN rail meter sample checklist", "Запрос образца счётчика"],
  },
  "combiner-box-manufacturer": {
    ...catalogue("pv-combiner-box-guide"),
    titleRu: "Производство щитов объединения солнечных стрингов",
    question: [
      "Send a string diagram with the input and output counts. Specify whether you need an empty enclosure, a parts kit or a wired PV combiner box and request an itemised quotation.",
      "Пришлите схему с числом входов и выходов. Уточните, нужен ли пустой корпус, комплект компонентов или щит в сборе, и запросите цену по позициям.",
    ],
    guide: ["/guides/pv-combiner-box-guide#combiner-box-rfq", "PV combiner box quotation checklist", "Запрос цены на щит солнечных стрингов"],
  },
};
