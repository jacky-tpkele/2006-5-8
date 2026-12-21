export function FeaturesGrid({ ru }: { ru: boolean }) {
  const checks = ru ? [
    ["Страна поставки", "Укажите Австралию или Новую Зеландию, место установки и требования заказчика к документам. Согласуйте перечень с местным импортёром."],
    ["Артикул и маркировка", "Запросите фото маркировки образца. Сверьте тип A, номинальный ток и чувствительность с каждой позицией предложения."],
    ["Протоколы испытаний", "Если требуются AS/NZS 61009.1 или IEC/EN 61009-1, запросите номер протокола, редакцию стандарта и перечень охваченных моделей."],
    ["Условия партии", "Согласуйте количество по каждому артикулу, маркировку и упаковку. Попросите указать возможные замены до оформления заказа."],
  ] : [
    ["Destination market", "Specify Australia or New Zealand, the installation location and any documents your customer needs. Review the list with the local importer."],
    ["Sample identification", "Ask for a photo of the sample label. Match the Type A marking, current rating and sensitivity to each line in the quote."],
    ["Test report scope", "If your project calls for AS/NZS 61009.1 or IEC/EN 61009-1, ask for the report number, standard edition and list of covered models."],
    ["Bulk order terms", "Confirm quantities per order code, label artwork and packing. Ask the supplier to list any substitutions before you place the order."],
  ];
  return (
    <section className="section muted">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Закупка дифавтоматов" : "RCBO procurement"}</p>
        <h2>{ru ? "Что проверить перед оптовым заказом" : "What to verify before a bulk order"}</h2>
      </div>
      <div style={{ maxWidth: 1200, margin: "48px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 32 }}>
        {checks.map(([title, text]) => (
          <div key={title} style={{ padding: 24, background: "white", borderRadius: 8, border: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: "var(--primary)" }}>{title}</h3>
            <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
