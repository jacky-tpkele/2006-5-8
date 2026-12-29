import type { CategoryContent, ProductCategory } from "./site";

// Published family copy is also used by individual product pages. Keep the
// visible FAQ and its structured data on the same model-specific terms.
export function orderingCopy(category: ProductCategory, base: CategoryContent, ru: boolean): CategoryContent {
  const text = (en: string, russian: string) => ru ? russian : en;
  switch (category) {
    case "Voltage Protector":
      return {
        ...base,
        intro: text(
          "Compare plug-in protectors, DIN rail voltage relays and three-input transfer switches. Check the display, reset delay and mounting type on the model page before requesting a quote.",
          "Сравните розеточные устройства, реле на DIN-рейку и АВР на три ввода. Перед запросом цены проверьте индикацию, задержку повторного включения и способ монтажа выбранной модели."
        ),
        seoDescription: text(
          "Compare TPKELE plug-in and DIN rail voltage protectors by display, reset delay and supply type. Request pricing and a datasheet for the selected model.",
          "Сравните розеточные реле напряжения и модели на DIN-рейку по индикации, задержке включения и типу сети. Запросите цену и паспорт выбранной модели."
        ),
        bullets: [
          text("Fixed or adjustable reset delay by model", "Фиксированная или регулируемая задержка в зависимости от модели"),
          text("Plug-in and DIN rail versions", "Модели для розетки и DIN-рейки"),
          text("LED indicators or a numerical display", "Светодиодные индикаторы или цифровой дисплей"),
        ],
        faq: [
          {
            q: text("Can I adjust the reset delay on every model?", "У всех моделей можно изменить задержку включения?"),
            a: text("The CZVA2 has a fixed 30-second recovery delay. For other models, check the recovery delay on the model sheet separately from the startup delay.",
              "У CZVA2 задержка повторного включения фиксированная и составляет 30 секунд. Для других моделей сверяйте время восстановления по паспорту отдельно от задержки при запуске."),
          },
          {
            q: text("Which model shows the voltage at the socket?", "Какая модель показывает напряжение в розетке?"),
            a: text("CZVA1 has a numerical display. CZVA2 uses three lights to indicate normal, low or high voltage. Include a photo of the plug and socket you need with your enquiry.",
              "У CZVA1 цифровой дисплей. Три индикатора CZVA2 показывают нормальное, пониженное или повышенное напряжение. Приложите к запросу фото нужной вилки и розетки."),
          },
          {
            q: text("Is a three-input switch the same as a three-phase protector?", "Одинаковы ли АВР на три ввода и трёхфазное реле защиты?"),
            a: text("STATS-03, STATS-04 and STATS-05 select between three sources. STATS-06 monitors a three-phase, four-wire supply. Tell us whether you need source switching or phase monitoring.",
              "STATS-03, STATS-04 и STATS-05 переключают питание между тремя источниками. STATS-06 контролирует трёхфазную четырёхпроводную сеть. Уточните, требуется переключение вводов или контроль фаз."),
          },
        ],
      };
    case "Combiner Box":
      return {
        ...base,
        seoKeywords: base.seoKeywords.filter(term => !/IP65/i.test(term)),
        hero: text("PV Combiner Boxes in Plastic and Metal Enclosures", "Пластиковые и металлические щиты для солнечных батарей"),
        intro: text("The photos show empty enclosures. For a wired PV combiner box, send the string layout and component list so the quote can specify what is fitted.",
          "На фото показаны пустые корпуса. Для расчёта стоимости щита в сборе пришлите схему подключения строк и перечень компонентов. В предложении будет указан состав поставки."),
        seoDescription: text("Compare plastic and metal PV combiner enclosures. Request a price for an empty box or send your string layout for a wired assembly quote.",
          "Сравните пластиковые и металлические корпуса для солнечных батарей. Запросите цену пустого корпуса или пришлите схему для расчёта щита в сборе."),
        buyerPersona: text("For repeat orders, include the drawing revision and quantities for each configuration.",
          "Для повторного заказа укажите версию чертежа и количество для каждого исполнения."),
        bullets: [
          text("Plastic or metal enclosure", "Пластиковый или металлический корпус"),
          text("Empty box, parts kit or wired assembly", "Пустой корпус, набор компонентов или щит в сборе"),
          text("Confirm protection rating and cable entries on the drawing", "Уточните степень защиты и кабельные вводы по чертежу"),
        ],
        faq: [
          {
            q: text("Does the enclosure price include the internal devices?", "Включены ли аппараты в цену корпуса?"),
            a: text("An empty enclosure is supplied without internal devices. For a kit or wired assembly, check the quoted bill of materials for surge protection, fuses, breakers and terminals.",
              "Пустой корпус поставляется без аппаратов. Для комплекта или щита в сборе проверьте наличие УЗИП, предохранителей, автоматов и клемм в спецификации предложения."),
          },
          {
            q: text("How do I confirm the IP rating?", "Как подтвердить степень защиты IP?"),
            a: text("Specify the required rating, mounting location and cable entries. Ask for the enclosure code and supporting documents for the exact configuration.",
              "Укажите требуемую степень защиты, место установки и кабельные вводы. Запросите код корпуса и документы на конкретное исполнение."),
          },
          {
            q: text("What should my PV drawing show?", "Что указать на схеме щита?"),
            a: text("Show the number of incoming strings and outgoing circuits, system voltage and the components you want quoted. Mark any parts you plan to supply.",
              "Укажите количество входных строк и выходных цепей, напряжение системы и необходимые компоненты. Отметьте позиции, которые поставите сами."),
          },
        ],
      };
    case "Energy Meter": {
      const intro = text("Compare DIN rail meters by the readings you need. Specify voltage, current, frequency or cumulative energy in kWh and any communication interface required for your project.",
        "Сравните приборы для DIN-рейки по измеряемым величинам. Укажите напряжение, ток, частоту или расход энергии в кВт·ч и требуемый интерфейс связи.");
      return {
        ...base, intro, seoDescription: intro,
        applications: ru ? ["Контроль параметров щита", "Мониторинг энергопотребления"] : ["Panel monitoring", "Energy management"],
        bullets: [
          text("Single-phase and three-phase options", "Однофазные и трёхфазные исполнения"),
          text("Display and measurement functions vary by model", "Набор измерений и индикация зависят от модели"),
          text("Confirm the interface and accuracy for the selected version", "Уточните интерфейс и точность выбранного исполнения"),
        ],
        faq: [
          {
            q: text("Does every meter record kWh?", "Каждый прибор измеряет расход в кВт·ч?"),
            a: text("A display of voltage, current or frequency alone does not establish energy metering. Ask for a model sheet that lists kWh if you need cumulative energy.",
              "Индикация напряжения, тока или частоты сама по себе не подтверждает учёт электроэнергии. Для накопительного учёта запросите паспорт с указанием кВт·ч."),
          },
          {
            q: text("How can I check accuracy for a billing project?", "Как проверить точность прибора для расчётного учёта?"),
            a: text("Send the required accuracy class and destination market. Ask for the exact model code, measurement specification and applicable approval documents before ordering.",
              "Укажите требуемый класс точности и страну поставки. До заказа запросите код модели, метрологические характеристики и документы о допуске."),
          },
          {
            q: text("What should I request for remote readings?", "Что запросить для дистанционного считывания?"),
            a: text("Include the interface and protocol your monitoring system uses. For Modbus, request the register map for the quoted version.",
              "Укажите интерфейс и протокол системы мониторинга. Для Modbus запросите карту регистров предлагаемой версии."),
          },
        ],
      };
    }
    case "MCB":
      return {
        ...base,
        faq: base.faq.map(item => /1500/.test(item.a) ? {
          ...item,
          a: text("DC voltage ratings depend on the pole configuration and model. Send the maximum circuit voltage and pole count and request the matching order code, nameplate and wiring diagram.",
            "Номинальное напряжение постоянного тока зависит от модели и числа полюсов. Укажите максимальное напряжение цепи и число полюсов. Запросите код заказа, маркировку и схему подключения."),
        } : item),
      };
    case "ATS":
      return {
        ...base,
        ...(ru && {
          seoTitle: "АВР для сети и генератора оптом — 2P, 3P и 4P | TPKELE",
          seoDescription: "Сравните переключатели АВР серий ATS-ST, ATS-W2R, STQ1 и STQ2. Укажите напряжение обоих вводов, ток и количество для расчёта цены и срока поставки.",
          hero: "Автоматический ввод резерва для сети, генератора или инвертора",
          intro: "Подбираете переключатель АВР для сборки щита? Сравните четыре серии TPKELE. Для подбора модели укажите оба источника питания, напряжение на каждом вводе и ток нагрузки.",
          bullets: [
            "Серии ATS-ST и ATS-W2R класса PC, STQ1 и STQ2 класса CB",
            "Исполнения на 2, 3 или 4 полюса в зависимости от серии",
            "Для расчёта оптовой цены укажите количество и город поставки",
          ],
          buyerPersona: "Сборщики щитов и дистрибьюторы могут запросить цены по артикулам, образцы и условия поставки под своей маркой.",
        }),
        applications: base.applications?.filter(a => !/life-safety|больниц/i.test(a)),
        ...(!ru && { bullets: base.bullets.filter(line => !/W2R/.test(line) || /ATS-ST/.test(line)) }),
        faq: [
          ...(ru ? [{
            q: "В чём разница между переключателем АВР и щитом АВР в сборе?",
            a: "Для установки в свой щит запросите отдельный переключатель. Если нужен щит в сборе, приложите однолинейную схему и уточните состав аппаратов, корпус и внутреннюю разводку.",
          }, {
            q: "Как запросить оптовую цену на несколько моделей АВР?",
            a: "Пришлите список с артикулом и количеством по каждой позиции. Если код неизвестен, укажите параметры обоих вводов и число полюсов. Уточните минимальную партию и сроки по каждой модели.",
          }] : base.faq.filter(item => !/make-before-break|parallel multiple ATS/i.test(item.a))),
          {
            q: text("What load information should I include in an ATS quote request?", "Какие данные о нагрузке нужны для расчёта цены АВР?"),
            a: text("Include the load schedule, design current, pole count and panel drawing reference. Ask for the exact model code and its rating sheet with the quotation.",
              "Приложите перечень нагрузок, укажите расчётный ток, число полюсов и номер чертежа щита. Запросите точный код модели и паспорт вместе с предложением."),
          },
          {
            q: text("How can I confirm the transfer sequence and voltage protection?", "Как уточнить порядок переключения и защиту по напряжению?"),
            a: text("Send both source voltages and the exact order code. Request the switching sequence, timing record and list of protection functions for that version.",
              "Укажите напряжение обоих источников и точный код заказа. Запросите последовательность переключения, диаграмму времени и перечень защит для выбранной версии."),
          },
        ],
      };
    default: return base;
  }
}
