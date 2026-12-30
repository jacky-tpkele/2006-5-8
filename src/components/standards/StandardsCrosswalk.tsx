export default function StandardsCrosswalk({ ru = false }: { ru?: boolean }){
  return <section className="contentSection"><div className="container">
    <div className="eyebrow">{ru ? "Связи между стандартами" : "Standards Mapping"}</div>
    <h2 className="sectionTitle">{ru ? "Стандарт на продукцию → Применение → Монтаж" : "Product Standard → Application Guidance → Installation Context"}</h2>
    <p className="sectionLead">{ru ? "В версии 2 помимо стандартов на продукцию появились документы по выбору и применению, монтажу, комплектным устройствам, оболочкам, безопасности и электромагнитной совместимости. Так легче определить, на каком этапе нужен каждый стандарт." : "V2 adds a second layer beyond product standards: selection/application, installation, assembly, enclosure, safety and EMC references. This helps buyers understand where each standard sits in the engineering chain."}</p>
    <div className="crosswalkGrid">
      <Cross title={ru ? "Защита цепей" : "Circuit Protection"} rows={[[ru ? "Изделие" : "Product",ru ? "IEC 60947-2 / серия IEC 60898" : "IEC 60947-2 / IEC 60898 family"],[ru ? "Общие нормы" : "General","IEC 60947-1"],[ru ? "Монтаж" : "Installation","IEC 60364-4-43 / 5-53"],[ru ? "Изоляция" : "Insulation","IEC 60664-1"]]} />
      <Cross title={ru ? "Защита от импульсных перенапряжений" : "Surge Protection"} rows={[[ru ? "Изделие" : "Product","IEC 61643-11 / IEC 61643-31"],[ru ? "Выбор" : "Selection","IEC 61643-12 / IEC 61643-32"],[ru ? "Молниезащита" : "Lightning","IEC 62305-4"],[ru ? "Монтаж" : "Installation","IEC 60364-5-53"]]} />
      <Cross title={ru ? "Соединительная коробка и массив фотомодулей" : "PV Combiner / Array"} rows={[[ru ? "Проектирование" : "Array design","IEC 62548-1"],[ru ? "Монтаж ФЭУ" : "PV installation","IEC 60364-7-712"],[ru ? "Сборка" : "Assembly","IEC 61439-1 / 61439-2"],[ru ? "Оболочка" : "Enclosure","IEC 62208 / IEC 60529"]]} />
      <Cross title={ru ? "Учёт электроэнергии" : "Energy Metering"} rows={[[ru ? "Общие нормы" : "General","IEC 62052-11"],[ru ? "Безопасность" : "Safety","IEC 62052-31"],[ru ? "Активная энергия" : "Active energy","IEC 62053-21"],[ru ? "Реактивная энергия" : "Reactive energy","IEC 62053-23 / 24"]]} />
    </div>
    <div className="crosswalkNote">{ru ? "Схема показывает связи между стандартами. Она не подтверждает сертификацию каждой модели TPKELE по всем перечисленным стандартам или эквивалентность систем IEC, EN и UL." : "These mappings explain relationships between standards. They do not mean every TPKELE model is certified to every listed standard, and they do not establish equivalence between IEC, EN or UL systems."}</div>
  </div></section>
}
function Cross({title,rows}:{title:string;rows:string[][]}){return <div className="crossCard"><h3>{title}</h3>{rows.map(([a,b])=><div className="crossRow" key={a}><b>{a}</b><span>{b}</span></div>)}</div>}
