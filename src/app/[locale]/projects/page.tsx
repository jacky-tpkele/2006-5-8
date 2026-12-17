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
    ? 'Примеры проектов в Монголии и Зимбабве. Сравните комплектацию щитов и пришлите схему для расчёта собственного проекта.'
    : 'See solar and battery projects in Mongolia and Zimbabwe. Review the scope of supply and send a diagram for a distribution box quote.';
  const canonical = localizedPath('/projects', locale);
  return {
    title, description,
    alternates: { canonical, languages: alternateLanguages('/projects') },
    openGraph: { title, description, url: canonical, images: ['/assets/projects/projects-og.jpg'] },
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ProjectsLanding locale={locale} />;
}
