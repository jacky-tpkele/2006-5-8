/** @jest-environment jsdom */
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, jest } from "@jest/globals";
import Builder from "@/app/[locale]/tools/electrical-rfq/Builder";

jest.mock("@/i18n/navigation", () => ({ Link: "a" }));
jest.mock("@/components/InquiryModal", () => ({ InquiryModal: () => null }));

it.each([true, false])("selects model examples without importing sample values or overwriting drafts (ru=%s)", ru => {
  Object.assign(globalThis, { React, IS_REACT_ACT_ENVIRONMENT: true });
  const node = document.createElement("div");
  document.body.appendChild(node);
  const root = createRoot(node);
  const field = (name: string) => node.querySelector<HTMLInputElement>("#rfq-" + name)!;
  const fill = (name: string, value: string) => act(() => {
    const input = field(name);
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value")!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const select = (country: string) => {
    const details = node.querySelector<HTMLDetailsElement>("#example-" + country + " details")!;
    details.open = true;
    const link = details.querySelector<HTMLAnchorElement>('a[href="#request"]')!;
    link.addEventListener("click", e => e.preventDefault(), { once: true });
    act(() => link.click());
  };
  try {
    act(() => root.render(<Builder ru={ru} />));
    expect(node.querySelectorAll("#examples details:not([open])")).toHaveLength(3);
    for (const [country, item, model] of [
      ["ru", "meter", "DDS668"], ["kz", "ats-st-2p", "ATS-ST-2P"], ["uz", "stq1-3p", "STQ1-3P"],
    ]) {
      const sample = node.querySelector("#example-" + country + " details blockquote")!.textContent!;
      expect(sample).toContain(model);
      expect(/[а-я]/i.test(sample)).toBe(ru);
      select(country);
      expect(field("country").value).toBe(country);
      expect(field("item").value).toBe(item);
      for (const name of ["place", "qty", "spec"]) expect(field(name).value).toBe("");
      fill("qty", "7");
      fill("place", country + " city");
      fill("spec", item + " draft");
    }
    select("ru");
    expect(field("qty").value).toBe("7");
    expect(field("place").value).toBe("ru city");
    expect(field("spec").value).toBe("meter draft");
  } finally {
    act(() => root.unmount());
    node.remove();
  }
});
