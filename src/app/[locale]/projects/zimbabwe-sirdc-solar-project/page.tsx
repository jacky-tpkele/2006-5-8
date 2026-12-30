import { alternateLanguages, localizedPath } from '@/lib/locale-path';
import { getZimbabweProject } from '@/lib/projects';
import ZimbabweProjectCase from '@/components/projects/ZimbabweProjectCase';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { seoTitle: title, summary: description, route } = getZimbabweProject(locale);
  const canonical = localizedPath(route, locale);
  return {
    title, description,
    alternates: { canonical, languages: alternateLanguages(route) },
    openGraph: { title, description, url: canonical, images: [] },
    twitter: { card: 'summary', title, description },
  };
}

export default async function ZimbabweProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ZimbabweProjectCase locale={locale} />;
}
