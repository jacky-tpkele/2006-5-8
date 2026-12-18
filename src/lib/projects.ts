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

export const projects = [mongoliaProject, zimbabweProject];
