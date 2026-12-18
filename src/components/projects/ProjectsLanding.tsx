import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { mongoliaProject, zimbabweProject } from '@/lib/projects';
import { ProjectInquiryActions } from './ProjectInquiryActions';
import { projectSources } from './project-inquiry';
import styles from './projects.module.css';

export default function ProjectsLanding({ locale }: { locale: string }) {
  const ru = locale === 'ru';
  const supportItems = ru ? [
    ['Применение', 'Укажите страну поставки и назначение системы, например солнечная станция, накопитель или резервное питание.'],
    ['Оборудование', 'Укажите модель и количество инверторов, напряжение системы и число фаз, если они известны.'],
    ['Объём поставки', 'Перечислите нужные компоненты и щиты, их количество и оборудование, которое у вас уже есть.'],
    ['Сроки и документы', 'Укажите желаемый срок поставки и документы, которые запросил заказчик.'],
  ] : [
    ['Application', 'Tell us the destination country and whether the system is for solar, battery storage or backup power.'],
    ['Equipment', 'Include inverter models and quantities, system voltage and phase arrangement if known.'],
    ['Supply scope', 'List the boxes or components you need, quantities and any equipment you already have.'],
    ['Timing and documents', 'Include your target delivery date and any documents the customer has requested.'],
  ];
  return (
    <main className={styles.page}>
      <section className={styles.landingHero}>
        <div className={`${styles.container} ${styles.landingHeroInner}`}>
          <nav className={styles.breadcrumbsLight} aria-label={ru ? 'Навигация' : 'Breadcrumb'}><Link href="/">{ru ? 'Главная' : 'Home'}</Link><span>/</span><span>{ru ? 'Проекты' : 'Projects'}</span></nav>
          <span className={styles.eyebrowLight}>{ru ? 'ПРИМЕРЫ ПРОЕКТОВ' : 'PROJECT REFERENCES'}</span>
          <h1>{ru ? 'Щиты для солнечных станций и накопителей' : 'Solar and Battery Storage Distribution Boxes'}</h1>
          <p>{ru
            ? 'Сравните чертёж и состав щитов для объекта в Монголии с закупочной спецификацией SIRDC для Зимбабве.'
            : 'Compare a customer layout and panel parts list from Mongolia with the equipment requirements in a Zimbabwe solar tender.'}</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#featured">{ru ? 'Смотреть примеры' : 'Explore Projects'}</a>
            <a className={styles.secondaryButtonLight} href="#inquiry">{ru ? 'Запросить расчёт' : 'Request a Project Quote'}</a>
          </div>
        </div>
      </section>

      <section id="featured" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div><span className={styles.eyebrow}>{ru ? 'ПРИМЕРЫ' : 'FEATURED REFERENCES'}</span><h2>{ru ? 'Щиты на заказ и требования к закупке' : 'A Custom Box Build and a Procurement Brief'}</h2></div>
            <p>{ru
              ? 'Для Монголии приведены состав щитов AC и DC и чертёж заказчика. Для Зимбабве разобраны требования к защите и автоматическому переключению.'
              : 'Use the Mongolia parts list to compare panel quantities. Use the Zimbabwe brief to identify missing specifications before requesting prices.'}</p>
          </div>

          <Link href={mongoliaProject.route} className={styles.featuredProjectCard}>
            <div className={styles.featuredVisual}>
              <span className={styles.eyebrow}>{ru ? 'Чертёж заказчика · 30 кВт' : 'Customer layout · 30 kW'}</span>
              <Image src={mongoliaProject.hero} alt={ru ? 'Расположение трёх инверторов и щитов на стене' : 'Wall layout of three inverters and the AC and DC boxes'} width={971} height={365} unoptimized />
              <span>{ru ? 'Щит AC · 3 инвертора · Щит DC' : 'AC box · 3 hybrid inverters · DC box'}</span>
            </div>
            <div className={styles.featuredContent}>
              <div className={styles.badgeRow}><span>{ru ? 'Монголия · Улан-Батор' : 'Mongolia · Ulaanbaatar'}</span><span>{ru ? 'Ноябрь 2026' : 'Nov 2026'}</span></div>
              <h3>{ru ? 'Распределительные щиты для солнечной системы с накопителем в Монголии' : mongoliaProject.displayTitle}</h3>
              <p>{ru ? 'Щиты AC и DC для систем 30 и 20 кВт собраны по однолинейной схеме заказчика.' : 'For the 30 kW and 20 kW systems, TPKELE built the distribution boxes. The customer supplied the inverters, batteries and PV modules.'}</p>
              <div className={styles.tagRow}>{(ru ? ['Накопители', 'Щиты DC', 'Щиты AC', 'Щиты на заказ'] : mongoliaProject.tags).map((tag) => <span key={tag}>{tag}</span>)}</div>
              <strong className={styles.textLink}>{ru ? 'Смотреть проект' : 'View project'} →</strong>
            </div>
          </Link>

          <Link href={zimbabweProject.route} className={styles.featuredProjectCard}>
            <div className={styles.featuredVisual}>
              <span className={styles.eyebrow}>{ru ? 'Требования покупателя' : 'Buyer requirements'}</span>
              <strong>SIRDC 19/2026</strong>
              <dl className={styles.brief}>
                <div><dt>{ru ? 'Инверторы' : 'Inverters'}</dt><dd>{ru ? '12, 8 и 5 кВА' : '12, 8 and 5 kVA'}</dd></div>
                <div><dt>{ru ? 'Аккумулятор' : 'Battery'}</dt><dd>{ru ? '48 В · 200 А·ч' : '48 V · 200 Ah'}</dd></div>
                <div><dt>{ru ? 'Переключение' : 'Changeover'}</dt><dd>{ru ? '1 и 3 фазы' : 'Single and three-phase'}</dd></div>
              </dl>
            </div>
            <div className={styles.featuredContent}>
              <div className={styles.badgeRow}><span>{ru ? 'Зимбабве' : 'Zimbabwe'}</span><span>SIRDC 19/2026</span></div>
              <h3>{ru ? 'Требования к закупке оборудования для солнечной системы' : 'Zimbabwe Solar PV and Battery Storage Procurement Brief'}</h3>
              <p>{ru ? 'Разбор перечня оборудования и вопросов к заказчику до подбора конкретных моделей.' : 'Review the buyer’s list and the details to confirm before selecting individual models.'}</p>
              <div className={styles.tagRow}>{(ru ? ['Солнечная энергетика', 'Накопители', 'Защита AC и DC', 'АВР'] : zimbabweProject.tags).map((tag) => <span key={tag}>{tag}</span>)}</div>
              <strong className={styles.textLink}>{ru ? 'Смотреть требования (на английском)' : 'Review procurement requirements'} →</strong>
            </div>
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSoft}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div><span className={styles.eyebrow}>{ru ? 'ПОДГОТОВКА ЗАПРОСА' : 'QUOTE CHECKLIST'}</span><h2>{ru ? 'Что указать в запросе' : 'What to Include in Your Request'}</h2></div>
            <p>{ru ? 'Пришлите имеющиеся данные и отметьте параметры, по которым нужна консультация.' : 'Send the details you have and flag any open questions for technical review.'}</p>
          </div>
          <div className={styles.supportGrid}>{supportItems.map(([title, copy], index) => <div className={styles.supportCard} key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p></div>)}</div>
        </div>
      </section>

      <section id="inquiry" className={styles.section}>
        <div className={styles.container}>
          <h2>{ru ? 'Запросите расчёт для своего проекта' : 'Request a Project Quote'}</h2>
          <ProjectInquiryActions source={projectSources.list} locale={locale} />
          <p><Link className={styles.textLink} href="/contact">{ru ? 'Другие вопросы по проекту' : 'Ask a general project question'} →</Link></p>
        </div>
      </section>
    </main>
  );
}
