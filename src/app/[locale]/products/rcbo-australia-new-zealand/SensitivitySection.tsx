export function SensitivitySection({ ru }: { ru: boolean }) {
  const items = ru ? [
    ["А", "Номинальный ток (In)", "Перенесите номинал из утверждённой спецификации. Если в ней несколько номиналов, укажите количество для каждого."],
    ["мА", "Чувствительность (IΔn)", "В каталоге указаны 10, 30, 50 и 100 мА. Уточните значение по проекту у проектировщика, если оно отсутствует в спецификации."],
    ["Тип A", "Исполнение", "Проверьте тип, номинальный ток и чувствительность по одному артикулу. Уточните, какие документы охватывают это исполнение."],
  ] : [
    ["A", "Rated current (In)", "Copy the current rating from the approved schedule. Where several ratings are specified, list a separate quantity for each."],
    ["mA", "Sensitivity (IΔn)", "The catalogue lists 10, 30, 50 and 100 mA. If the schedule omits sensitivity, ask the project designer to confirm it."],
    ["Type A", "Variant check", "Match the type, rated current and sensitivity to a single order code. Ask which documents cover that exact combination."],
  ];
  return (
    <section className="section muted">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Заявка по позициям" : "Line-by-line pricing"}</p>
        <h2>{ru ? "Как указать ток и чувствительность в заявке" : "How to list RCBO ratings in a quote request"}</h2>
        <p style={{ color: "var(--muted)", marginTop: 12, maxWidth: 720, marginInline: "auto" }}>
          {ru ? "Формат строки заказа TPK L6-40" : "TPK L6-40 line format"}<br />
          <strong>{ru ? "Тип / ток (А) / чувствительность (мА) / характеристика / количество" : "Type / current (A) / sensitivity (mA) / trip curve / quantity"}</strong>
        </p>
      </div>
      <div style={{ maxWidth: 1200, margin: "48px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 24 }}>
        {items.map(([unit, label, text]) => (
          <div key={unit} style={{ padding: 24, background: "white", borderRadius: 8, border: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, color: "var(--primary)" }}>{unit}</h3>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--green-dark)", marginBottom: 12 }}>{label}</p>
            <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
