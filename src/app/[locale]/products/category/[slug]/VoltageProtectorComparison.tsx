import { CatalogueImage } from "@/components/CatalogueImage";
import { catalogueViews } from "@/data/catalogue-views";
import { InquiryModal } from "@/components/InquiryModal";
import type { Product } from "@/data/site";
import { Link } from "@/i18n/navigation";
import styles from "./VoltageProtectorComparison.module.css";

export const voltageOverview = {
  en: {
    title: "Voltage Protectors for Panels & Home Appliances",
    description: "Compare DIN rail and plug-in voltage protectors for overvoltage and undervoltage. Check display, energy metering and three-phase options or request a quote.",
    hero: "DIN rail and plug-in voltage protectors",
    intro: "Compare plug-in units for home appliances and DIN rail models for single-phase and three-phase panels. Choose by display, energy metering and reset options.",
    quote: "Please quote a voltage protector for the following application.\nPanel or appliance: \nSupply voltage and number of phases: \nLoad current: \nQuantity and destination country: ",
  },
  ru: {
    title: "Реле напряжения оптом — на DIN-рейку и в розетку",
    description: "Сравните реле напряжения для щита и бытовой техники по числу фаз, индикации и задержке включения. Запросите цену партии и срок поставки у TPKELE.",
    hero: "Реле напряжения на DIN-рейку и в розетку",
    intro: "Сравните розеточные модели для бытовой техники и реле для однофазных и трёхфазных щитов. Обратите внимание на индикацию, учёт энергии и повторное включение.",
    quote: "Прошу подобрать реле напряжения и указать цену партии, минимальный заказ и срок поставки.\nЭлектрощит или прибор: \nНапряжение сети и число фаз: \nТок нагрузки: \nКоличество: \nСтрана и город поставки: ",
  },
};

// Descriptions are specific to these catalogue entries, not the whole series.
const choices = [
  {
    slug: "pn2-va2",
    en: {
      use: "DIN rail panel",
      feature: "Two digital readouts show voltage and current. The reconnection delay is adjustable.",
      request: "Please quote this model and confirm the available current ratings and reset delay options.",
    },
    ru: {
      use: "Установка в щит на DIN-рейку",
      feature: "Два цифровых индикатора показывают напряжение и ток. Задержку повторного включения можно настроить.",
      request: "Прошу указать цену, доступные варианты по току и диапазон задержки повторного включения.",
    },
  },
  {
    slug: "czva1",
    en: {
      use: "Plug-in protection for one appliance",
      feature: "A digital LED display and adjustable voltage limits. Specify the plug and socket type for your market.",
      request: "Please quote this model and confirm the plug and socket version for my market.",
    },
    ru: {
      use: "Защита отдельного прибора через розетку",
      feature: "Цифровой светодиодный дисплей и регулируемые пороги напряжения. Уточните тип вилки и розетки.",
      request: "Прошу указать цену и подтвердить исполнение вилки и розетки для моей страны.",
    },
  },
  {
    slug: "pn2-vak",
    en: {
      use: "Panel with energy metering",
      feature: "A third readout shows cumulative energy in kWh alongside voltage and current.",
      request: "Please quote the version with a kWh display and send its metering specifications.",
    },
    ru: {
      use: "Щит с учётом электроэнергии",
      feature: "Помимо напряжения и тока, третий индикатор показывает суммарное потребление в кВт·ч.",
      request: "Прошу указать цену модели с индикацией кВт·ч и прислать характеристики функции учёта.",
    },
  },
  {
    slug: "stats-06",
    en: {
      use: "Three-phase monitoring",
      feature: "Shows voltage and current on each phase and detects phase loss in a three-phase, four-wire system.",
      request: "Please quote this three-phase model and confirm its phase monitoring functions.",
    },
    ru: {
      use: "Контроль трёхфазной сети",
      feature: "В трёхфазной четырёхпроводной сети показывает напряжение и ток по фазам и выявляет обрыв фазы.",
      request: "Прошу указать цену трёхфазной модели и подтвердить функции контроля фаз.",
    },
  },
];

export function VoltageProtectorComparison({ items, ru }: { items: Product[]; ru: boolean }) {
  const lang = ru ? "ru" : "en";
  return (
    <section className={`section ${styles.comparison}`} id="compare-models" aria-labelledby="comparison-heading">
      <div className={styles.heading}>
        <h2 className="category-grid-title" id="comparison-heading">
          {ru ? "Сравнение моделей по назначению" : "Compare models by application"}
        </h2>
        <a className={styles.link} href="#all-models">
          {ru ? "Все модели" : "All models"} ({items.length}) ↓
        </a>
      </div>
      <ul className={styles.rows}>
        {choices.map((choice) => {
          const model = items.find((item) => item.slug === choice.slug);
          if (!model) return null;
          const { use, feature, request } = choice[lang];
          const connection = choice.slug === "czva1"
            ? (ru ? "Тип вилки и розетки" : "Plug and socket type")
            : (ru ? "Число фаз" : "Number of phases");
          const details = ru
            ? `Напряжение и ток нагрузки: \n${connection}: \nКоличество и страна поставки: `
            : `Supply voltage and load current: \n${connection}: \nQuantity and destination country: `;
          const quoteTitle = ru ? `Запрос цены на ${model.shortName}` : `Request a quote for ${model.shortName}`;
          return (
            <li key={model.slug} className={styles.row}>
              <Link href={`/products/${model.slug}`} className={styles.model}>
                <span style={{ width: 58, height: 58, flexShrink: 0 }}><CatalogueImage view={catalogueViews(model.slug, model.image)[0]} alt="" /></span>
                <span>{model.shortName} →</span>
              </Link>
              <div>
                <h3>{use}</h3>
                <p>{feature}</p>
              </div>
              <InquiryModal
                product={model.name}
                intent="quote"
                title={ru ? "Запрос цены" : "Request a quote"}
                triggerLabel={ru ? "Узнать цену" : "Get a quote"}
                triggerAriaLabel={quoteTitle}
                triggerClassName={styles.quote}
                initialMessage={`${request}\n${details}`}
              />
            </li>
          );
        })}
      </ul>
      <div className={styles.resources}>
        <Link className={styles.link} href="/guides/voltage-protector-selection-guide">
          {ru ? "Руководство по выбору реле (англ.) →" : "Voltage protector selection guide →"}
        </Link>
        <Link className={styles.link} href="/voltage-protector-manufacturer">
          {ru ? "Оптовые поставки и производство под вашим брендом →" : "Wholesale orders and private label manufacturing →"}
        </Link>
      </div>
    </section>
  );
}

export function voltageQuestions(ru: boolean) {
  return [
    {
      q: ru ? "Чем отличаются розеточные модели для дома?" : "Which home voltage protector has a digital display?",
      a: ru ? (
        <>У <Link href="/products/czva1">CZVA1</Link> есть цифровой дисплей и регулируемые пороги напряжения.
          У <Link href="/products/czva2">CZVA2</Link> три индикатора состояния сети. Уточните тип вилки и розетки и укажите ток прибора при запросе цены.</>
      ) : (
        <>The plug-in <Link href="/products/czva1">CZVA1</Link> has a digital LED display and adjustable voltage limits.
          The <Link href="/products/czva2">CZVA2</Link> uses three status lights for normal, low and high voltage. Include the plug type and appliance rating in your enquiry.</>
      ),
    },
    {
      q: ru ? "Как работает автоматическое повторное включение?" : "How does automatic reconnection work?",
      a: ru
        ? "Реле отключает нагрузку при выходе напряжения за заданные пределы. Когда напряжение возвращается в рабочий диапазон, реле выдерживает паузу перед повторным включением. У PN2-VA2 задержка регулируется, у CZVA2 она фиксированная."
        : "A self-resetting protector disconnects the load when the supply moves outside the voltage limits. Once voltage returns to the recovery range, the unit waits before reconnecting. The PN2-VA2 has an adjustable delay and the CZVA2 has a fixed delay.",
    },
    {
      q: ru ? "Чем контроль трёх фаз отличается от переключения вводов?" : "Is three-phase monitoring the same as switching between three inputs?",
      a: ru ? (
        <><Link href="/products/stats-06">STATS-06</Link> контролирует напряжение и ток по трём фазам.
          Модель <Link href="/products/stats-04">STATS-04</Link> переключает питание между тремя вводами по приоритету.
          Для сравнения систем переключения см. <Link href="/products/ats">устройства АВР</Link>.</>
      ) : (
        <><Link href="/products/stats-06">STATS-06</Link> monitors voltage and current on all three phases.
          The <Link href="/products/stats-04">STATS-04</Link> switches between three inputs in priority order.
          For source switching, compare <Link href="/products/ats">automatic transfer switches</Link>.</>
      ),
    },
    {
      q: ru ? "Чем реле напряжения отличается от автоматического выключателя и УЗИП?" : "How do voltage protectors, MCBs and surge protectors differ?",
      a: ru ? (
        <>Реле напряжения реагирует на повышение или понижение напряжения сети.
          <Link href="/products/ac-mcb"> Модульный автоматический выключатель</Link> защищает от сверхтоков.
          <Link href="/products/ac-spd"> УЗИП</Link> ограничивает импульсные перенапряжения.</>
      ) : (
        <>A voltage protector monitors the supply for overvoltage and undervoltage.
          An <Link href="/products/ac-mcb">AC miniature circuit breaker</Link> provides overcurrent protection.
          A <Link href="/products/ac-spd">surge protective device</Link> limits transient overvoltages.</>
      ),
    },
  ];
}
