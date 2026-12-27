import ArticleList from '@/components/ArticleList';
import { CATEGORY_SLUGS, listHref, type CategorySlug } from '@/lib/categories';

export const dynamicParams = false;

type Params = { lang: 'en' | 'es'; cat: CategorySlug };

export function generateStaticParams() {
  return Object.keys(CATEGORY_SLUGS).map((cat) => ({ cat }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { lang, cat } = await params;
  return { alternates: { canonical: listHref(lang, cat) } };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { lang, cat } = await params;
  return <ArticleList lang={lang} cat={CATEGORY_SLUGS[cat]} />;
}
