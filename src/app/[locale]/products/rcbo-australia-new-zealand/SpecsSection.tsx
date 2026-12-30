export function SpecsSection({ ru }: { ru: boolean }) {
  const specs = [
    { label: ru ? "Модель" : "Product Model", value: "TPK L6-40" },
    { label: ru ? "Тип изделия" : "Product Type", value: ru ? "Дифавтомат (RCBO)" : "RCBO — Residual Current Circuit Breaker with Overcurrent Protection" },
    { label: ru ? "Полюса" : "Poles", value: ru ? "1P+N (двойной разрыв)" : "1P+N (double break)" },
    { label: ru ? "Номинальный ток корпуса" : "Frame Rated Current", value: "40A" },
    { label: ru ? "Номинальный ток (In)" : "Rated Current (In)", value: "1A, 2A, 3A, 4A, 6A, 10A, 16A, 20A, 25A, 32A, 40A" },
    { label: ru ? "Номинальное рабочее напряжение (Ue)" : "Rated Operational Voltage (Ue)", value: "230V AC" },
    { label: ru ? "Номинальный отключающий дифференциальный ток (IΔn)" : "Rated Residual Operating Current (IΔn)", value: "10mA, 30mA, 50mA, 100mA" },
    { label: ru ? "Тип дифференциального тока" : "Residual Current Type", value: ru ? "Тип A / тип AC" : "Type A / Type AC" },
    { label: ru ? "Характеристика срабатывания" : "Tripping Curve", value: ru ? "B, C (термомагнитный расцепитель)" : "B, C (thermal-magnetic)" },
    { label: ru ? "Отключающая способность (Icn)" : "Rated Short-Circuit Breaking Capacity (Icn)", value: "6kA" },
    { label: ru ? "Рабочая отключающая способность (Ics)" : "Service Breaking Capacity (Ics)", value: ru ? "6 кА (100% Icn)" : "6kA (100% of Icn)" },
    { label: ru ? "Напряжение изоляции (Ui)" : "Rated Insulation Voltage (Ui)", value: "500V" },
    { label: ru ? "Импульсное напряжение (Uimp)" : "Rated Impulse Withstand Voltage (Uimp)", value: "4kV" },
    { label: ru ? "Сечение проводника" : "Terminal Capacity", value: "1–10 mm²" },
    { label: ru ? "Рабочая температура" : "Operating Temperature", value: ru ? "от −30 °C до +70 °C" : "-30°C to +70°C" },
    { label: ru ? "Размеры (Ш × В × Г)" : "Dimensions (W × H × D)", value: "18 × 82 × 71.6 mm" },
    { label: ru ? "Масса" : "Weight", value: "118 g" },
    { label: ru ? "Крепление" : "Mounting", value: ru ? "DIN-рейка 35 мм" : "35mm DIN Rail" },
    { label: ru ? "Степень защиты" : "Degree of Protection", value: ru ? "IP40 (корпус), IP20 (клеммы)" : "IP40 (enclosure), IP20 (terminals)" },
  ];

  return (
    <section className="section">
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Технические характеристики" : "Technical specifications"}</p>
        <h2>{ru ? "Дифавтоматы TPK L6-40" : "TPK L6-40 Series RCBO"}</h2>
        <p>{ru ? "В таблице приведены варианты серии. Перед заказом уточните артикул и документы для страны поставки." : "These are catalogue options. Check the exact order code and destination documents before ordering."}</p>
      </div>
      <div style={{ maxWidth: 900, margin: "48px auto 0", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed", overflowWrap: "anywhere" }}>
          <tbody>
            {specs.map((row, idx) => (
              <tr key={row.label} style={{ borderBottom: idx < specs.length - 1 ? "1px solid var(--border)" : "none" }}>
                <th scope="row" style={{ padding: "16px clamp(8px, 3vw, 24px)", textAlign: "left", fontWeight: 600, width: "40%", background: "#f8f8f8" }}>{row.label}</th>
                <td style={{ padding: "16px clamp(8px, 3vw, 24px)", color: "var(--muted)" }}>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
