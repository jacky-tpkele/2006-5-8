/** @jest-environment jsdom */
import { act } from "react";
import React from "react";
import { createRoot } from "react-dom/client";
import { expect, it, jest } from "@jest/globals";
import { checklist, exportReview, quoteMessage, variants } from "@/app/[locale]/tools/wifi-breaker-oem-checklist/checklist";
import { SampleReview } from "@/app/[locale]/tools/wifi-breaker-oem-checklist/SampleReview";
import { findProduct } from "@/data/site";

Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true });
jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("@/app/[locale]/tools/wifi-breaker-oem-checklist/checklist.module.css", () => ({}));
jest.mock("@/components/InquiryModal", () => ({
  InquiryModal: ({ initialMessage }: { initialMessage: string }) => <output>{initialMessage}</output>,
}));

it.each([false, true])("exports eight comparison items with a localized source, no private fields (ru=%s)", ru => {
  for (const { slug } of variants) {
    expect(findProduct(slug)?.subCategorySlug).toBe("smart-circuit-breaker");
    const rows = checklist(slug, ru);
    expect(new Set(rows.map(r => r.id)).size).toBe(8);
    const review = { variant: "clarify", pack: "match" } as const;
    const message = quoteMessage(slug, review, ru);
    expect(message).toContain(rows[1].detail);
    expect(message).not.toContain(rows.at(-1)!.detail);
    const csv = exportReview(slug, review, ru);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    const lines = csv.slice(1).split("\r\n");
    expect(lines).toHaveLength(10);
    expect(lines[2]).toContain(ru ? "Уточнить" : "Ask supplier");
    expect(lines.at(-1)).toContain("https://www.tpkele.com" + (ru ? "/ru" : "") + "/tools/wifi-breaker-oem-checklist");
    for (const line of lines) {
      const cells = line.slice(1, -1).split('","');
      expect(cells).toHaveLength(7);
      for (const cell of cells) expect(cell).not.toMatch(/^\s*[=+@-]/);
    }
  }
});

it("starts on the linked model and keeps selections and quote drafts separate", () => {
  const container = document.createElement("div");
  const root = createRoot(container);
  const choose = (id: string, value: string) => {
    const field = container.querySelector<HTMLSelectElement>("#" + id)!;
    field.value = value;
    act(() => { field.dispatchEvent(new Event("change", { bubbles: true })); });
  };
  history.replaceState({}, "", "#" + variants[1].slug);
  try {
    act(() => { root.render(<SampleReview ru={false} />); });
    const output = () => container.querySelector("output")!.textContent;
    expect(container.querySelector("select")?.value).toEqual(variants[1].slug);
    choose("review-variant", "clarify");
    expect(output()).toContain("2P relay option");
    choose("sample-model", variants[0].slug);
    expect(output()).not.toContain("2P relay option");
    expect(container.querySelector("progress")?.value).toBe(0);
    choose("sample-model", variants[1].slug);
    expect(output()).toContain("2P relay option");
    expect(container.querySelector("progress")?.value).toBe(1);
    choose("review-variant", "pending");
    expect(output()).not.toContain("2P relay option");
  } finally {
    act(() => root.unmount());
    history.replaceState({}, "", "/");
  }
});
