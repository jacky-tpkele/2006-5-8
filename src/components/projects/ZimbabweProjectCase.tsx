import { Link } from '@/i18n/navigation';
import {
  procurementEquipment as procurementEquipmentEn, procurementEquipmentRu,
  productMatches as productMatchesEn, productMatchesRu,
  equipmentCategoriesRu, getZimbabweProject,
} from '@/lib/projects';
import SystemArchitecture from './SystemArchitecture';
import styles from './projects.module.css';

const engineeringChecksEn = [
  ['PV string voltage', 'The procurement lists 600W / 55V modules but does not state final string count or maximum PV array voltage. Confirm string Voc and inverter DC input limits before selecting the DC breaker and DC SPD.'],
  ['AC system voltage & phase', 'The project includes both single-phase and three-phase inverter systems. Confirm the actual AC voltage and neutral arrangement for each protection and transfer circuit.'],
  ['Breaking capacity', 'The buyer specifies 63A breakers, but the required short-circuit breaking capacity is not stated in the supplied pages. Verify it against the prospective short-circuit current at each installation point.'],
  ['SPD coordination', 'Confirm DC Uoc, AC system voltage, earthing arrangement and the wider lightning / surge-protection design before selecting SPD type and ratings.'],
  ['Automatic transfer logic', 'The specification asks for automatic single- and three-phase changeover compatible with inverter output. Confirm source pair, pole count, neutral switching, transfer logic and inverter-generator / grid behaviour.'],
  ['AVS function', 'The procurement names Digital DIN AVS devices but the supplied pages do not define trip thresholds, delay logic or complete functional requirements. Match only after those details are confirmed.'],
];

const relatedGuidesEn = [
  ['/guides/solar-pv-protection-system-guide#distribution-box-rfq', 'Distribution box RFQ', 'Separate the battery and inverter output panels'],
  ['/guides/pv-combiner-box-guide#combiner-box-rfq', 'PV combiner quote', 'Identify string inputs and output groups'],
  ['/resources', 'Technical Resources', 'Technical guides and standards'],
  ['/resources/application-solutions', 'Application Solutions', 'Solar PV and power distribution solutions'],
  ['/products/dc-mcb', 'DC MCB Products', 'DC circuit breaker selection'],
  ['/products/ats', 'Automatic Transfer Switch', 'ATS product families'],
];

const engineeringChecksRu = [
  ['Напряжение цепочки фотомодулей', 'В документации указаны модули на 600 Вт и 55 В. Окончательное число цепочек и максимальное напряжение массива не приведены. До выбора автомата и УЗИП постоянного тока уточните напряжение холостого хода цепочки (Voc) и предельные параметры входа инвертора.'],
  ['Напряжение и число фаз сети переменного тока', 'Проект включает однофазные и трёхфазные инверторные системы. Для каждой цепи защиты и переключения проверьте фактическое напряжение переменного тока и схему нейтрали.'],
  ['Отключающая способность', 'Заказчик указал автоматы на 63 А. Требуемая отключающая способность при коротком замыкании в имеющихся материалах не приведена. Сверьте её с ожидаемым током короткого замыкания в каждой точке установки.'],
  ['Согласование УЗИП', 'До выбора типа и номиналов УЗИП уточните напряжение холостого хода на стороне постоянного тока (Uoc), напряжение сети переменного тока, схему заземления и общие решения по молниезащите и защите от перенапряжений.'],
  ['Логика АВР', 'Спецификация требует однофазного и трёхфазного автоматического переключения, совместимого с выходом инвертора. Уточните пару источников, число полюсов, коммутацию нейтрали, логику переключения и взаимодействие инвертора с генератором или сетью.'],
  ['Функции AVS', 'В закупке указаны цифровые устройства AVS на DIN-рейку. В имеющихся материалах отсутствуют пороги срабатывания, логика задержек и полные функциональные требования. Подбирайте модель после уточнения этих данных.'],
];

const relatedGuidesRu = [
  ['/guides/solar-pv-protection-system-guide#distribution-box-rfq', 'Запрос цены на распределительный щит', 'Разделите щиты батарей и щиты на выходе инверторов'],
  ['/guides/pv-combiner-box-guide#combiner-box-rfq', 'Цена объединительного щита', 'Укажите входящие цепочки и группы выходов'],
  ['/resources', 'Технические материалы', 'Руководства и стандарты'],
  ['/resources/application-solutions', 'Решения по применению', 'Солнечные установки и распределение электроэнергии'],
  ['/products/dc-mcb', 'Модульные автоматы постоянного тока', 'Выбор автоматического выключателя постоянного тока'],
  ['/products/ats', 'Устройства автоматического ввода резерва', 'Серии АВР'],
];

export default function ZimbabweProjectCase({ locale = 'en' }: { locale?: string }) {
  const ru = locale === 'ru';
  const zimbabweProject = getZimbabweProject(locale);
  const procurementEquipment = ru ? procurementEquipmentRu : procurementEquipmentEn;
  const productMatches = ru ? productMatchesRu : productMatchesEn;
  const engineeringChecks = ru ? engineeringChecksRu : engineeringChecksEn;
  const relatedGuides = ru ? relatedGuidesRu : relatedGuidesEn;
  return (
    <main className={styles.page} lang={locale}>
      <section className={styles.projectHero}>
        <div className={`${styles.container} ${styles.projectHeroInner}`}>
          <nav className={styles.breadcrumbsLight} aria-label={ru ? 'Навигация' : 'Breadcrumb'}><Link href="/">{ru ? "Главная" : "Home"}</Link><span>/</span><Link href="/projects">{ru ? 'Проекты' : 'Projects'}</Link><span>/</span><span>{zimbabweProject.country} · SIRDC 19/2026</span></nav>
          <span className={styles.eyebrowLight}>{ru ? "ЗИМБАБВЕ · ТРЕБОВАНИЯ ЗАКУПКИ" : "ZIMBABWE · PROCUREMENT REQUIREMENTS"}</span>
          <h1>{zimbabweProject.displayTitle}</h1>
          <p className={styles.officialTitle}>{zimbabweProject.officialTitle}</p>
          <p className={styles.projectLead}>{ru ? "Заказчик запросил фотомодули, инверторы, батареи и устройства электрической защиты. Имеющиеся документы подтверждают только условия тендера. Сведений о присуждении контракта, поставке и монтаже нет." : "The buyer requested PV modules, inverters, batteries and electrical protection. The available documents establish the tender requirements only. Contract award, delivery and installation remain unverified."}</p>
          <div className={styles.heroFacts}>
            <div><span>{ru ? "Страна" : "Country"}</span><strong>{zimbabweProject.country}</strong></div>
            <div><span>{ru ? "Номер закупки" : "Reference"}</span><strong>SIRDC 19/2026</strong></div>
            <div><span>{ru ? 'Система' : 'System'}</span><strong>{ru ? "Солнечная станция и накопитель" : "Solar PV + BESS"}</strong></div>
            <div><span>{ru ? 'Источник' : 'Source'}</span><strong>{ru ? "Спецификация заказчика" : "Buyer specification"}</strong></div>
          </div>
          <div className={styles.heroActions} lang={ru ? 'ru' : 'en'}>
            <a href="#equipment" className={styles.primaryButton}>{ru ? 'Состав закупки' : 'Review the equipment list'}</a>
            <a href="#support" className={styles.secondaryButtonLight}>{ru ? 'Отправить спецификацию' : 'Send your own specification'}</a>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <div className={styles.articleLayout}>
          <aside className={styles.toc}>
            <div className={styles.tocInner}>
              <span>{ru ? "СОДЕРЖАНИЕ" : "ON THIS PAGE"}</span>
              <a href="#overview">{ru ? "Обзор закупки" : "Project overview"}</a>
              <a href="#equipment">{ru ? "Основное оборудование" : "Key equipment"}</a>
              <a href="#architecture">{ru ? "Структура системы" : "System architecture"}</a>
              <a href="#tpkele-scope">{ru ? "Подбор продукции TPKELE" : "TPKELE product fit"}</a>
              <a href="#boundaries">{ru ? "Состав поставки" : "Scope boundaries"}</a>
              <a href="#engineering">{ru ? "Техническая проверка" : "Engineering checks"}</a>
              <a href="#guides">{ru ? "Полезные материалы" : "Related resources"}</a>
              <a href="#support">{ru ? "Помощь с проектом" : "Project support"}</a>
            </div>
          </aside>

          <article className={styles.article}>
            <section id="overview">
              <span className={styles.eyebrow}>{ru ? "ОБЗОР ЗАКУПКИ" : "PROJECT OVERVIEW"}</span>
              <h2>{ru ? "Как читать спецификацию оборудования SIRDC" : "How to read the SIRDC equipment schedule"}</h2>
              <p>{ru ? "В задании указаны трёхфазный и однофазный гибридные инверторы и однофазный автономный инвертор. Также требуются защита цепей постоянного и переменного тока, автоматическое переключение, распределительные щиты и монтажные принадлежности." : "The brief lists a three-phase hybrid inverter, a single-phase hybrid inverter and a single-phase off-grid inverter. It also calls for DC and AC protection, automatic changeover, distribution boards and installation accessories."}</p>
              <p>{ru ? "До запроса цены отметьте, к какому инвертору и какой цепи относится каждый автомат или переключатель. В спецификации автоматы на 63 А указаны по обе стороны инвертора. Выделите аппараты переменного и постоянного тока в отдельные строки и укажите напряжение в каждой точке." : "Before requesting a quote, mark the inverter and circuit served by each breaker or transfer switch. A 63 A breaker appears on both sides of the inverter in the schedule. Give the AC and DC devices separate lines and identify the voltage at each position."}</p>
              <div className={styles.sourceStrip}><strong>{ru ? "Источник данных" : "Source basis"}</strong><span>{ru ? "Предоставленные заказчиком типовая тендерная документация, техническая спецификация и таблица соответствия по закупке SIRDC 19/2026. Количество изделий в обзоре не приводится." : "Buyer-provided Standard Bidding Document, Technical Specification and Compliance Sheet, SIRDC 19/2026. This summary omits order quantities."}</span></div>
            </section>

            <section id="equipment">
              <span className={styles.eyebrow}>{ru ? "ОСНОВНОЕ ОБОРУДОВАНИЕ ЗАКУПКИ" : "KEY EQUIPMENT IN THE PROCUREMENT"}</span>
              <h2>{ru ? "Оборудование и комплектующие для солнечной станции по спецификации заказчика" : "Solar equipment and accessories in the buyer’s specification"}</h2>
              <p>{ru ? "Ниже приведены номиналы, запрошенные заказчиком. Для проверки расхождений попросите указать изготовителя и модель в каждой строке предложения." : "Ratings below describe the buyer’s request. Ask for the proposed manufacturer and model on each quotation line so any differences can be reviewed."}</p>
              <div className={styles.equipmentGrid}>
                {procurementEquipment.map((item) => (
                  <div className={styles.equipmentCard} key={item.title}>
                    <span className={styles.categoryLabel}>{ru ? equipmentCategoriesRu[item.category] : item.category}</span>
                    <h3>{item.title}</h3>
                    <strong>{item.spec}</strong>
                    {item.note ? <p>{item.note}</p> : null}
                  </div>
                ))}
              </div>
            </section>

            <section id="architecture">
              <span className={styles.eyebrow}>{ru ? "СТРУКТУРА СИСТЕМЫ" : "PROJECT SYSTEM ARCHITECTURE"}</span>
              <h2>{ru ? "Какие функции защиты и переключения уточнить" : "Protection and changeover functions to identify"}</h2>
              <p>{ru ? "В обзоре запрошенное оборудование сгруппировано по функциям. Для окончательного решения по подключению оборудования заказчика нужна отдельная однолинейная схема." : "This overview groups the requested equipment by function. The buyer’s final wiring arrangement still requires a separate single-line diagram."}</p>
              <SystemArchitecture ru={ru} />
            </section>

            <section id="tpkele-scope">
              <span className={styles.eyebrow}>{ru ? "ПОДБОР ПРОДУКЦИИ TPKELE" : "TPKELE PRODUCT FIT"}</span>
              <h2>{ru ? "Сопоставление требуемых функций с сериями из каталога" : "Compare the requested functions with catalog families"}</h2>
              <p>{ru ? "По ссылкам ниже можно сравнить серии продукции. Перед включением конкретных моделей в предложение сверьте их со схемой и тендерными требованиями." : "The links below open product families for comparison. Confirm individual models against the drawing and tender requirements before including them in an offer."}</p>
              <div className={styles.productMatchGrid}>
                {productMatches.map((item) => (
                  <Link href={item.href} className={styles.productMatchCard} key={item.name}>
                    <div className={styles.productMatchBody}>
                      <span className={item.fit === 'direct-family-fit' ? styles.fitDirect : styles.fitConfirm}>{item.fit === 'direct-family-fit'
                        ? (ru ? 'ПОДХОДЯЩАЯ СЕРИЯ' : 'PRODUCT FAMILY FIT')
                        : (ru ? 'НУЖНА ТЕХНИЧЕСКАЯ ПРОВЕРКА' : 'TECHNICAL CONFIRMATION')}</span>
                      <h3>{item.name}</h3>
                      <div className={styles.procurementLine}><span>{ru ? "Требование заказчика" : "Buyer requirement"}</span><strong>{item.procurementRequirement}</strong></div>
                      <p>{item.role}</p>
                      <span className={styles.textLink}>{ru ? "Смотреть серию TPKELE →" : "View TPKELE product family →"}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section id="boundaries">
              <span className={styles.eyebrow}>{ru ? "СОСТАВ ПОСТАВКИ" : "PROJECT SCOPE BOUNDARIES"}</span>
              <h2>{ru ? "По каким позициям запросить цену у поставщика?" : "Which items should the supplier price?"}</h2>
              <div className={styles.boundaryGrid}>
                <div className={styles.boundaryCardPrimary}>
                  <h3>{ru ? "Проверка защиты и коммутации" : "Protection and switching to review"}</h3>
                  <p>{ru ? "Модульные автоматы и УЗИП постоянного и переменного тока, серии устройств АВР и возможность подбора AVS для защиты по напряжению." : "DC MCB, DC SPD, AC MCB, AC SPD, automatic transfer switch families and possible AVS / voltage-protection matching."}</p>
                </div>
                <div className={styles.boundaryCard}>
                  <h3>{ru ? "Другие позиции закупки" : "Other procurement items"}</h3>
                  <p>{ru ? "Фотомодули, инверторы, литиевые батареи, предохранитель батареи с держателем, шина, распределительные щиты, монтажные рейки, кабели для фотомодулей и батарей, кабельные короба, трубы и крепёж." : "Solar modules, inverters, lithium batteries, battery fuse / holder, busbar, distribution boards, mounting rails, solar and battery cables, trunking, conduit and installation hardware."}</p>
                </div>
              </div>
              <p className={styles.microNote}>{ru ? "Попросите каждого участника тендера отметить в общей спецификации поставляемые позиции, исключения и предлагаемые замены." : "Ask each bidder to list supplied items, exclusions and proposed substitutes against the same equipment schedule."}</p>
            </section>

            <section id="engineering">
              <span className={styles.eyebrow}>{ru ? "ПЕРЕД ОКОНЧАТЕЛЬНЫМ ВЫБОРОМ МОДЕЛИ" : "BEFORE FINAL MODEL SELECTION"}</span>
              <h2>{ru ? "Шесть вопросов, которые нужно уточнить до заказа" : "Six questions to resolve before ordering"}</h2>
              <div className={styles.checkGrid}>{engineeringChecks.map(([title, copy]) => <div className={styles.checkCard} key={title}><span>✓</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div>
            </section>

            <section id="guides">
              <span className={styles.eyebrow}>{ru ? "ПОЛЕЗНЫЕ МАТЕРИАЛЫ" : "RELATED RESOURCES"}</span>
              <h2>{ru ? "Подготовка спецификаций аппаратов и щитов" : "Prepare the device and panel schedules"}</h2>
              <div className={styles.linkGrid}>{relatedGuides.map(([href, title, copy]) => <Link href={href} key={href}><strong>{title}</strong><p>{copy}</p><span>{ru ? "Подробнее →" : "Learn more →"}</span></Link>)}</div>
            </section>

            <section id="support" className={styles.projectSupport}>
              <span className={styles.eyebrow}>{ru ? "ПОМОЩЬ С ПРОЕКТОМ" : "PROJECT SUPPORT"}</span>
              <h2>{ru ? "Планируете похожую солнечную станцию с накопителем энергии?" : "Working on a Similar Solar PV + Battery Storage Project?"}</h2>
              <p>{ru ? "Пришлите перечень оборудования для вашего проекта. Укажите количество, напряжения питания, требуемую защиту и страну поставки. Отметьте предлагаемые замены для отдельного рассмотрения." : "Send your own equipment list with the quantities, supply voltages, required protection and delivery country. Mark any proposed substitutions for separate review."}</p>
              <div className={styles.supportActions} lang={ru ? 'ru' : 'en'}>
                <Link className={styles.primaryButton} href="/resources/buyer-support#upload">{ru ? 'Прикрепить спецификацию' : 'Attach your specification'}</Link>
                <Link className={styles.outlineButton} href="/contact">{ru ? 'Задать вопрос' : 'Send requirements without files'}</Link>
                <Link className={styles.outlineButton} href="/products">{ru ? 'Каталог' : 'Browse products'}</Link>
                <Link className={styles.outlineButton} href="/products/distribution-boxes/configurator?type=dc&item=dc-mcb">{ru ? 'Собрать щит DC' : 'Configure a DC box'} →</Link>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
