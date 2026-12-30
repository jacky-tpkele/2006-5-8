import { Link } from "@/i18n/navigation";
export default function RelatedResources({ ru = false }: { ru?: boolean }){
  return <section className="contentSection pale"><div className="container">
    <div className="eyebrow">{ru ? "Связанные материалы" : "Connected Resources"}</div><h2 className="sectionTitle">{ru ? "Другие полезные разделы TPKELE" : "Use the Right TPKELE Tool for the Next Question"}</h2>
    <p className="sectionLead">{ru ? "База стандартов помогает разобраться в технических нормах и их применении. Для других задач воспользуйтесь соответствующим разделом TPKELE." : "The Standards Database explains technical standards and engineering context. Continue to another TPKELE resource when the buyer's question changes."}</p>
    <div className="toolGrid">
      <Tool ru={ru} type={ru ? "Как выбрать" : "How to Select"} title={ru ? "Технические руководства" : "Technical Guides"} href="/resources/technical-guides">{ru ? "Рекомендации по расчёту параметров, применению, монтажу и выбору продукции." : "Sizing, application, installation and product-choice guidance."}</Tool>
      <Tool ru={ru} type={ru ? "Требования страны поставки" : "What Market Requires"} title={ru ? "Проверка требований рынка" : "Market Access Advisor"} href="/resources/market-access-advisor">{ru ? "Требования конкретной страны, порядок сертификации и статус подтверждающих документов." : "Country-specific conformity, certification pathways and evidence status."}</Tool>
      <Tool ru={ru} type={ru ? "Документы и закупка" : "Documents / Buying"} title={ru ? "Поддержка покупателей" : "Buyer Trade Support"} href="/resources/buyer-support">{ru ? "Сертификаты, технические документы, упаковка под вашей маркой, условия сделки и помощь с доставкой." : "Certificates, technical files, OEM packaging, trade terms and shipping support."}</Tool>
    </div>
  </div></section>
}
function Tool({ru,type,title,href,children}:{ru:boolean;type:string;title:string;href:string;children:React.ReactNode}){return <div className="toolCard"><small>{type}</small><h3>{title}</h3><p>{children}</p><Link href={href}>{ru ? "Перейти в раздел «" + title + "»" : "Open " + title} →</Link></div>}
