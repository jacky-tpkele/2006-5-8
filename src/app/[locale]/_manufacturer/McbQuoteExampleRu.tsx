import { Link } from "@/i18n/navigation";

export function McbQuoteExampleRu() {
  return (
    <section className="mfr-section-wash" id="mcb-order-example" aria-labelledby="mcb-order-title">
      <div className="section mfr-checks">
        <div className="mfr-check-intro">
          <p className="eyebrow">Пример заявки</p>
          <h2 id="mcb-order-title">Как запросить оптовую цену на две модели</h2>
          <Link href="/tools/electrical-rfq?item=mcb">Составить запрос цен на автоматы →</Link>
          <Link href="/products/category/mcb">Выбрать серию в каталоге MCB →</Link>
        </div>
        <div>
          <div className="mfr-table-wrap">
            <table className="mfr-table" aria-label="Пример количества образцов и объёма первой партии">
              <thead>
                <tr>
                  <th scope="col">Исполнение</th>
                  <th scope="col">Образцы</th>
                  <th scope="col">Первая партия</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>AC MCB 1P</td><td>2 шт.</td><td>100 шт.</td></tr>
                <tr><td>DC MCB 2P</td><td>1 шт.</td><td>20 шт.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="detail-copy">
            Это пример количества в заявке. Минимальную партию уточните по каждому артикулу.
            К каждой строке добавьте параметры из проекта. Попросите указать цену за штуку,
            стоимость образцов и доплату за упаковку под вашей маркой отдельно.
          </p>
          <p className="detail-copy">
            Для закупки в России, Казахстане или Узбекистане укажите город назначения.
            До заказа уточните возможность поставки, валюту расчёта, расходы на перевозку и перечень документов.
          </p>
        </div>
      </div>
    </section>
  );
}
