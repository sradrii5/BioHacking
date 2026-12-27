import ArticleList from '@/components/ArticleList';
import { getListArticles } from '@/lib/content';
import { ARTICLES_PER_PAGE, CATEGORY_SLUGS, listHref, type CategorySlug } from '@/lib/categories';

export const dynamicParams = false;

type Params = { lang: 'en' | 'es'; cat: CategorySlug; page: string };

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const all = await Promise.all(
    Object.entries(CATEGORY_SLUGS).map(async ([cat, name]) => {
      const list = await getListArticles(params.lang, name);
      const total = Math.max(1, Math.ceil(list.length / ARTICLES_PER_PAGE));
      return Array.from({ length: total }, (_, i) => ({ cat, page: String(i + 1) }));
    }),
  );
  return all.flat();
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { lang, cat, page } = await params;
  return { alternates: { canonical: listHref(lang, cat, Number(page)) } };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { lang, cat, page } = await params;
  return <ArticleList lang={lang} cat={CATEGORY_SLUGS[cat]} currentPage={Number(page)} />;
}
