export const projectSources = {
  mongolia: "mongolia-ulaanbaatar-battery-storage",
  list: "projects",
} as const;

export type ProjectSource = (typeof projectSources)[keyof typeof projectSources];

// Only approved project names can supply text for the editable inquiry fields.
export function projectDraft(search: string, locale: string) {
  const sources = new URLSearchParams(search).getAll("from");
  if (sources.length !== 1) return null;
  const ru = locale === "ru";
  switch (sources[0]) {
    case projectSources.mongolia:
      return {
        product: ru ? "Распределительный щит на заказ" : "Custom distribution box",
        notes: ru
          ? "Прошу рассчитать стоимость щитов для системы, похожей на проект в Монголии."
          : "Please quote distribution boxes for a system similar to the Mongolia solar and battery storage project.",
      };
    case projectSources.list:
      return {
        product: "",
        notes: ru
          ? "Я ознакомился с примерами проектов TPKELE и хочу запросить расчёт для своего проекта."
          : "I saw the TPKELE project references and would like a quotation for my project.",
      };
    default:
      return null;
  }
}
