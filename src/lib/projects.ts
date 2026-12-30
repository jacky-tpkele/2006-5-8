export type ProjectEquipment = {
  title: string;
  spec: string;
  note?: string;
  category: 'generation' | 'conversion' | 'storage' | 'protection' | 'distribution' | 'installation';
};

export type ProductMatch = {
  name: string;
  procurementRequirement: string;
  fit: 'direct-family-fit' | 'technical-confirmation';
  role: string;
  href: string;
};

export const zimbabweProject = {
  slug: 'zimbabwe-sirdc-solar-project',
  route: '/projects/zimbabwe-sirdc-solar-project',
  country: 'Zimbabwe',
  organization: 'SIRDC',
  procurementReference: 'SIRDC 19/2026',
  officialTitle: 'Supply and Delivery of Solar Equipment and Accessories — SIRDC 19/2026',
  displayTitle: 'Zimbabwe Solar PV and Battery Storage Procurement Brief',
  seoTitle: 'Zimbabwe Solar Equipment Procurement | SIRDC 19/2026',
  summary:
    'Review the Zimbabwe SIRDC 19/2026 solar procurement brief for PV modules, inverters, battery storage, DC and AC protection and automatic changeover.',
  tags: ['Solar PV', 'Battery Storage', 'DC/AC Protection', 'Automatic Transfer', 'Power Distribution'],
};

export const mongoliaProject = {
  slug: 'mongolia-ulaanbaatar-battery-storage',
  route: '/projects/mongolia-ulaanbaatar-battery-storage',
  country: 'Mongolia',
  city: 'Ulaanbaatar',
  completionDate: '2026-11-05',
  displayTitle: 'Custom AC and DC Distribution Boxes for Solar Storage in Mongolia',
  seoTitle: 'Mongolia Solar Battery Storage Distribution Box Project | Ulaanbaatar',
  summary:
    'Custom DC and AC distribution boxes for 30kW and 20kW hybrid solar + battery storage systems in Ulaanbaatar, Mongolia — built to the customer single-line diagram with 300A battery-side DC breakers, 4P AC breakers and 4P AC SPDs per inverter.',
  hero: '/assets/projects/mongolia-layout-1.webp',
  og: '/assets/projects/mongolia-layout-1.webp',
  tags: ['Solar + Battery Storage', 'DC Distribution Box', 'AC Distribution Box', 'Three-Phase Hybrid Inverter', 'Custom Panel'],
};

export const procurementEquipment: ProjectEquipment[] = [
  {
    title: 'Solar PV Modules',
    spec: '600W · 55V · Monocrystalline · Split Cell · Bifacial',
    note: 'The procurement sheet also requests a consignment-based conformity assessment certificate on delivery.',
    category: 'generation',
  },
  {
    title: 'Hybrid Inverter — 3 Phase',
    spec: '12kVA · Inbuilt MPPT · 2 MPPT or more · IP65 or better',
    note: 'The buyer lists Deye / Sunsynk or equivalent, net metering, an auxiliary load function and web or mobile monitoring.',
    category: 'conversion',
  },
  {
    title: 'Hybrid Inverter — Single Phase',
    spec: '8kVA · Inbuilt MPPT · 2 MPPT or more · IP65 or better',
    note: 'The buyer lists Deye / Sunsynk or equivalent, net metering, an auxiliary load function and web or mobile monitoring.',
    category: 'conversion',
  },
  {
    title: 'Off-Grid Inverter',
    spec: '5kVA · Inbuilt MPPT · Single Phase',
    note: 'Deye / Sunsynk or equivalent with web/mobile monitoring as stated in the procurement sheet.',
    category: 'conversion',
  },
  {
    title: 'Lithium Battery Storage',
    spec: '48V · 200Ah · At least 9.6kWh usable energy',
    note: 'Power jumpers, lugs, communication cables and racking are included in the battery requirement.',
    category: 'storage',
  },
  {
    title: 'Battery-Side Components',
    spec: '250A battery fuse · 300A bus bar · DC battery cables',
    note: 'These support the battery connection and DC distribution side of the system.',
    category: 'storage',
  },
  {
    title: 'Protection & Switching',
    spec: '63A 2P DC breaker · DC SPD · 63A AC breakers · AC SPD · Automatic changeover',
    note: 'The buyer lists both single-phase and three-phase AC / transfer configurations.',
    category: 'protection',
  },
  {
    title: 'Distribution & Installation',
    spec: '12-way / 18-way PVC DB · rails · trunking · conduit · couplings · saddles',
    note: 'Installation hardware and battery racking are part of the wider project procurement scope.',
    category: 'installation',
  },
];

export const productMatches: ProductMatch[] = [
  {
    name: 'DC MCB — 63A Double Pole',
    procurementRequirement: 'Breaker DC · 63A · Double Pole · DIN type · Array',
    fit: 'direct-family-fit',
    role: 'Request the maximum string voltage, prospective fault current and the connection diagram for the proposed DC breaker.',
    href: '/products/dc-mcb',
  },
  {
    name: 'DC SPD',
    procurementRequirement: 'DC SPD · DIN · DC',
    fit: 'direct-family-fit',
    role: 'DC-side surge protection for the PV / inverter interface. System voltage and surge-protection design must be confirmed before selection.',
    href: '/products/dc-spd',
  },
  {
    name: 'AC MCB — Single Phase',
    procurementRequirement: 'Breaker AC · DIN Type · 1 Phase · 63A · Double Pole',
    fit: 'direct-family-fit',
    role: 'Confirm the output voltage, pole arrangement and required breaking capacity for this circuit.',
    href: '/products/ac-mcb',
  },
  {
    name: 'AC MCB — Three Phase',
    procurementRequirement: 'Breaker AC · DIN Type · 3 Phase · 63A',
    fit: 'direct-family-fit',
    role: 'Confirm the number of poles and how the design treats the neutral conductor.',
    href: '/products/ac-mcb',
  },
  {
    name: 'AC SPD — Single & Three Phase',
    procurementRequirement: 'AC SPD · Single Phase DIN + 4 Pole / 3 Phase DIN',
    fit: 'direct-family-fit',
    role: 'AC-side surge protection for both single-phase and three-phase distribution sections.',
    href: '/products/ac-spd',
  },
  {
    name: 'Automatic Transfer — Single Phase',
    procurementRequirement: 'Changeover Switch · Auto · 1 Phase · Compatible with inverter output',
    fit: 'technical-confirmation',
    role: 'Identify the two sources and confirm the inverter model, neutral arrangement and transfer sequence.',
    href: '/products/ats',
  },
  {
    name: 'Automatic Transfer — Three Phase',
    procurementRequirement: 'Changeover Switch · Auto · 3 Phase · Compatible with inverter output',
    fit: 'technical-confirmation',
    role: 'Request the three-phase source diagram and confirm the switching sequence, poles and control voltage.',
    href: '/products/ats',
  },
  {
    name: 'AVS / Voltage Protection',
    procurementRequirement: 'Digital DIN AVS · 60A · 3 Phase / 3 Pole + Digital DIN Type 1 Phase',
    fit: 'technical-confirmation',
    role: 'Ask the buyer what AVS should detect, which output it should control and how it should reset.',
    href: '/products/voltage-protector',
  },
];

const zimbabweProjectRu: typeof zimbabweProject = {
  ...zimbabweProject,
  country: 'Зимбабве',
  officialTitle: 'Поставка и доставка оборудования и комплектующих для солнечной энергетики — SIRDC 19/2026',
  displayTitle: 'Закупка оборудования для солнечной станции и накопителей энергии в Зимбабве',
  seoTitle: 'Закупка оборудования для солнечной станции в Зимбабве | SIRDC 19/2026',
  summary: 'Требования закупки SIRDC 19/2026 в Зимбабве к фотомодулям, инверторам, батареям, защите цепей постоянного и переменного тока и автоматическому вводу резерва.',
  tags: ['Солнечная энергетика', 'Накопители', 'Защита AC и DC', 'АВР', 'Распределение электроэнергии'],
};

export function getZimbabweProject(locale: string) {
  return locale === 'ru' ? zimbabweProjectRu : zimbabweProject;
}

export const equipmentCategoriesRu: Record<ProjectEquipment['category'], string> = {
  generation: 'Генерация',
  conversion: 'Преобразование',
  storage: 'Накопление энергии',
  protection: 'Защита',
  distribution: 'Распределение',
  installation: 'Монтаж',
};

export const procurementEquipmentRu: ProjectEquipment[] = [
  {
    title: 'Фотомодули',
    spec: '600 Вт · 55 В · монокристаллические · с разделёнными ячейками · двусторонние',
    note: 'Заказчик также требует при поставке сертификат оценки соответствия на партию товара.',
    category: 'generation',
  },
  {
    title: 'Трёхфазный гибридный инвертор',
    spec: '12 кВА · встроенный MPPT · не менее 2 каналов MPPT · степень защиты не ниже IP65',
    note: 'Указаны Deye, Sunsynk или аналог, учёт сальдо потребления и отдачи энергии в сеть, функция вспомогательной нагрузки и мониторинг через сайт или приложение.',
    category: 'conversion',
  },
  {
    title: 'Однофазный гибридный инвертор',
    spec: '8 кВА · встроенный MPPT · не менее 2 каналов MPPT · степень защиты не ниже IP65',
    note: 'Указаны Deye, Sunsynk или аналог, учёт сальдо потребления и отдачи энергии в сеть, функция вспомогательной нагрузки и мониторинг через сайт или приложение.',
    category: 'conversion',
  },
  {
    title: 'Автономный инвертор',
    spec: '5 кВА · встроенный MPPT · одна фаза',
    note: 'В закупочной документации указаны Deye, Sunsynk или аналог с мониторингом через сайт или приложение.',
    category: 'conversion',
  },
  {
    title: 'Литиевый аккумуляторный накопитель',
    spec: '48 В · 200 А·ч · полезная энергоёмкость не менее 9,6 кВт·ч',
    note: 'В требования к батареям включены силовые перемычки, наконечники, кабели связи и стеллажи.',
    category: 'storage',
  },
  {
    title: 'Компоненты батарейной цепи',
    spec: 'Предохранитель батареи на 250 А · шина на 300 А · аккумуляторные кабели постоянного тока',
    note: 'Эти компоненты нужны для подключения батареи и распределения электроэнергии на стороне постоянного тока.',
    category: 'storage',
  },
  {
    title: 'Защита и коммутация',
    spec: 'Двухполюсный автомат постоянного тока на 63 А · УЗИП постоянного тока · автоматы переменного тока на 63 А · УЗИП переменного тока · АВР',
    note: 'Заказчик указал однофазное и трёхфазное исполнения для цепей переменного тока и автоматического переключения.',
    category: 'protection',
  },
  {
    title: 'Распределение и монтаж',
    spec: 'Щит из ПВХ на 12 или 18 модулей · рейки · короба · трубы · муфты · скобы',
    note: 'К общему объёму закупки относятся также крепёжные изделия и стеллажи для батарей.',
    category: 'installation',
  },
];

export const productMatchesRu: ProductMatch[] = [
  {
    name: 'Двухполюсный автомат постоянного тока на 63 А',
    procurementRequirement: 'Автомат постоянного тока · 63 А · два полюса · монтаж на DIN-рейку · массив фотомодулей',
    fit: 'direct-family-fit',
    role: 'Уточните максимальное напряжение цепочки, ожидаемый ток повреждения и схему подключения предлагаемого автомата постоянного тока.',
    href: '/products/dc-mcb',
  },
  {
    name: 'УЗИП постоянного тока',
    procurementRequirement: 'УЗИП постоянного тока · монтаж на DIN-рейку',
    fit: 'direct-family-fit',
    role: 'Защита от импульсных перенапряжений между фотомодулями и инвертором. До выбора уточните напряжение системы и проектные решения по защите от перенапряжений.',
    href: '/products/dc-spd',
  },
  {
    name: 'Автомат переменного тока для однофазной сети',
    procurementRequirement: 'Автомат переменного тока · DIN-рейка · одна фаза · 63 А · два полюса',
    fit: 'direct-family-fit',
    role: 'Подтвердите выходное напряжение, схему полюсов и требуемую отключающую способность для этой цепи.',
    href: '/products/ac-mcb',
  },
  {
    name: 'Автомат переменного тока для трёхфазной сети',
    procurementRequirement: 'Автомат переменного тока · DIN-рейка · три фазы · 63 А',
    fit: 'direct-family-fit',
    role: 'Уточните число полюсов и предусмотренную проектом схему подключения нейтрали.',
    href: '/products/ac-mcb',
  },
  {
    name: 'УЗИП для однофазных и трёхфазных сетей',
    procurementRequirement: 'УЗИП переменного тока на DIN-рейку · однофазное исполнение и четырёхполюсное исполнение для трёхфазной сети',
    fit: 'direct-family-fit',
    role: 'Защита от импульсных перенапряжений в однофазных и трёхфазных участках распределительной сети переменного тока.',
    href: '/products/ac-spd',
  },
  {
    name: 'Однофазное устройство АВР',
    procurementRequirement: 'Автоматическое переключение · одна фаза · совместимость с выходом инвертора',
    fit: 'technical-confirmation',
    role: 'Назовите оба источника, подтвердите модель инвертора, схему нейтрали и порядок переключения.',
    href: '/products/ats',
  },
  {
    name: 'Трёхфазное устройство АВР',
    procurementRequirement: 'Автоматическое переключение · три фазы · совместимость с выходом инвертора',
    fit: 'technical-confirmation',
    role: 'Запросите схему трёхфазных источников. Уточните порядок переключения, число полюсов и напряжение управления.',
    href: '/products/ats',
  },
  {
    name: 'AVS и защита по напряжению',
    procurementRequirement: 'Цифровое устройство AVS на DIN-рейку · 60 А · три фазы и три полюса, а также цифровое однофазное исполнение на DIN-рейку',
    fit: 'technical-confirmation',
    role: 'Уточните у заказчика, какие отклонения должен выявлять AVS, каким выходом управлять и как возвращаться в рабочее состояние.',
    href: '/products/voltage-protector',
  },
];

export const projects = [mongoliaProject, zimbabweProject];
