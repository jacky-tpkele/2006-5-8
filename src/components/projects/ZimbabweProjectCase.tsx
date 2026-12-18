import { Link } from '@/i18n/navigation';
import { procurementEquipment, productMatches, zimbabweProject } from '@/lib/projects';
import SystemArchitecture from './SystemArchitecture';
import styles from './projects.module.css';

const engineeringChecks = [
  ['PV string voltage', 'The procurement lists 600W / 55V modules but does not state final string count or maximum PV array voltage. Confirm string Voc and inverter DC input limits before selecting the DC breaker and DC SPD.'],
  ['AC system voltage & phase', 'The project includes both single-phase and three-phase inverter systems. Confirm the actual AC voltage and neutral arrangement for each protection and transfer circuit.'],
  ['Breaking capacity', 'The buyer specifies 63A breakers, but the required short-circuit breaking capacity is not stated in the supplied pages. Verify it against the prospective short-circuit current at each installation point.'],
  ['SPD coordination', 'Confirm DC Uoc, AC system voltage, earthing arrangement and the wider lightning / surge-protection design before selecting SPD type and ratings.'],
  ['Automatic transfer logic', 'The specification asks for automatic single- and three-phase changeover compatible with inverter output. Confirm source pair, pole count, neutral switching, transfer logic and inverter-generator / grid behaviour.'],
  ['AVS function', 'The procurement names Digital DIN AVS devices but the supplied pages do not define trip thresholds, delay logic or complete functional requirements. Match only after those details are confirmed.'],
];

const relatedGuides = [
  ['/guides/solar-pv-protection-system-guide#distribution-box-rfq', 'Distribution box RFQ', 'Separate the battery and inverter output panels'],
  ['/guides/pv-combiner-box-guide#combiner-box-rfq', 'PV combiner quote', 'Identify string inputs and output groups'],
  ['/resources', 'Technical Resources', 'Technical guides and standards'],
  ['/resources/application-solutions', 'Application Solutions', 'Solar PV and power distribution solutions'],
  ['/products/dc-mcb', 'DC MCB Products', 'DC circuit breaker selection'],
  ['/products/ats', 'Automatic Transfer Switch', 'ATS product families'],
];

export default function ZimbabweProjectCase({ locale = 'en' }: { locale?: string }) {
  const ru = locale === 'ru';
  return (
    <main className={styles.page} lang="en">
      <section className={styles.projectHero}>
        <div className={`${styles.container} ${styles.projectHeroInner}`}>
          <nav className={styles.breadcrumbsLight} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/projects">Projects</Link><span>/</span><span>Zimbabwe · SIRDC 19/2026</span></nav>
          <span className={styles.eyebrowLight}>ZIMBABWE · PROCUREMENT REQUIREMENTS</span>
          <h1>{zimbabweProject.displayTitle}</h1>
          <p className={styles.officialTitle}>{zimbabweProject.officialTitle}</p>
          <p className={styles.projectLead}>The buyer requested PV modules, inverters, batteries and electrical protection. The available documents establish the tender requirements only. Contract award, delivery and installation remain unverified.</p>
          {ru && <p className={styles.projectLead} lang="ru">Здесь приведены требования закупочной документации SIRDC. Сведения о поставке или монтаже отсутствуют. Подробная спецификация ниже на английском языке.</p>}
          <div className={styles.heroFacts}>
            <div><span>Country</span><strong>Zimbabwe</strong></div>
            <div><span>Reference</span><strong>SIRDC 19/2026</strong></div>
            <div><span>System</span><strong>Solar PV + BESS</strong></div>
            <div><span>Source</span><strong>Buyer specification</strong></div>
          </div>
          <div className={styles.heroActions} lang={ru ? 'ru' : 'en'}>
            <a href="#equipment" className={styles.primaryButton}>{ru ? 'Состав закупки (EN)' : 'Review the equipment list'}</a>
            <a href="#support" className={styles.secondaryButtonLight}>{ru ? 'Отправить спецификацию' : 'Send your own specification'}</a>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <div className={styles.articleLayout}>
          <aside className={styles.toc}>
            <div className={styles.tocInner}>
              <span>ON THIS PAGE</span>
              <a href="#overview">Project overview</a>
              <a href="#equipment">Key equipment</a>
              <a href="#architecture">System architecture</a>
              <a href="#tpkele-scope">TPKELE product fit</a>
              <a href="#boundaries">Scope boundaries</a>
              <a href="#engineering">Engineering checks</a>
              <a href="#guides">Related resources</a>
              <a href="#support">Project support</a>
            </div>
          </aside>

          <article className={styles.article}>
            <section id="overview">
              <span className={styles.eyebrow}>PROJECT OVERVIEW</span>
              <h2>How to read the SIRDC equipment schedule</h2>
              <p>The brief lists a three-phase hybrid inverter, a single-phase hybrid inverter and a single-phase off-grid inverter. It also calls for DC and AC protection, automatic changeover, distribution boards and installation accessories.</p>
              <p>Before requesting a quote, mark the inverter and circuit served by each breaker or transfer switch. A 63 A breaker appears on both sides of the inverter in the schedule. Give the AC and DC devices separate lines and identify the voltage at each position.</p>
              <div className={styles.sourceStrip}><strong>Source basis</strong><span>Buyer-provided Standard Bidding Document, Technical Specification and Compliance Sheet, SIRDC 19/2026. This summary omits order quantities.</span></div>
            </section>

            <section id="equipment">
              <span className={styles.eyebrow}>KEY EQUIPMENT IN THE PROCUREMENT</span>
              <h2>Solar equipment and accessories in the buyer’s specification</h2>
              <p>Ratings below describe the buyer’s request. Ask for the proposed manufacturer and model on each quotation line so any differences can be reviewed.</p>
              <div className={styles.equipmentGrid}>
                {procurementEquipment.map((item) => (
                  <div className={styles.equipmentCard} key={item.title}>
                    <span className={styles.categoryLabel}>{item.category}</span>
                    <h3>{item.title}</h3>
                    <strong>{item.spec}</strong>
                    {item.note ? <p>{item.note}</p> : null}
                  </div>
                ))}
              </div>
            </section>

            <section id="architecture">
              <span className={styles.eyebrow}>PROJECT SYSTEM ARCHITECTURE</span>
              <h2>Protection and changeover functions to identify</h2>
              <p>This overview groups the requested equipment by function. The buyer’s final wiring arrangement still requires a separate single-line diagram.</p>
              <SystemArchitecture />
            </section>

            <section id="tpkele-scope">
              <span className={styles.eyebrow}>TPKELE PRODUCT FIT</span>
              <h2>Compare the requested functions with catalog families</h2>
              <p>The links below open product families for comparison. Confirm individual models against the drawing and tender requirements before including them in an offer.</p>
              <div className={styles.productMatchGrid}>
                {productMatches.map((item) => (
                  <Link href={item.href} className={styles.productMatchCard} key={item.name}>
                    <div className={styles.productMatchBody}>
                      <span className={item.fit === 'direct-family-fit' ? styles.fitDirect : styles.fitConfirm}>{item.fit === 'direct-family-fit' ? 'PRODUCT FAMILY FIT' : 'TECHNICAL CONFIRMATION'}</span>
                      <h3>{item.name}</h3>
                      <div className={styles.procurementLine}><span>Buyer requirement</span><strong>{item.procurementRequirement}</strong></div>
                      <p>{item.role}</p>
                      <span className={styles.textLink}>View TPKELE product family →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section id="boundaries">
              <span className={styles.eyebrow}>PROJECT SCOPE BOUNDARIES</span>
              <h2>Which items should the supplier price?</h2>
              <div className={styles.boundaryGrid}>
                <div className={styles.boundaryCardPrimary}>
                  <h3>Protection and switching to review</h3>
                  <p>DC MCB, DC SPD, AC MCB, AC SPD, automatic transfer switch families and possible AVS / voltage-protection matching.</p>
                </div>
                <div className={styles.boundaryCard}>
                  <h3>Other procurement items</h3>
                  <p>Solar modules, inverters, lithium batteries, battery fuse / holder, busbar, distribution boards, mounting rails, solar and battery cables, trunking, conduit and installation hardware.</p>
                </div>
              </div>
              <p className={styles.microNote}>Ask each bidder to list supplied items, exclusions and proposed substitutes against the same equipment schedule.</p>
            </section>

            <section id="engineering">
              <span className={styles.eyebrow}>BEFORE FINAL MODEL SELECTION</span>
              <h2>Six questions to resolve before ordering</h2>
              <div className={styles.checkGrid}>{engineeringChecks.map(([title, copy]) => <div className={styles.checkCard} key={title}><span>✓</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div>
            </section>

            <section id="guides">
              <span className={styles.eyebrow}>RELATED RESOURCES</span>
              <h2>Prepare the device and panel schedules</h2>
              <div className={styles.linkGrid}>{relatedGuides.map(([href, title, copy]) => <Link href={href} key={href}><strong>{title}</strong><p>{copy}</p><span>Learn more →</span></Link>)}</div>
            </section>

            <section id="support" className={styles.projectSupport}>
              <span className={styles.eyebrow}>PROJECT SUPPORT</span>
              <h2>Working on a Similar Solar PV + Battery Storage Project?</h2>
              <p>Send your own equipment list with the quantities, supply voltages, required protection and delivery country. Mark any proposed substitutions for separate review.</p>
              <div className={styles.supportActions} lang={ru ? 'ru' : 'en'}>
                <Link className={styles.primaryButton} href="/resources/buyer-support#upload">{ru ? 'Прикрепить спецификацию' : 'Attach your specification'}</Link>
                <Link className={styles.outlineButton} href="/contact">{ru ? 'Задать вопрос' : 'Send requirements without files'}</Link>
                <Link className={styles.outlineButton} href="/products">{ru ? 'Каталог' : 'Browse products'}</Link>
                <Link className={styles.outlineButton} href="/products/distribution-boxes/configurator?type=dc&item=dc-mcb">{ru ? 'Собрать щит DC' : 'Configure a DC box'} →</Link>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
