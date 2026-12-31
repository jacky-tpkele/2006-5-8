import type { Product } from "./site";
import { russianModelBrief } from "./ru-model-brief";
import { transferModels } from "./transfer-models";

export const acRatingArticle = "/blog/ac-miniature-circuit-breaker-mcb-technical-guide-to-ratings-curves-selection-202";
export const dcSolarArticle = "/blog/how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems";
export const smartComparison = "/blog/smart-circuit-breaker-vs-traditional-breaker";

type Reading = NonNullable<Product["relatedReading"]>[number];

export function spdPurchaseReading(sub: string, locale: string): Reading | undefined {
  const ru = locale === "ru";
  if (sub === "ac-spd") {
    return {
      href: "/blog/type-1-vs-type-2-spd-tests-ratings-and-installation-positions-2026-guide#ratings-to-check-before-specifying-a-model",
      title: ru ? "Параметры и сменные модули УЗИП AC" : "AC SPD ratings and replacement checks",
      description: ru
        ? "Модули для сетей AC и солнечных цепей DC не взаимозаменяемы. Уточните у производителя артикул для каждой позиции основания УЗИП AC."
        : "AC and PV DC modules are not interchangeable. Ask the manufacturer to confirm the spare part number for each position on the AC base.",
    };
  }
  if (sub === "dc-spd") {
    return {
      href: "/guides/dc-spd-selection-guide#spd-replacement-rfq",
      title: ru ? "Как запросить цену на сменный модуль УЗИП DC" : "DC SPD cartridge quotation checklist",
      description: ru
        ? "Запросите перечень совместимых оснований. Уточните, указана ли цена за один модуль, комплект или УЗИП с основанием."
        : "Request the compatible base list. Check whether the price covers one cartridge, a set or the complete SPD with its base.",
    };
  }
}

// Use one card per article, even if the catalogue already links to its introduction.
function withChecklist(product: Product, checklist: Reading): Reading[] {
  const page = checklist.href.split("#")[0];
  const others = product.relatedReading?.filter((item) => item.href.split("#")[0] !== page) ?? [];
  return [checklist, ...others];
}

// Link by the product family, not by arbitrary matches in titles or descriptions.
export function selectionReading(product: Product, locale: string): Reading[] {
  const ru = locale === "ru";
  const entry = (href: string, en: string, summary: string, titleRu: string, summaryRu: string): Reading =>
    ({ href, title: ru ? titleRu : en, description: ru ? summaryRu : summary });
  const readings: Reading[] = [];
  const family = product.subCategorySlug ?? product.parentCategory;
  const spd = spdPurchaseReading(family, locale);
  if (spd) return withChecklist(product, spd);
  switch (family) {
    case "ac-mcb":
      readings.push(entry(acRatingArticle, "MCB ratings and trip curves", "Read rated current, breaking capacity and the trip curve on a breaker label.",
        "Маркировка автоматов AC", "Как различать номинальный ток, отключающую способность и характеристику срабатывания."));
      break;
    case "dc-mcb":
    case "MCCB":
      readings.push(
        entry("/guides/dc-mcb-selection-guide#dc-mcb-vs-mccb", "DC MCB vs DC MCCB", "Compare the documents needed for PV strings, feeders and battery circuits.",
          "Сравнение DC MCB и DC MCCB", "Какие данные нужны для проверки цепей солнечных панелей, фидеров и аккумуляторов."),
        entry(dcSolarArticle, "DC breakers for solar and batteries", "Prepare the circuit details and questions for a model-specific quote.",
          "Автоматы для солнечных панелей и АКБ", "Какие сведения о цепи приложить к запросу цены.")
      );
      break;
    case "smart-circuit-breaker":
      readings.push(entry("/guides/wifi-circuit-breaker-buying-guide", "Wi-Fi breakers with kWh metering", "Compare relay versions, panel space and sample documentation for export.",
        "Автоматы Wi-Fi с учётом энергии", "Сравните варианты реле, габариты и документы для заказа образца."));
      readings.push(entry(smartComparison, "Wi-Fi vs traditional circuit breakers", "Compare remote control, monitoring and local operation before requesting a sample.",
        "Умные и обычные автоматы", "Сравните дистанционное управление, мониторинг и работу на месте."));
      break;
    case "ATS":
      readings.push(entry("/guides/ats-selection-guide", "How to choose an ATS", "Specify the two power sources, load and transfer requirements for a quote.",
        "Как выбрать АВР", "Уточните источники питания, нагрузку и требования к переключению для запроса цены."));
      break;
    case "Voltage Protector":
      readings.push(entry("/guides/voltage-protector-selection-guide", "Overvoltage and undervoltage protection", "Compare voltage limits, restart delay and installation requirements.",
        "Защита от скачков напряжения", "Сравните пороги отключения, задержку повторного включения и способ установки."));
      break;
    case "SPD":
      readings.push(entry("/blog/understanding-spd-surge", "How surge protection works", "Review the purpose of surge protection before comparing SPD models.",
        "Как работает УЗИП", "Назначение защиты от импульсных перенапряжений и сравнение устройств."));
      break;
    case "RCBO":
      readings.push(entry("/guides/rccb-rcbo-selection-guide", "RCCB vs RCBO", "Check the protection functions requested in the panel specification.",
        "УЗО и дифавтоматы", "Сверьте необходимые функции защиты с требованиями к щиту."));
      break;
    case "Combiner Box":
      return withChecklist(product, entry("/guides/pv-combiner-box-guide#combiner-box-rfq",
        "PV combiner box quotation checklist", "List the string inputs, outputs and drawing revision. Specify an empty enclosure, parts kit or wired assembly.",
        "Запрос цены на щит для солнечных панелей", "Укажите число входов и выходов, версию чертежа и комплект поставки. Уточните, нужен ли пустой корпус, набор компонентов или щит в сборе."));
    case "Energy Meter":
      return withChecklist(product, entry("/guides/din-rail-energy-meter-guide#energy-meter-rfq",
        "Request a DIN rail meter sample", "Specify the readings you need, the connection method and any required accuracy reports for the exact model.",
        "Как запросить образец прибора на DIN-рейку", "Укажите нужные показания, способ подключения и требования к документам о точности конкретной модели."));
  }
  return [...(product.relatedReading ?? []), ...readings];
}

export function modelSearchCopy(product: Product, locale: string) {
  const brief = locale === "ru" ? russianModelBrief(product.slug) : undefined;
  if (brief) return brief.meta;
  if (product.slug === "dc-mccb") {
    return locale === "ru" ? {
      title: "DC MCCB PVM3 для СЭС | Модели от 250H до 800H",
      description: "Сравните пять типоразмеров PVM3 по габаритам и числу полюсов. Укажите параметры цепи и количество для запроса цены, паспорта и чертежа.",
    } : {
      title: "PVM3 DC MCCB for Solar PV | 250H to 800H Models",
      description: "Compare five PVM3 molded case circuit breaker frames for solar DC panels. Check dimensions and pole options, then request unit prices and a model drawing.",
    };
  }
  if (transferModels.some(model => model.slug === product.slug)) {
    const title = locale === "ru" ? product.name : product.shortName + " 3-Input Automatic Transfer Switch";
    return { title, description: product.description };
  }
  if (product.subCategorySlug === "smart-circuit-breaker" && locale === "en") {
    return { title: product.name + " | kWh Monitoring", description: product.summary };
  }
  if (product.slug === "1pn-rcbo") {
    return locale === "ru" ? {
      title: "Дифавтомат 1P+N типа A или AC | 18 мм, 6 кА",
      description: "Сравните исполнения 1P+N на 1–40 А. Уточните тип дифференциальной защиты, чувствительность и характеристику срабатывания для заказа.",
    } : {
      title: "Type A RCBO and Type AC RCBO | 1P+N, 18 mm, 6 kA",
      description: "Compare Type A and Type AC variants of the 1P+N RCBO, rated 1–40 A. Request the exact sensitivity, B or C curve and model documentation for your order.",
    };
  }
  return {
    title: locale === "ru" ? product.name : `${product.name} Manufacturer`,
    description: product.description,
  };
}
