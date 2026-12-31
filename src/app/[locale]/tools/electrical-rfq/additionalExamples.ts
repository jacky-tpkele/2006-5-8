export function additionalExamples(ru: boolean) {
  return {
    ru: {
      item: "meter",
      title: ru ? "Смешанная партия счётчиков DDS" : "Mixed order of DDS meters",
      spec: ru
        ? "Нужна партия из 30 счётчиков для Москвы. DDS662 — 20 шт., DDS668 — 10 шт. Для каждой модели укажите исполнение по напряжению, цену за штуку и минимальную партию. Можно ли объединить позиции в одну отгрузку?"
        : "Please quote 30 meters for Moscow, comprising 20 DDS662 and 10 DDS668 units. List the voltage version, unit price and minimum quantity for each model. Can both lines ship together?",
      action: ru ? "Выбрать счётчики DDS" : "Select DDS meters",
    },
    kz: {
      item: "ats-st-2p",
      title: ru ? "ATS-ST-2P без щита" : "ATS-ST-2P switch only",
      spec: ru
        ? "Прошу рассчитать один ATS-ST-2P без щита для Алматы. Укажите полный артикул, напряжение каждого ввода и напряжение управления для предложенного исполнения. Приложите паспорт и отдельно укажите стоимость перевозки."
        : "Please quote one ATS-ST-2P switch without a panel for Almaty. Give the full order code, both source voltages and the control voltage for the offered version. Include its datasheet and list freight separately.",
      action: ru ? "Выбрать ATS-ST-2P" : "Select ATS-ST-2P",
    },
    uz: {
      item: "stq1-3p",
      title: ru ? "STQ1-3P и комплектация щита" : "STQ1-3P and panel scope",
      spec: ru
        ? "Для проекта в Ташкенте прошу сверить маркировку STQ1-3P с паспортом и подтвердить число полюсов. Укажите цену отдельного аппарата. Если предлагаете щит в сборе, перечислите комплектующие и отдельно оцените корпус, сборку и разводку."
        : "For a Tashkent project, please check the STQ1-3P nameplate against the datasheet and confirm the pole count. Quote the switch alone. If you offer an assembled panel, list its components and price the enclosure, assembly and wiring separately.",
      action: ru ? "Выбрать STQ1-3P" : "Select STQ1-3P",
    },
  } as const;
}
