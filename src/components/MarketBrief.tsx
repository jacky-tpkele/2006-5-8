import { InquiryModal } from "@/components/InquiryModal";
import { advisorHref, marketRequests, type BuyerMarket } from "@/data/market-requests";
import styles from "./MarketBrief.module.css";

const copy = {
  us: {
    en: {
      title: "Compare Wi-Fi breaker quotes for a US order",
      text: "Does your project specify 120 V or 240 V? The catalog lists 110 V or 220 V AC at 50/60 Hz, depending on the version. Before ordering, request written confirmation of the exact voltage rating, order code and documents for the intended use.",
      example: "Two 36 mm quotes can cover different devices. For a 2P model, compare the relay count and the conductors switched on each drawing. For leakage monitoring, request separate evidence for any required trip function.",
      action: "Request a US sample review",
      message: [
        "US delivery state and supply voltage / frequency", "Panel drawing or space available", "Required switching, protection and metering functions",
        "Samples and first order quantity", "Documents requested by our US importer",
        "Please confirm the rating in writing. Include the order code, nameplate, terminal drawing, wireless module ID, firmware, US app link, offline functions and model-specific reports. Quote sample and bulk prices separately, including delivery terms."
      ],
    },
    ru: {
      title: "Сравнение предложений на автоматы Wi-Fi для США",
      text: "В проекте указано 120 или 240 В? В каталоге указано 110 или 220 В переменного тока при 50/60 Гц в зависимости от исполнения. До заказа письменно уточните номинальное напряжение, артикул и документы для конкретного применения.",
      example: "Корпуса шириной 36 мм могут отличаться по функциям. Для 2P сверьте число реле и коммутируемые проводники по схемам. Для модели с контролем утечки запросите отдельные подтверждения требуемых функций отключения.",
      action: "Запросить проверку образца для США",
      message: [
        "Штат поставки, напряжение и частота", "Чертёж щита или свободное место", "Функции коммутации, защиты и учёта",
        "Количество образцов и объём партии", "Документы для импортёра в США",
        "Подтвердите номинал письменно. Укажите артикул, схему клемм, фото маркировки, код радиомодуля, версию прошивки, ссылку на приложение для США, функции без сети и протоколы для этой модели. Отдельно укажите цены образца и партии и условия доставки."
      ],
    },
  },
  in: {
    en: {
      title: "How to list MCB ratings in an Indian panel BOQ",
      text: "Copy each approved rating from the panel schedule into the bill of quantities (BOQ). Keep rated current (A) and breaking capacity (kA) in separate columns. Give each change of pole count or trip curve its own line.",
      example: "Example format only · DB-01 / line 3 · AC · 2P · 16 A · C curve · [kA per drawing] · 24 units. Ask the supplier to flag missing values before pricing.",
      action: "Get a quote by BOQ line",
      message: [
        "Delivery city in India and project reference", "Board, line number and voltage (AC)", "Poles / rated current (A) / curve / breaking capacity (kA) / quantity",
        "Tender documents or report references required", "Price each BOQ line separately with the order code, unit price, lead time and matching datasheet. Mark any missing values or alternatives for approval."
      ],
    },
    ru: {
      title: "Как указать номиналы автоматов в ведомости для Индии?",
      text: "Перенесите номиналы из согласованной схемы щита в ведомость (BOQ). Для тока (А) и отключающей способности (кА) нужны разные графы. При изменении числа полюсов или характеристики добавьте строку.",
      example: "Пример формата · DB-01 / строка 3 · AC · 2P · 16 А · C · [кА по схеме] · 24 шт. До расчёта цены уточните недостающие значения.",
      action: "Запросить цены по ведомости",
      message: [
        "Город в Индии и номер проекта", "Щит, строка и напряжение (AC)", "Полюса / ток (А) / характеристика / отключающая способность (кА) / количество",
        "Документы для тендера", "Для каждой строки BOQ укажите артикул, цену, срок поставки и паспорт. Отметьте недостающие данные и замены для согласования."
      ],
    },
  },
  gb: {
    en: {
      title: "Ordering voltage protectors for UK distribution",
      text: "Tell the manufacturer whether the order is for Great Britain or Northern Ireland. For a DIN rail unit, send the board drawing and space available. For a plug-in enquiry, send a photo of the plug and socket and ask whether a matching version exists.",
      example: "Ask for a sample label and a settings sheet showing the cut-off thresholds and restart delay. Check the exact order code against the documents your importer requests before agreeing to branded packaging.",
      action: "Request UK model options",
      message: [
        "UK destination (Great Britain or Northern Ireland)", "DIN rail space or plug and socket format", "Supply, load and requested voltage limits", "Restart delay, quantity and labelling",
        "Documents requested by our importer", "Please confirm whether a matching model is available. Quote sample and wholesale prices separately and include the order code, settings sheet, label and available documents."
      ],
    },
    ru: {
      title: "Закупка реле напряжения для Соединённого Королевства",
      text: "Укажите регион поставки — Великобритания или Северная Ирландия. Для DIN-рейки приложите схему и размеры щита. Для розеточного исполнения отправьте фото вилки и розетки и уточните наличие подходящей модели.",
      example: "Попросите фото маркировки и таблицу порогов отключения и задержки повторного включения. До согласования упаковки сверьте артикул с документами, которые запросил импортёр.",
      action: "Запросить варианты для британского рынка",
      message: [
        "Регион (Великобритания или Северная Ирландия)", "Место на DIN-рейке или тип вилки и розетки", "Питание, нагрузка и пределы напряжения", "Задержка, количество и маркировка",
        "Документы для импортёра", "Уточните наличие модели, цены на образец и партию. Приложите артикул, таблицу настроек, фото маркировки и доступные документы."
      ],
    },
  },
};

export function MarketBrief({ market, ru }: { market: Exclude<BuyerMarket, "au">; ru: boolean }) {
  const { id, label, market: destination } = marketRequests[market];
  const { title, text, example, action, message } = copy[market][ru ? "ru" : "en"];
  const draft = message.map((line, i) => i === message.length - 1 ? "\n" + line : line + ": ").join("\n");
  return (
    <section className={styles.brief} id={id} aria-labelledby={id + "-heading"}>
      <div>
        <p className="eyebrow">{ru ? "Для закупки" : "Buyer’s checklist"}</p>
        <h2 id={id + "-heading"}>{title}</h2>
        {market === "us" && (
          <div className={styles.sheet}>
            <p>{ru
              ? "Сравните двух поставщиков по 31 пункту. Для каждого артикула сопоставьте стоимость с доставкой при одинаковом количестве и адресе."
              : "Check two suppliers side by side. Use one sheet per model and compare delivered unit costs at the same quantity and ZIP code."}</p>
            <a href={`/resources/tpkele-wifi-supplier-comparison-${ru ? "ru" : "en"}.csv`} download>
              {ru ? "Скачать таблицу сравнения" : "Download the 31-point quote sheet"} ↓
            </a>
            <small>{ru ? "CSV для Excel · Без регистрации" : "CSV for Excel · No sign-up"}</small>
          </div>
        )}
      </div>
      <div>
        <p>{text}</p>
        <p className={styles.example}>{example}</p>
        <div className={styles.actions}>
          <InquiryModal intent={market === "us" ? "technical" : "quote"} triggerClassName="small-btn primary"
            triggerLabel={action} title={action} product={label}
            initialSubject={ru || market === "us" ? action : destination + " · " + label} initialMessage={draft} />
          <a href={(ru ? "/ru" : "") + advisorHref(market)}>{ru ? "Сверить документы" : "Check market documents"} →</a>
        </div>
      </div>
    </section>
  );
}
