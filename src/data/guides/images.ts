// Crops are percentages of the original square catalogue image, measured
// from the top left. The original assets and printed markings stay intact.
export type Photo = {
  src: string;
  alt: string;
  crop?: [left: number, top: number, width: number, height: number];
  wide?: boolean;
};
type GuideVisual = {
  cover: Photo;
  label: string;
  href: string;
  section: string;
  detail: Photo;
  heading: string;
  notes: [string, string][];
  link: string;
  action: string;
};

const gallery = "/assets/products/gallery/";
const smart = "/images/blog/smart-circuit-breaker-vs-traditional-breaker/";
const ac = "/assets/navigation/mcb.webp";
const dc = gallery + "dc-mcb-3p-1.webp";
const project = "/projects/mongolia-ulaanbaatar-battery-storage";
const drawing = "/assets/projects/mongolia-layout-1.webp";
const support = "/resources/buyer-support#upload";

export const guideVisuals: Record<string, GuideVisual> = {
  "ac-mcb-selection-guide": {
    cover: { src: ac, alt: "TPKELE DZ47N-63 two-pole AC MCB with linked green handles" },
    label: "AC MCB · 2P", href: "/products/ac-mcb-2p", section: "selection-overview",
    detail: { src: ac, crop: [26, 19, 48, 35], alt: "DZ47N-63 and C32 printed above the two linked handles" },
    heading: "Read the front label",
    notes: [
      ["DZ47N-63", "Use the series reference to request the matching datasheet."],
      ["C32", "The C curve is the same as in the C16 example above. This breaker is rated 32 A."],
      ["Two poles", "The paired handles and the printed diagram help identify the version shown."],
    ],
    link: "/products/ac-mcb-2p", action: "View the two-pole model",
  },
  "dc-mcb-selection-guide": {
    cover: { src: dc, crop: [17, 22, 66, 72], alt: "Three-pole TPKELE DC breaker with linked handles and six terminal screws" },
    label: "DC MCB · 3P", href: "/products/dc-mcb-3p", section: "dc-mcb-vs-mccb",
    detail: { src: gallery + "dc-mccb-3.webp", alt: "Moulded case DC breaker with its front label, lever and terminal recesses" },
    heading: "Comparing a DC MCCB",
    notes: [
      ["Case and terminals", "Ask for an outline drawing and check terminal space against the panel layout."],
      ["Rating plate", "Match the full reference to the DC ratings and pole diagram for the proposed circuit."],
    ],
    link: "/products/dc-mccb", action: "Review the DC MCCB series",
  },
  "dc-spd-selection-guide": {
    cover: { src: gallery + "dc-spd-2p-1.webp", alt: "Two green DC SPD modules with DC+ and DC− markings" },
    label: "DC SPD · 2P", href: "/products/dc-spd-2p", section: "application-match",
    detail: { src: gallery + "ac-spd-4p-4.webp", alt: "AC SPD with four modules marked L1, L2, L3 and N" },
    heading: "How the AC model differs",
    notes: [
      ["Terminal markings", "This four-pole AC unit is marked L1, L2, L3 and N. The PV model above carries DC polarity markings."],
      ["Replacement request", "Include the base and module references. A matching colour alone cannot establish compatibility."],
    ],
    link: "/products/category/spd/ac-spd#replacement", action: "Check an AC replacement",
  },
  "ats-selection-guide": {
    cover: { src: gallery + "ats-w2r-2p-1.webp", crop: [6, 13, 88, 82], alt: "W2R two-pole transfer switch showing the orange selector and two sources" },
    label: "W2R ATS · 2P", href: "/products/ats-w2r-2p", section: "what-is-it",
    detail: { src: gallery + "ats-w2r-4p-1.webp", crop: [1, 14, 98, 77], alt: "W2R four-pole transfer switch marked R, S, T and N" },
    heading: "Check the pole arrangement",
    notes: [
      ["Four-pole example", "The front carries R, S, T and N markings. Request a drawing for the exact version."],
      ["Source A and source B", "Match the source names and transfer sequence to the approved project diagram."],
    ],
    link: "/products/ats-w2r-4p", action: "View the W2R four-pole model",
  },
  "voltage-protector-selection-guide": {
    cover: { src: gallery + "pn2-va2-1.webp", crop: [51, 5, 43, 89], alt: "PN2-VA2 overvoltage and undervoltage protector with two digital readouts" },
    label: "PN2-VA2", href: "/products/pn2-va2", section: "single-phase-vs-three-phase",
    detail: { src: gallery + "stats-06-1.webp", crop: [8, 10, 74, 77], alt: "STATS-06 display with N, L1, L2 and L3 markings" },
    heading: "A three-phase example",
    notes: [
      ["Three display columns", "Check how the device reports each phase and what happens when a phase is missing."],
      ["Reset behaviour", "Ask which reset modes and time delays are available on the quoted model."],
    ],
    link: "/products/stats-06", action: "Explore STATS-06",
  },
  "din-rail-energy-meter-guide": {
    cover: { src: "/assets/navigation/energy-meter.webp", alt: "Single-phase DDS662 DIN rail meter with a blue kWh display" },
    label: "DDS series · kWh", href: "/products/dds-series-energy-meter", section: "application-match",
    detail: { src: gallery + "ddr-meter-1.webp", alt: "DDR panel instruments with different voltage, current and frequency displays", wide: true },
    heading: "Check what the display measures",
    notes: [
      ["V, A and Hz", "The DDR examples show individual electrical quantities. Ask for the exact display combination."],
      ["kWh", "For accumulated energy, specify the register, reading method and accuracy evidence you need."],
    ],
    link: "/products/ddr-din-rail-meter", action: "View DDR display options",
  },
  "pv-combiner-box-guide": {
    cover: { src: "/assets/enclosures/enclosure-ms-mf.webp", alt: "Examples of empty MS and MF enclosures in different sizes", wide: true },
    label: "Empty enclosures · MS / MF", href: "/products/enclosures", section: "application-match",
    detail: { src: gallery + "dc-spd-2p-1.webp", alt: "Two-pole DC surge protective device as an example of a rail component" },
    heading: "Allow space for the components",
    notes: [
      ["Enclosure scope", "The cover shows empty housings. Ask the supplier to confirm the required enclosure rating and intended location."],
      ["Equipment list", "List each device, including any DC SPD shown on the approved drawing. Request a layout with cable entry and service space."],
    ],
    link: "/products/distribution-boxes/configurator?type=dc", action: "Build a DC box request",
  },
  "solar-pv-protection-system-guide": {
    cover: { src: gallery + "dc-mccb-1.webp", alt: "Moulded case breaker from the PVM3 series, an example of a battery-side component" },
    label: "DC MCCB · PVM3", href: "/products/dc-mccb", section: "application-match",
    detail: { src: drawing, alt: "Mongolia battery storage project equipment layout with cabinet positions and cable routes", wide: true },
    heading: "Ulaanbaatar project drawing",
    notes: [
      ["Cabinet positions", "The project layout shows how the equipment was arranged. Use your own drawing to confirm distances and cable routes."],
      ["Order scope", "Check which DC and AC boxes are included per inverter before comparing quotations."],
    ],
    link: project, action: "Open the Mongolia project",
  },
  "wifi-circuit-breaker-buying-guide": {
    cover: { src: smart + "wifi-smart-switch.webp", alt: "Two-pole Wi-Fi device showing the front controls and Wi-Fi indicator" },
    label: "Smart Wi-Fi · 2P", href: "/products/wifi-smart-mcb-2p", section: "metering-checks",
    detail: { src: smart + "wifi-metering-voltage-current-protection.webp", alt: "Compact Wi-Fi model with W, V, A and energy markings" },
    heading: "Look for the metering functions",
    notes: [
      ["Power and energy", "Check whether the app displays current power in watts and accumulated energy in kilowatt-hours."],
      ["Sample review", "Request a dated screen from the quoted version and confirm how the energy register resets."],
    ],
    link: "/products/wifi-smart-mcb-1p", action: "View the compact Wi-Fi model",
  },
  "rccb-rcbo-selection-guide": {
    cover: { src: "/assets/navigation/rcbo.webp", alt: "Compact 1P+N RCBO with an orange test button and a black handle" },
    label: "RCBO · 1P+N", href: "/products/1pn-rcbo", section: "what-is-it",
    detail: { src: "/images/blog/rcbo-australia-new-zealand/rcbo-rear-wiring-diagram-as-nzs-61009-1.webp", alt: "Printed connection diagram on the side of the RCBO" },
    heading: "Check both sides of the RCBO",
    notes: [
      ["Front", "Record the model, curve, rated current and residual current marking separately."],
      ["Side", "Include the printed diagram in a replacement inquiry. Confirm the exact model documentation with the supplier."],
    ],
    link: "/products/1pn-rcbo", action: "Compare RCBO variants",
  },
  "dc-isolator-selection-guide": {
    cover: { src: "/assets/enclosures/enclosure-ms-mf.webp", alt: "Empty MS and MF enclosures for layout planning. No isolator is shown.", wide: true },
    label: "Empty enclosures · layout examples", href: "/products/enclosures", section: "application-match",
    detail: { src: drawing, alt: "Equipment layout from the Ulaanbaatar storage project, shown as a drawing example", wide: true },
    heading: "What to mark on a project drawing",
    notes: [
      ["Equipment layout", "This storage project drawing illustrates the format. It does not specify an isolator."],
      ["Your project", "Identify the intended disconnect location and include the circuit diagram and switching duty with the request."],
    ],
    link: support, action: "Attach a project drawing",
  },
};

type LocalizedVisual = Pick<GuideVisual, "heading" | "notes" | "label" | "action"> & {
  coverAlt: string;
  detailAlt: string;
};

const labelsRu: Record<string, LocalizedVisual> = {
  "ac-mcb-selection-guide": {
    coverAlt: "Двухполюсный автомат переменного тока TPKELE DZ47N-63 с соединёнными зелёными рукоятками",
    label: "Автомат переменного тока · 2P",
    detailAlt: "Маркировка DZ47N-63 и C32 над двумя соединёнными рукоятками",
    heading: "Маркировка на лицевой панели",
    notes: [
      ["DZ47N-63", "По обозначению серии запросите соответствующий паспорт."],
      ["C32", "Характеристика C та же, что и в примере C16 выше. Номинальный ток этого автомата — 32 А."],
      ["Два полюса", "Соединённые рукоятки и напечатанная схема помогают определить исполнение."],
    ],
    action: "Открыть двухполюсную модель",
  },
  "dc-mcb-selection-guide": {
    coverAlt: "Трёхполюсный автомат постоянного тока TPKELE с соединёнными рукоятками и шестью винтами клемм",
    label: "Автомат постоянного тока · 3P",
    detailAlt: "Автомат постоянного тока в литом корпусе с маркировкой, рычагом и углублениями для клемм",
    heading: "Сравнение автоматов постоянного тока в литом корпусе",
    notes: [
      ["Корпус и клеммы", "Запросите габаритный чертёж и сверьте место для клемм с компоновкой щита."],
      ["Паспортная табличка", "Сверьте полное обозначение с параметрами постоянного тока и схемой полюсов для выбранной цепи."],
    ],
    action: "Изучить серию DC MCCB",
  },
  "dc-spd-selection-guide": {
    coverAlt: "Два зелёных модуля УЗИП постоянного тока с маркировкой DC+ и DC−",
    label: "УЗИП постоянного тока · 2P",
    detailAlt: "УЗИП переменного тока с четырьмя модулями с обозначениями L1, L2, L3 и N",
    heading: "Чем отличается модель переменного тока",
    notes: [
      ["Маркировка клемм", "На этом четырёхполюсном устройстве переменного тока указаны L1, L2, L3 и N. На показанной выше модели для фотомодулей обозначена полярность постоянного тока."],
      ["Запрос на замену", "Укажите обозначения основания и модуля. Одного совпадения цвета для подтверждения совместимости недостаточно."],
    ],
    action: "Подобрать замену для сети переменного тока",
  },
  "ats-selection-guide": {
    coverAlt: "Двухполюсное устройство АВР W2R с оранжевым переключателем и обозначениями двух источников",
    label: "АВР W2R · 2P",
    detailAlt: "Четырёхполюсное устройство АВР W2R с маркировкой R, S, T и N",
    heading: "Проверка схемы полюсов",
    notes: [
      ["Четырёхполюсное исполнение", "На лицевой панели обозначены R, S, T и N. Запросите чертёж конкретного исполнения."],
      ["Источники A и B", "Сверьте обозначения источников и порядок переключения с утверждённой схемой проекта."],
    ],
    action: "Открыть четырёхполюсную модель W2R",
  },
  "voltage-protector-selection-guide": {
    coverAlt: "Устройство защиты от повышения и понижения напряжения PN2-VA2 с двумя цифровыми индикаторами",
    label: "PN2-VA2",
    detailAlt: "Дисплей STATS-06 с маркировкой N, L1, L2 и L3",
    heading: "Пример для трёхфазной сети",
    notes: [
      ["Три столбца индикации", "Проверьте, как отображаются данные каждой фазы и что происходит при обрыве фазы."],
      ["Возврат после срабатывания", "Уточните доступные для предложенной модели способы возврата и задержки."],
    ],
    action: "Подробнее о STATS-06",
  },
  "din-rail-energy-meter-guide": {
    coverAlt: "Однофазный счётчик DDS662 на DIN-рейку с синим дисплеем и показаниями в кВт·ч",
    label: "Серия DDS · кВт·ч",
    detailAlt: "Щитовые приборы DDR с разными вариантами индикации напряжения, тока и частоты",
    heading: "Какие величины выводятся на дисплей",
    notes: [
      ["В, А и Гц", "Приборы DDR на фото показывают отдельные электрические величины. Запросите точное сочетание показаний."],
      ["кВт·ч", "Для накопленного потребления укажите регистр, способ считывания и необходимые документы о точности."],
    ],
    action: "Варианты индикации DDR",
  },
  "pv-combiner-box-guide": {
    coverAlt: "Пустые корпуса MS и MF разных размеров",
    label: "Пустые корпуса · MS и MF",
    detailAlt: "Двухполюсный УЗИП постоянного тока как пример аппарата для монтажа на рейку",
    heading: "Место для компонентов",
    notes: [
      ["Комплектация корпуса", "На обложке показаны пустые корпуса. Попросите поставщика подтвердить требуемую степень защиты корпуса и место установки."],
      ["Список оборудования", "Перечислите все устройства, включая УЗИП постоянного тока на утверждённой схеме. Запросите компоновку с кабельными вводами и местом для обслуживания."],
    ],
    action: "Запрос на щит постоянного тока",
  },
  "solar-pv-protection-system-guide": {
    coverAlt: "Автомат серии PVM3 в литом корпусе как пример аппарата со стороны батареи",
    label: "Автомат в литом корпусе · PVM3",
    detailAlt: "Компоновка оборудования накопителя в Монголии с расположением шкафов и кабельными трассами",
    heading: "Чертёж проекта в Улан-Баторе",
    notes: [
      ["Расположение шкафов", "На плане показана компоновка оборудования проекта. Расстояния и кабельные трассы уточняйте по собственному чертежу."],
      ["Состав заказа", "Перед сравнением цен проверьте, какие щиты постоянного и переменного тока включены для каждого инвертора."],
    ],
    action: "Открыть проект в Монголии",
  },
  "wifi-circuit-breaker-buying-guide": {
    coverAlt: "Двухполюсное устройство с Wi-Fi, элементами управления на лицевой панели и индикатором Wi-Fi",
    label: "Умный автомат с Wi-Fi · 2P",
    detailAlt: "Компактная модель с Wi-Fi, обозначениями W, V, A и индикацией энергии",
    heading: "Проверка функций учёта",
    notes: [
      ["Мощность и энергия", "Проверьте, отображает ли приложение текущую мощность в ваттах и накопленное потребление в киловатт-часах."],
      ["Проверка образца", "Запросите снимок экрана с датой для предложенного исполнения и уточните, как сбрасываются показания энергии."],
    ],
    action: "Открыть компактную модель с Wi-Fi",
  },
  "rccb-rcbo-selection-guide": {
    coverAlt: "Компактный дифавтомат 1P+N с оранжевой кнопкой проверки и чёрной рукояткой",
    label: "Дифавтомат · 1P+N",
    detailAlt: "Схема подключения на боковой стороне дифавтомата",
    heading: "Проверка дифавтомата с двух сторон",
    notes: [
      ["Лицевая сторона", "Отдельно запишите модель, характеристику срабатывания, номинальный и дифференциальный ток."],
      ["Боковая сторона", "Приложите напечатанную схему к запросу на замену. Уточните у поставщика документацию для конкретной модели."],
    ],
    action: "Сравнить исполнения дифавтоматов",
  },
  "dc-isolator-selection-guide": {
    coverAlt: "Пустые корпуса MS и MF для планирования компоновки. Разъединитель на фото не показан.",
    label: "Пустые корпуса · примеры компоновки",
    detailAlt: "Пример чертежа с компоновкой оборудования проекта накопления энергии в Улан-Баторе",
    heading: "Что обозначить на чертеже проекта",
    notes: [
      ["Компоновка оборудования", "Этот чертёж проекта накопителя показывает формат документа. Разъединитель в нём не указан."],
      ["Ваш проект", "Отметьте предполагаемое место разъединения и приложите к запросу схему цепи и требования к коммутации."],
    ],
    action: "Приложить чертёж проекта",
  },
};

export function getGuideVisual(slug: string, ru = false): GuideVisual {
  const visual = guideVisuals[slug];
  if (!ru || !visual || !labelsRu[slug]) return visual;
  const { coverAlt, detailAlt, ...labels } = labelsRu[slug];
  return {
    ...visual,
    ...labels,
    cover: { ...visual.cover, alt: coverAlt },
    detail: { ...visual.detail, alt: detailAlt },
  };
}

export function guideImage(slug: string, asset: "hero" | "detail") {
  const visual = guideVisuals[slug];
  return asset === "hero" ? visual.cover.src : visual.detail.src;
}
