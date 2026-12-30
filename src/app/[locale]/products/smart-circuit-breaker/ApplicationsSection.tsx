export function ApplicationsSection({ ru }: { ru: boolean }) {
  const applications = [
    {
      title: ru ? "Умный дом" : "Residential Smart Homes",
      description: ru ? "Управляйте освещением, бытовыми приборами и неответственными цепями дистанционно. Следите за расходом электроэнергии и настраивайте расписание на каждый день." : "Remote control of lighting, appliances, and non-critical circuits. Monitor home energy consumption and set automated schedules for daily routines.",
      useCases: [ru ? "Управление освещением" : "Smart home lighting control", ru ? "Дистанционное включение и отключение приборов" : "Appliance remote switching", ru ? "Учёт энергопотребления" : "Energy usage tracking", ru ? "Автоматизация на время отпуска" : "Vacation mode automation"],
    },
    {
      title: ru ? "Коммерческие здания" : "Commercial Buildings",
      description: ru ? "Управляйте освещением офисов, отключайте нагрузки в нерабочее время и контролируйте распределение энергии. Расписание помогает сократить лишний расход." : "Office building lighting management, after-hours control, and distribution monitoring. Reduce energy waste with scheduled switching.",
      useCases: [ru ? "Расписание офисного освещения" : "Office lighting schedules", ru ? "Автоматическое отключение после работы" : "After-hours automatic shutdown", ru ? "Управление по этажам" : "Floor-by-floor control", ru ? "Контроль расходов на электроэнергию" : "Energy cost monitoring"],
    },
    {
      title: ru ? "Контроль электропотребления" : "Distribution Monitoring",
      description: ru ? "Проверяйте расход энергии в приложении. Если нужны журнал показаний или уведомления, запросите демонстрацию именно той версии, которую вам предлагают." : "Review energy use in the app. If you need logged readings or alerts, request a demonstration of the quoted version.",
      useCases: [ru ? "Расход энергии по цепям" : "Circuit energy use", ru ? "Показания мощности" : "Power readings", ru ? "Отображение напряжения и тока" : "Voltage and current display"],
    },
    {
      title: ru ? "Контроль тока утечки" : "Leakage Current Monitoring",
      description: ru ? "Если проект требует защиты по дифференциальному току, запросите сведения о классе устройства и протоколы испытаний на срабатывание. Отображение показаний само по себе не подтверждает наличие этой защиты." : "For a project that requires residual-current protection, ask for the device classification and trip test records. A displayed reading alone cannot verify that function.",
      useCases: [ru ? "Индикация тока утечки" : "Leakage current display", ru ? "Контроль температуры" : "Temperature monitoring", ru ? "Проверка спецификации щита" : "Panel specification review"],
    },
  ];

  return (
    <section className="section applications-section">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Области применения" : "Applications"}</p>
        <h2>{ru ? "Где применяют автоматические выключатели с Wi-Fi" : "Where Smart Wi-Fi MCBs Are Used"}</h2>
      </div>
      <div className="applications-grid">
        {applications.map((app, idx) => (
          <div key={idx} className="application-card">
            <h3>{app.title}</h3>
            <p className="application-description">{app.description}</p>
            <ul className="use-cases-list">
              {app.useCases.map((useCase, i) => (
                <li key={i}>{useCase}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
