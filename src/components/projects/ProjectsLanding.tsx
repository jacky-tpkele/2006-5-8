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
        <Image
          src="/assets/projects/landing-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroBackground}
        />
        <div className={styles.heroShade} />
        <div className={`${styles.container} ${styles.landingHeroInner}`}>
          <nav className={styles.breadcrumbsLight} aria-label={ru ? 'Навигация' : 'Breadcrumb'}><Link href="/">{ru ? 'Главная' : 'Home'}</Link><span>/</span><span>{ru ? 'Проекты' : 'Projects'}</span></nav>
          <span className={styles.eyebrowLight}>{ru ? 'ПРИМЕРЫ ПРОЕКТОВ' : 'PROJECT REFERENCES'}</span>
          <h1>{ru ? 'Электрическая защита в реальных проектах' : 'Electrical Protection in Real Project Contexts'}</h1>
          <p>{ru
            ? 'Посмотрите, как однолинейная схема заказчика определяет состав щитов, а перечень оборудования помогает уточнить требования к закупке.'
            : 'See how a customer’s single-line diagram shaped a distribution box build and which questions a buyer’s equipment list leaves open.'}</p>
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
              ? 'В проекте из Монголии показаны изготовленные щиты. В примере из Зимбабве разобраны требования покупателя к оборудованию.'
              : 'The Mongolia case shows the boxes built for the customer. The Zimbabwe example reviews the equipment requested in a procurement brief.'}</p>
          </div>

          <Link href={mongoliaProject.route} className={styles.featuredProjectCard}>
            <div className={styles.featuredVisual}>
              <Image src="/assets/projects/mongolia-layout-2.webp" alt={ru ? 'Компоновка оборудования в Монголии' : 'Mongolia distribution box layout'} fill sizes="(max-width: 900px) 100vw, 55vw" />
            </div>
            <div className={styles.featuredContent}>
              <div className={styles.badgeRow}><span>{ru ? 'Монголия · Улан-Батор' : 'Mongolia · Ulaanbaatar'}</span><span>{ru ? 'Ноябрь 2026' : 'Nov 2026'}</span></div>
              <h3>{ru ? 'Распределительные щиты для солнечной системы с накопителем в Монголии' : mongoliaProject.displayTitle}</h3>
              <p>{ru ? 'Щиты AC и DC для систем 30 и 20 кВт собраны по однолинейной схеме заказчика.' : 'DC and AC distribution boxes for 30kW and 20kW hybrid solar and battery systems, built to the customer’s single-line diagram.'}</p>
              <div className={styles.tagRow}>{(ru ? ['Накопители', 'Щиты DC', 'Щиты AC', 'Щиты на заказ'] : mongoliaProject.tags).map((tag) => <span key={tag}>{tag}</span>)}</div>
              <strong className={styles.textLink}>{ru ? 'Смотреть проект' : 'View project'} →</strong>
            </div>
          </Link>

          <Link href={zimbabweProject.route} className={styles.featuredProjectCard}>
            <div className={styles.featuredVisual}>
              <Image src={zimbabweProject.hero} alt="" fill sizes="(max-width: 900px) 100vw, 55vw" />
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
