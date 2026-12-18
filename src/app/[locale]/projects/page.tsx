import ProjectsLanding from '@/components/projects/ProjectsLanding';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { alternateLanguages, localizedPath } from '@/lib/locale-path';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const ru = locale === 'ru';
  const title = ru ? 'Проекты солнечной энергетики и накопления энергии' : 'Solar PV and Battery Storage Projects | Distribution Boxes';
  const description = ru
    ? 'Изучите компоновку щитов AC и DC для Монголии и требования к закупке оборудования в Зимбабве. Пришлите схему для расчёта щитов.'
    : 'Review the AC and DC box layout for a Mongolia storage project and a Zimbabwe solar procurement brief. Send a diagram for a distribution box quote.';
  const canonical = localizedPath('/projects', locale);
  return {
    title, description,
    alternates: { canonical, languages: alternateLanguages('/projects') },
    openGraph: { title, description, url: canonical, images: ['/assets/projects/mongolia-layout-1.webp'] },
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ProjectsLanding locale={locale} />;
}
