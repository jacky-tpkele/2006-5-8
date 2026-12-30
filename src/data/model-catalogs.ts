export function modelCatalog(slug: string, locale: string) {
  const ru = locale === "ru";
  if (slug === "smart-circuit-breaker") {
    return {
      title: ru ? "Автоматы Wi-Fi | Сравнение 1P, 2P и моделей с контролем утечки" : "Wi-Fi MCB Models | 1P, 2P and Earth Leakage Options",
      heading: ru ? "Сравнение автоматов Wi-Fi" : "Compare Wi-Fi circuit breaker models",
      description: ru
        ? "Сравните компактный автомат 1P шириной 18 мм, двухполюсную модель и вариант с контролем тока утечки. Запросите схему и список функций."
        : "Compare the 18 mm 1P smart breaker, the 2P model and the earth leakage version. Check dimensions, app features and monitoring options before ordering.",
      question: ru ? "Что уточнить у производителя?" : "What should I ask a Wi-Fi circuit breaker manufacturer?",
      answer: ru
        ? "Укажите число полюсов, доступное место на рейке, необходимые функции приложения, требования к маркировке и объём партии. Для образца запросите перечень функций выбранной модели."
        : "Specify panel space, poles, measurements to display in the app, label artwork and sample quantity. Ask for a function list for the exact model so you can check remote control, metering and leakage monitoring separately.",
      link: ru ? "Возможности серии Wi-Fi" : "Wi-Fi breaker features and OEM options",
      product: "Smart Wi-Fi MCB",
      request: ru ? "Запросить список функций" : "Request a model feature list",
      subject: ru ? "Функции и образцы автоматов Wi-Fi" : "Wi-Fi breaker features and sample request",
      template: ru
        ? "Модель или число полюсов и ширина на DIN-рейке: \nСтрана и напряжение сети: \nКоличество образцов: \nПришлите перечень функций выбранной модели. Уточните код модели, название приложения и нужен ли шлюз. Пришлите снимок экрана с доступными показаниями, включая кВт·ч, если есть."
        : "Model or pole count and DIN rail width: \nDestination country and supply voltage: \nSample quantity: \nPlease send a feature list for this model. Confirm the order code, app name and gateway requirements. Please share a screenshot of the readings, including kWh if available.",
    };
  }
  if (slug !== "ac-spd" && slug !== "dc-spd") return;
  if (ru && slug === "dc-spd") {
    return {
      title: "УЗИП DC для солнечных панелей | 2P и сменные модули",
      heading: "УЗИП DC для солнечных панелей и сменные модули",
      description: "Запросите цену УЗИП DC 2P в сборе с основанием. Для подбора сменного картриджа пришлите фото маркировки основания и модуля.",
      quote: "Запросить цену УЗИП в сборе",
      quoteTemplate: "Прошу рассчитать УЗИП DC в сборе с основанием и указать артикул комплекта.\nМодель или обозначение по проекту: \nЧисло полюсов и параметры по спецификации: \nКоличество комплектов: \nСтрана и город поставки: \nУкажите цену за комплект, минимальную партию и срок изготовления.",
      question: "Как заказать сменный картридж УЗИП DC?",
      answer: "Приложите два фото, чтобы были видны маркировка основания и артикул съёмного модуля. Укажите параметры с этикетки и количество картриджей. Мы проверим совместимость и уточним, можно ли заказать модуль отдельно.",
      link: "Параметры серии УЗИП DC",
      product: "DC SPD",
      request: "Проверить совместимость",
      subject: "Подбор сменного картриджа УЗИП DC",
      template: "Нужен сменный картридж для установленного УЗИП DC.\nМаркировка основания: \nМаркировка картриджа: \nПараметры с этикетки: \nКоличество картриджей: \nСтрана и город поставки: \nПодтвердите совместимость, артикул и возможность поставки без основания.",
    };
  }
  const dc = slug === "dc-spd";
  const kind = dc ? "DC" : "AC";
  const product = kind + " SPD";
  return {
    title: ru
      ? "УЗИП AC | Модели 4P и сменные модули"
      : (dc ? "DC SPD Models for Solar PV | 2P and Replacement Cartridges" : "AC SPD Models | 4P Surge Protectors and Replacement Modules"),
    heading: ru ? "Модели УЗИП " + kind : (dc ? "DC SPD models for PV combiner boxes" : "AC SPD models for distribution boards"),
    description: ru
      ? "Сравните варианты УЗИП " + kind + ". Для проверки сменного модуля пришлите обозначения основания и картриджа."
      : dc
        ? "Compare the DC surge protection series with the 2P PV model. Find out what to send a supplier when asking about a replacement DC SPD cartridge."
        : "Compare the AC surge protection series with the 4P model. Check what information is needed to identify a replacement module for an existing AC SPD.",
    question: ru ? "Как запросить сменный модуль УЗИП " + kind + "?"
      : dc ? "Can I order a replacement DC SPD cartridge?" : "How do I identify an AC SPD replacement module?",
    answer: ru
      ? "Пришлите маркировку основания и картриджа, данные с этикетки и количество. Если есть фотография или технический паспорт, приложите их. Совместимость и возможность отдельной поставки проверяются для конкретной модели."
      : "Send the base and cartridge part numbers, the ratings on the label and the quantity. Include an existing photo or datasheet if available. We need both references to check compatibility and whether the module can be supplied separately.",
    link: ru ? "Параметры серии УЗИП " + kind : product + " ratings and selection guide",
    product,
    request: ru ? "Уточнить совместимость" : "Ask about compatibility",
    subject: ru ? "Проверка сменного модуля УЗИП " + kind : product + " replacement module compatibility",
    template: ru ? "Маркировка основания: \nМаркировка картриджа: \nПараметры с этикетки: \nКоличество: "
      : "Base reference: \nCartridge reference: \nLabel ratings: \nQuantity: ",
  };
}
