// STATS-06 monitors a three-phase supply. Only these three records specify
// automatic source transfer. Keep the existing catalog slugs and family.
export const transferModels = [
  { slug: "stats-03", code: "STATS-03" },
  { slug: "stats-04", code: "STATS-04" },
  { slug: "stats-05", code: "STATS-05" },
] as const;

export function transferName(code: string, ru: boolean) {
  return ru ? code + " АВР на три ввода с защитой по напряжению"
    : code + " 3-Input Automatic Transfer Switch with Voltage Protection";
}
