import { zimbabweProject } from '@/lib/projects';
import ZimbabweProjectCase from '@/components/projects/ZimbabweProjectCase';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

type Props = {
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  title: zimbabweProject.seoTitle,
  description: zimbabweProject.summary,
  alternates: { canonical: '/projects/zimbabwe-sirdc-solar-project' },
  openGraph: {
    title: zimbabweProject.seoTitle,
    description: zimbabweProject.summary,
    url: zimbabweProject.route,
    images: [],
  },
};

export default async function ZimbabweProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ZimbabweProjectCase locale={locale} />;
}
