import { describe, expect, it, jest } from "@jest/globals";
import { existsSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HeroSection as AcMcb } from "@/app/[locale]/products/ac-mcb/HeroSection";
import { HeroSection as DcMcb } from "@/app/[locale]/products/dc-mcb/HeroSection";
import { HeroSection as Rcbo } from "@/app/[locale]/products/rcbo-australia-new-zealand/HeroSection";
import { HeroSection as SmartBreaker } from "@/app/[locale]/products/smart-circuit-breaker/HeroSection";
import { blogPosts, site } from "@/data/site";
import { getCategoryContent } from "@/lib/i18n";
import { organizationSchema, pageTitle, websiteSchema } from "@/lib/search-metadata";
import en from "../messages/en.json";
import ru from "../messages/ru.json";

jest.mock("next/image", () => () => null);
jest.mock("next-intl", () => ({ useLocale: () => "en" }));
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));
// Jest uses the classic JSX runtime, unlike Next's automatic runtime.
Object.assign(globalThis, { React });

describe("Search metadata", () => {
  it("uses the public sales address and a real logo without advertising a search page", () => {
    const logo = new URL(organizationSchema.logo);
    expect(logo.origin).toBe(site.url);
    expect(existsSync(join(process.cwd(), "public", logo.pathname))).toBe(true);
    expect(organizationSchema.contactPoint.email).toBe(site.email);
    expect(websiteSchema).not.toHaveProperty("potentialAction");
  });

  it("keeps one brand name in company, article and translated category titles", () => {
    const categories = ["Energy Meter", "Voltage Protector", "ATS", "Combiner Box"] as const;
    const titles = [
      en.about.title, ru.about.title,
      blogPosts.find((article) => article.slug === "tpkele-snec-2026")!.seoTitle!,
      ...categories.map((category) => getCategoryContent(category, "ru").seoTitle),
    ];
    for (const title of titles) expect(pageTitle(title)).toEqual({ absolute: title });
    expect(pageTitle("DC circuit breakers")).toBe("DC circuit breakers");
  });

  it.each([AcMcb, DcMcb, Rcbo, SmartBreaker])("renders one visible main heading in hero %#", (Hero) => {
    const html = renderToStaticMarkup(<Hero />);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toMatch(/<div class="cb-hero-content"><h1>[^<]+<\/h1>/);
  });
});
