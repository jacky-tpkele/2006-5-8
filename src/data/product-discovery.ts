import type { Product } from "./site";

export const acRatingArticle = "/blog/ac-miniature-circuit-breaker-mcb-technical-guide-to-ratings-curves-selection-202";
export const dcSolarArticle = "/blog/how-to-choose-a-dc-circuit-breaker-for-solar-pv-and-battery-storage-systems";
export const smartComparison = "/blog/smart-circuit-breaker-vs-traditional-breaker";

type Reading = NonNullable<Product["relatedReading"]>[number];

// Link by the product family, not by arbitrary matches in titles or descriptions.
export function selectionReading(product: Product, locale: string): Reading[] {
  const ru = locale === "ru";
  const entry = (href: string, en: string, summary: string, titleRu: string, summaryRu: string): Reading =>
    ({ href, title: ru ? titleRu : en, description: ru ? summaryRu : summary });
  const readings: Reading[] = [];
  switch (product.subCategorySlug ?? product.parentCategory) {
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
    case "dc-spd":
      readings.push(entry("/guides/dc-spd-selection-guide", "DC surge protection for solar PV", "Check which SPD ratings to compare for your PV installation.",
        "УЗИП для солнечных панелей", "Какие параметры УЗИП нужно сравнить для фотоэлектрической системы."));
      break;
    case "ac-spd":
    case "SPD":
      readings.push(entry("/blog/understanding-spd-surge", "How surge protection works", "Review the purpose of surge protection before comparing SPD models.",
        "Как работает УЗИП", "Назначение защиты от импульсных перенапряжений и сравнение устройств."));
      break;
    case "RCBO":
      readings.push(entry("/guides/rccb-rcbo-selection-guide", "RCCB vs RCBO", "Check the protection functions requested in the panel specification.",
        "УЗО и дифавтоматы", "Сверьте необходимые функции защиты с требованиями к щиту."));
      break;
    case "Combiner Box":
      readings.push(entry("/guides/pv-combiner-box-guide", "PV combiner box specifications", "Prepare string counts, enclosure requirements and component lists.",
        "Комплектация щита для солнечных панелей", "Подготовьте число стрингов, требования к корпусу и перечень компонентов."));
      break;
    case "Energy Meter":
      readings.push(entry("/guides/din-rail-energy-meter-guide", "DIN rail energy meter selection", "Compare direct and transformer-connected metering for a panel.",
        "Счётчики на DIN-рейку", "Сравните прямое подключение и подключение через трансформаторы тока."));
      break;
  }
  return [...(product.relatedReading ?? []), ...readings];
}

export function modelSearchCopy(product: Product, locale: string) {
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
