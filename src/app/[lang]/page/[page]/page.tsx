import ArticleList from '@/components/ArticleList';
import { getListArticles } from '@/lib/content';
import { ARTICLES_PER_PAGE, listHref } from '@/lib/categories';

export const dynamicParams = false;

type Params = { lang: 'en' | 'es'; page: string };

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const total = Math.max(1, Math.ceil((await getListArticles(params.lang)).length / ARTICLES_PER_PAGE));
  return Array.from({ length: total }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { lang, page } = await params;
  return { alternates: { canonical: listHref(lang, undefined, Number(page)) } };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { lang, page } = await params;
  return <ArticleList lang={lang} currentPage={Number(page)} />;
}
