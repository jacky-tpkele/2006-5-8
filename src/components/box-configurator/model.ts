import {
  componentById,
  extras,
  recommendBox,
  seriesByCode,
  type Flow,
  type Material,
} from "@/data/box-configurator";
import type { BoxLocale } from "@/data/distribution-boxes";
import { trackConfigurator } from "@/lib/inquiry-analytics";

export type Item = { uid: string; id: string; specs: Record<string, string>; qty: number };

/** Circuit structure: main busbar → sub-circuits */
export type Circuit = {
  uid: string;
  label: string; // User-defined label, e.g., "Living Room", "Kitchen"
  itemUids: string[]; // Items assigned to this circuit
};

export type Line = {
  uid: string;
  flow: Flow;
  material: Material;
  series?: string;
  model?: string;
  metalWays?: string;
  metalDims?: string;
  install: "indoor" | "outdoor";
  sizeMode: "auto" | "manual";
  items: Item[];
  engineerPicks: boolean;
  qty: number;
  extras: string[];
  notes: string;
  /** Circuit structure: if undefined, all items are on main busbar */
  circuits?: Circuit[];
};

export const uid = () => Math.random().toString(36).slice(2, 10);

export function newLine(flow: Flow): Line {
  return {
    uid: uid(),
    flow,
    material: "abs",
    install: "outdoor",
    sizeMode: flow === "empty" ? "manual" : "auto",
    items: [],
    engineerPicks: false,
    qty: flow === "empty" ? 500 : 1,
    extras: [],
    notes: "",
  };
}

export function itemModules(item: Item) {
  const def = componentById(item.id);
  return def ? def.modules(item.specs) * item.qty : 0;
}

/** Drop uids from every circuit that no longer exist in `items`. Call after removing/replacing items. */
export function pruneCircuits(circuits: Circuit[] | undefined, items: Item[]): Circuit[] | undefined {
  if (!circuits) return circuits;
  const live = new Set(items.map((i) => i.uid));
  return circuits.map((c) => ({ ...c, itemUids: c.itemUids.filter((id) => live.has(id)) }));
}

/** Stable accent color per circuit index, shared by the Circuit Structure step and the rail preview. */
export const circuitColor = (i: number) => `hsl(${(i * 60) % 360}, 65%, 45%)`;

export function usedModules(line: Line) {
  return line.items.reduce((sum, i) => sum + itemModules(i), 0);
}

export function chosenSize(line: Line) {
  const series = line.series ? seriesByCode(line.series) : undefined;
  const size = series?.sizes.find((s) => s.model === line.model);
  return series && size ? { series, size } : null;
}

/** Box capacity in modules: chosen size, metal ways, or the recommendation (used + 20%). */
export function boxFit(line: Line) {
  const used = usedModules(line);
  if (line.material === "metal") {
    const ways = Number(line.metalWays) || 0;
    return { used, capacity: ways || null, rec: null };
  }
  if (line.sizeMode === "manual") {
    const c = chosenSize(line);
    return { used, capacity: c?.size.ways ?? null, rec: null };
  }
  const rec = used > 0 ? recommendBox(Math.ceil(used * 1.2), line.install === "outdoor") : null;
  return { used, capacity: rec?.size.ways ?? null, rec };
}

// These strings are also stored in saved configurations and used to calculate module widths.
// Localize them for display, keeping the original values for calculations and the sales request.
const ruOptions: Record<string, string> = {
  "100A frame": "Типоразмер 100 А",
  "225A frame": "Типоразмер 225 А",
  "400A frame": "Типоразмер 400 А",
  "630A frame": "Типоразмер 630 А",
  "Type AC": "Тип AC",
  "Type A": "Тип A",
  "Type 1": "Тип 1",
  "Type 1+2": "Тип 1+2",
  "Type 2": "Тип 2",
  "1-phase 1-module": "1 фаза, 1 модуль",
  "1-phase 2-module": "1 фаза, 2 модуля",
  "3-phase 4-wire": "3 фазы, 4 провода",
  "1.5(6)A via CT": "1,5(6) А через ТТ",
  "None": "Нет",
  "Pulse output": "Импульсный выход",
  "Single-phase (PN2 series)": "Однофазное (серия PN2)",
  "Three-phase": "Трёхфазное",
  "1P 18mm": "1P, 18 мм",
  "With earth leakage": "С контролем тока утечки",
};

export function optionLabel(value: string, lang: BoxLocale) {
  return lang === "ru" && Object.hasOwn(ruOptions, value) ? ruOptions[value] : value;
}

export function dimensionLabel(value: string, lang: BoxLocale) {
  return lang === "ru" ? value.replace(/mm$/, "мм") : value;
}

export function specText(item: Item, lang: BoxLocale = "en") {
  return Object.values(item.specs).map(value => optionLabel(value, lang)).join(" · ");
}

const flowName = { empty: "Empty enclosure", ac: "Custom AC distribution box", dc: "Custom DC distribution box" };

export function lineTitle(line: Line, lang: BoxLocale) {
  const c = chosenSize(line);
  if (line.flow === "empty") {
    if (line.material === "metal") return `${lang === "ru" ? "Металлический корпус" : "Metal enclosure"} ${line.metalWays ? `${line.metalWays}` : ""}`.trim();
    return c ? `${c.series.name[lang]} · ${c.size.model}` : lang === "ru" ? "Пустой корпус" : flowName.empty;
  }
  return lang === "ru" ? (line.flow === "ac" ? "Щит AC на заказ" : "Щит DC на заказ") : flowName[line.flow].replace("distribution ", "");
}

/** Plain-text block sent to the CRM. Always English so sales reads one format. */
export function lineToText(line: Line, index: number) {
  const out: string[] = [`[${index + 1}] ${flowName[line.flow]} x ${line.qty} ${line.flow === "empty" ? "sets" : "boxes"}`];
  const c = chosenSize(line);
  const mat = line.material === "abs" ? "ABS plastic" : "Metal (steel)";
  if (line.material === "metal") {
    out.push(`Enclosure: ${mat}, ${line.metalWays || "?"} ways${line.metalDims ? `, ${line.metalDims} mm` : ""}`);
  } else if (c) {
    out.push(`Enclosure: ${mat}, ${c.series.code} ${c.size.model} (${c.size.ways} ways${c.size.dims ? `, ${c.size.dims}` : ""}, ${c.series.ip})`);
  } else if (line.flow !== "empty") {
    const fit = boxFit(line);
    out.push(`Enclosure: ${mat}, size to be recommended${fit.rec ? ` (suggested ${fit.rec.size.model}, ${fit.rec.size.ways} ways)` : ""}`);
  }
  if (line.flow !== "empty") {
    out.push(`Installation: ${line.install}`);
    if (line.engineerPicks && line.items.length === 0) out.push("Components: please recommend");
    else if (line.circuits && line.circuits.length > 0) {
      const byUid = new Map(line.items.map((i) => [i.uid, i]));
      const assigned = new Set(line.circuits.flatMap((c) => c.itemUids));
      out.push("Circuit structure:");
      line.circuits.forEach((c, idx) => {
        const label = c.label.trim() || `Circuit ${idx + 1}`;
        out.push(`  [${label}]`);
        for (const itemUid of c.itemUids) {
          const i = byUid.get(itemUid);
          if (i) out.push(`    - ${componentById(i.id)?.name.en} | ${specText(i)} | x${i.qty}`);
        }
      });
      const rest = line.items.filter((i) => !assigned.has(i.uid));
      if (rest.length) {
        out.push("  [Main busbar / unassigned]");
        for (const i of rest) out.push(`    - ${componentById(i.id)?.name.en} | ${specText(i)} | x${i.qty}`);
      }
      out.push(`DIN modules used: ${usedModules(line)}`);
    } else {
      out.push("Components per box:");
      for (const i of line.items) out.push(`  - ${componentById(i.id)?.name.en} | ${specText(i)} | x${i.qty}`);
      out.push(`DIN modules used: ${usedModules(line)}`);
    }
  }
  const ex = line.extras.map((id) => extras.find((e) => e.id === id)?.label.en).filter(Boolean);
  if (ex.length) out.push(`Options: ${ex.join(", ")}`);
  if (line.notes.trim()) out.push(`Notes: ${line.notes.trim()}`);
  return out.join("\n");
}

export function track(event: string, params: Record<string, unknown> = {}) {
  trackConfigurator(event, params);
}

/** Smart sorting: SPD → Main MCB (large poles/amps) → Branch MCBs → Meters → Others */
export function sortedItems(items: Item[]): Item[] {
  const priority = (item: Item): number => {
    const def = componentById(item.id);
    if (!def) return 999;
    // Kind priority: spd=0, mcb/mccb/rcbo/rccb=1, meter=8, others=5
    const kindOrder: Record<string, number> = {
      spd: 0,
      mcb: 1,
      mccb: 1,
      rcbo: 1,
      rccb: 1,
      meter: 8,
      vp: 5,
      ats: 5,
      contactor: 5,
      smart: 5,
      fuse: 5,
      isolator: 5,
      acc: 9,
    };
    const kindP = kindOrder[def.kind] ?? 5;
    // Within same kind: sort by poles desc, then amps desc
    const poles = item.specs.poles || "1P";
    const poleNum = poles === "1P+N" ? 2 : Number(poles[0]) + (poles.includes("+N") ? 1 : 0);
    const amps = parseInt(item.specs.amps || "0", 10);
    // Encode as: kindP * 100000 + (99 - poleNum) * 1000 + (9999 - amps)
    return kindP * 100000 + (99 - poleNum) * 1000 + (9999 - amps);
  };
  return [...items].sort((a, b) => priority(a) - priority(b));
}
