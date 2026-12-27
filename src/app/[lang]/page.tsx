import ArticleList from '@/components/ArticleList';

export default async function Home({ params }: { params: Promise<{ lang: 'en' | 'es' }> }) {
  const { lang } = await params;
  return <ArticleList lang={lang} />;
}
