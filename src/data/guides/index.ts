export type GuideSection = {
  id: string;
  title: string;
  content: string;
};

/**
 * 指南页的「相关阅读」卡片。
 * 可选：不传时指南页渲染结果与之前完全一致。
 */
export type GuideRelatedReading = {
  title: string;
  href: string;
  description: string;
  meta?: string;
};

export type Guide = {
  slug: string;
  published?: string;
  updated?: string;
  title: string;
  description?: string;
  product: string;
  application: string;
  sections: GuideSection[];
  marketAccessAdvisor?: {
    enabled: boolean;
    product: string;
    application: string;
    market?: string;
    buyer?: string;
  };
  /** 相关阅读 / 延伸内容（例如区域市场专题文章） */
  relatedReading?: GuideRelatedReading[];
};

// Import all guides
import dcMcbGuide from "./dc-mcb-selection-guide";
import acMcbGuide from "./ac-mcb-selection-guide";
import dcSpdGuide from "./dc-spd-selection-guide";
import atsGuide from "./ats-selection-guide";
import voltageProtectorGuide from "./voltage-protector-selection-guide";
import dinRailEnergyMeterGuide from "./din-rail-energy-meter-guide";
import pvCombinerBoxGuide from "./pv-combiner-box-guide";
import dcIsolatorGuide from "./dc-isolator-selection-guide";
import rccbRcboGuide from "./rccb-rcbo-selection-guide";
import solarPvProtectionSystemGuide from "./solar-pv-protection-system-guide";
import wifiGuide from "./wifi-circuit-breaker-buying-guide";

import dcMcbGuideRu from "./ru/dc-mcb-selection-guide";
import acMcbGuideRu from "./ru/ac-mcb-selection-guide";
import dcSpdGuideRu from "./ru/dc-spd-selection-guide";
import atsGuideRu from "./ru/ats-selection-guide";
import voltageProtectorGuideRu from "./ru/voltage-protector-selection-guide";
import dinRailEnergyMeterGuideRu from "./ru/din-rail-energy-meter-guide";
import pvCombinerBoxGuideRu from "./ru/pv-combiner-box-guide";
import dcIsolatorGuideRu from "./ru/dc-isolator-selection-guide";
import rccbRcboGuideRu from "./ru/rccb-rcbo-selection-guide";
import solarPvProtectionSystemGuideRu from "./ru/solar-pv-protection-system-guide";
import wifiGuideRu from "./ru/wifi-circuit-breaker-buying-guide";

const guides: Guide[] = [
  dcMcbGuide,
  dcSpdGuide,
  atsGuide,
  acMcbGuide,
  voltageProtectorGuide,
  wifiGuide,
  dinRailEnergyMeterGuide,
  pvCombinerBoxGuide,
  dcIsolatorGuide,
  rccbRcboGuide,
  solarPvProtectionSystemGuide,
];

const guidesRu: Guide[] = [
  dcMcbGuideRu,
  dcSpdGuideRu,
  atsGuideRu,
  acMcbGuideRu,
  voltageProtectorGuideRu,
  wifiGuideRu,
  dinRailEnergyMeterGuideRu,
  pvCombinerBoxGuideRu,
  dcIsolatorGuideRu,
  rccbRcboGuideRu,
  solarPvProtectionSystemGuideRu,
];

export function getAllGuideSlugs(): string[] {
  return guides.map((g) => g.slug);
}

export function getGuideBySlug(slug: string, locale = "en"): Guide | undefined {
  return getAllGuides(locale).find((g) => g.slug === slug);
}

export function getAllGuides(locale = "en"): Guide[] {
  return locale === "ru" ? guidesRu : guides;
}
