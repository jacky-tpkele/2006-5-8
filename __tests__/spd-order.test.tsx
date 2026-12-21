import { expect, it, jest } from "@jest/globals";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AcSpd, { generateMetadata as acMetadata } from "@/app/[locale]/products/ac-spd/page";
import DcSpd, { generateMetadata as dcMetadata } from "@/app/[locale]/products/dc-spd/page";
import SpdCatalog from "@/app/[locale]/products/category/[slug]/[sub]/page";
import { modelCatalog } from "@/data/model-catalogs";
import { site } from "@/data/site";

Object.assign(globalThis, { React });
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
jest.mock("next-intl/routing", () => ({ defineRouting: (config: unknown) => config }));
jest.mock("@/components/CatalogueImage", () => ({ CatalogueImage: () => null }));
jest.mock("@/components/distribution-boxes/ApplicationLinks", () => ({ ApplicationLinks: () => null }));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ triggerLabel, title, product, initialSubject, initialMessage, intent }: Record<string, string>) => (
    <button title={title} data-product={product} data-subject={initialSubject} data-message={initialMessage} data-intent={intent}>{triggerLabel}</button>
  ),
}));

for (const { slug, model, page, metadata } of [
  { slug: "ac-spd", model: "ac-spd-4p", page: AcSpd, metadata: acMetadata },
  { slug: "dc-spd", model: "dc-spd-2p", page: DcSpd, metadata: dcMetadata },
]) {
  it.each(["en", "ru"])(
    `${slug} separates full units from spare modules and keeps localized search URLs (%s)`,
    async locale => {
      const props = { params: Promise.resolve({ locale }) };
      const html = renderToStaticMarkup(await page(props));
      const hero = html.split('class="section category-hero"')[1].split("</section>")[0];
      const kind = slug === "ac-spd" ? "AC" : "DC";
      const ru = locale === "ru";
      expect(hero).toContain('data-intent="quote"');
      expect(hero).toContain(`data-product="${kind} SPD"`);
      expect(hero).toContain(ru ? `УЗИП ${kind} в сборе` : `complete ${kind} SPD`);
      expect(hero).toContain(ru ? "Количество и страна поставки" : "Quantity and destination country");
      expect(hero).toContain(kind === "AC" ? (ru ? "число полюсов" : "poles") : (ru ? "солнечной системы" : "PV system voltage"));
      expect(hero).toContain(`href="/products/category/spd/${slug}#replacement"`);
      expect(html.match(/#replacement/g)).toHaveLength(1);
      expect(html).toContain(`href="/products/${model}"`);
      expect(html).toContain('id="selection-guide"');

      const target = renderToStaticMarkup(await SpdCatalog({
        params: Promise.resolve({ locale, slug: "spd", sub: slug }),
      }));
      expect(target).toContain('id="replacement"');
      expect(target).toContain(ru ? "Маркировка картриджа" : "Cartridge reference");

      const meta = await metadata(props);
      const url = site.url + (ru ? "/ru" : "");
      const canonical = `${url}/products/${slug}`;
      expect(meta.title).not.toBe(modelCatalog(slug, locale)?.title);
      expect(meta.description).not.toMatch(/\b(CE|RoHS|certified)\b/i);
      expect(meta.alternates?.canonical).toBe(canonical);
      expect(meta.alternates?.languages).toMatchObject({ [locale]: canonical });
      expect(meta.openGraph).toMatchObject({ url: canonical, title: meta.title, description: meta.description });
      const structured = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)![1]);
      expect(structured).toMatchObject({ url: canonical, inLanguage: locale, name: meta.title, description: meta.description });
      expect(structured.breadcrumb.itemListElement.map((entry: { item: string }) => entry.item)).toEqual([
        ru ? url : url + "/", url + "/products", url + "/products/spd", canonical,
      ]);
    },
  );
}
