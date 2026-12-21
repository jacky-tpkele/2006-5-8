import { InquiryModal } from "@/components/InquiryModal";
import { advisorHref, marketRequests, type BuyerMarket } from "@/data/market-requests";
import styles from "./MarketBrief.module.css";

const copy = {
  us: {
    en: {
      title: "What should a US buyer check on a Wi-Fi breaker sample?",
      text: "Ask the manufacturer to show which functions work without the app. Compare a remote switch and a breaker with protective functions as separate items, even if their cases look alike.",
      example: "For a private label, match the radio module ID, firmware version and app listing to the sample you approved. Request a fresh review if any of these change.",
      action: "Request a US sample review",
      message: [
        "US delivery state and supply voltage / frequency", "Panel drawing or space available", "Required switching, protection and metering functions",
        "Samples and first order quantity", "Documents requested by our US importer",
        "Please quote the exact model. Include the nameplate, wireless module ID, firmware, US app link, offline functions and available evidence for this version."
      ],
    },
    ru: {
      title: "Как проверить образец автомата Wi-Fi для США?",
      text: "Попросите показать, какие функции работают без приложения. Сравнивайте дистанционный выключатель и автомат с защитой как разные позиции, даже если корпуса похожи.",
      example: "Для своей марки сверьте идентификатор радиомодуля, версию прошивки и приложение с утверждённым образцом. Запросите повторную проверку при их замене.",
      action: "Запросить проверку образца для США",
      message: [
        "Штат поставки, напряжение и частота", "Чертёж щита или свободное место", "Функции коммутации, защиты и учёта",
        "Количество образцов и объём партии", "Документы для импортёра в США",
        "Укажите цену и артикул. Нужны фото маркировки, код радиомодуля, версия прошивки, ссылка на приложение для США, функции без сети и документы на эту версию."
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
      </div>
      <div>
        <p>{text}</p>
        <p className={styles.example}>{example}</p>
        <div className={styles.actions}>
          <InquiryModal intent={market === "us" ? "technical" : "quote"} triggerClassName="small-btn primary"
            triggerLabel={action} title={action} product={label}
            initialSubject={ru ? action : destination + " · " + label} initialMessage={draft} />
          <a href={advisorHref(market)}>{ru ? "Сверить документы (EN)" : "Check market documents"} →</a>
        </div>
      </div>
    </section>
  );
}
