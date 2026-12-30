export const standardsFaqs=[
{q:"Does product relevance mean every TPKELE model is certified to that standard?",a:"No. Product relevance is a technical navigation aid. Model-specific conformity requires the applicable certificate, test report and scope check."},
{q:"Why are installation and application standards included with product standards?",a:"Because buyers and engineers often need to understand both the device standard and the system-level rules that affect selection, coordination, installation and commissioning. The database labels each reference type so these are not confused."},
{q:"Why do some records say Scope Check Required?",a:"Because product name alone is not enough. Voltage, intended users, installation environment, assembly design and product construction can change which standard applies."},
{q:"Why not publish the full IEC or UL text?",a:"Standards are copyrighted publications. This database provides TPKELE-written summaries and official-source links rather than reproducing full standard text."},
{q:"Where do I check Saudi Arabia, EU, Brazil or another market's certification requirements?",a:"Use the TPKELE Market Access Advisor. The Standards Database focuses on technical standards and engineering context, not country-level conformity assessment."}
];
export const ruStandardsFaqs = [
  {
    q: "Если продукция указана рядом со стандартом, сертифицированы ли по нему все модели TPKELE?",
    a: "Нет. Перечень продукции помогает ориентироваться в технической документации. Для подтверждения соответствия конкретной модели нужно проверить сертификат, протокол испытаний и область их действия.",
  },
  {
    q: "Зачем наряду со стандартами на продукцию приведены стандарты по монтажу и применению?",
    a: "При закупке и проектировании важны как требования к самому устройству, так и правила для системы в целом. Они влияют на выбор, согласование устройств, монтаж и ввод в эксплуатацию. Для каждого документа в базе указан его тип.",
  },
  {
    q: "Что означает отметка «Уточнить применимость»?",
    a: "Одного названия продукции недостаточно. Выбор стандарта может зависеть от напряжения, категории пользователей, условий установки, конструкции комплектного устройства и самого изделия.",
  },
  {
    q: "Почему в базе нет полных текстов стандартов IEC и UL?",
    a: "Тексты стандартов защищены авторским правом. В базе опубликованы краткие описания, подготовленные TPKELE, и ссылки на официальные источники.",
  },
  {
    q: "Где проверить требования к сертификации в Саудовской Аравии, ЕС, Бразилии или на другом рынке?",
    a: "Воспользуйтесь сервисом TPKELE для проверки требований рынка. База стандартов посвящена техническим нормам и их применению. Оценка соответствия в конкретной стране рассматривается отдельно.",
  },
];

export default function StandardsFaq({ ru = false }: { ru?: boolean }){return <section className="contentSection faqSection"><div className="container"><div className="eyebrow">{ru ? "Частые вопросы" : "FAQ"}</div><h2 className="sectionTitle">{ru ? "Как пользоваться базой" : "How to Use This Database"}</h2>{(ru ? ruStandardsFaqs : standardsFaqs).map((x)=><details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div></section>}
