import { selectionGuide as enRows } from "./data";
import { selectionGuide as ruRows } from "./data.ru";

export function SelectionGuide({ ru = false }: { ru?: boolean }) {
  const selectionGuide = ru ? ruRows : enRows;
  return (
    <section id="selection-guide" className="section muted" style={{ scrollMarginTop: "6rem" }}>
      <div className="section-heading centered">
        <p className="eyebrow">{ru ? "Руководство по выбору" : "Selection Guide"}</p>
        <h2>{ru ? "Какое УЗИП переменного тока выбрать?" : "Which AC SPD Do I Need?"}</h2>
        <p className="detail-copy" style={{ maxWidth: "600px", margin: "0 auto" }}>
          {ru ? "Сравните тип установки и напряжение с параметрами УЗИП." : "Match your installation type and voltage to the right SPD specification."}
        </p>
      </div>
      <div className="cb-spec-table-wrap">
        <table className="cb-spec-table">
          <thead>
            <tr>
              <th>{ru ? "Применение" : "Application"}</th>
              <th>{ru ? "Тип УЗИП" : "SPD Type"}</th>
              <th>{ru ? "Номинальное напряжение" : "Voltage Rating"}</th>
              <th>{ru ? "Примечания" : "Notes"}</th>
            </tr>
          </thead>
          <tbody>
            {selectionGuide.map((row) => (
              <tr key={row.application}>
                <td>{row.application}</td>
                <td><strong>{row.type}</strong></td>
                <td>{row.voltage}</td>
                <td>{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
