import { MetadataRoute } from 'next';
import { getArticles } from '@/lib/content';

export const dynamic = 'force-static';

/**
 * Dynamic Sitemap Generator for Biohacker Age
 * This file automatically informs Google about all our articles and legal pages.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.biohackerage.com';

  // 1. Static Pages
  const staticPages = [
    '',
    '/es',
    '/en',
    '/es/legal/privacy',
    '/es/legal/terms',
    '/es/legal/disclaimer',
    '/en/legal/privacy',
    '/en/legal/terms',
    '/en/legal/disclaimer',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' || route === '/es' || route === '/en' ? 1 : 0.5,
  }));

  // 2. Categories
  const categories = ['Protocolos', 'Recomendaciones', 'Ciencia'];
  const categoryEntries: MetadataRoute.Sitemap = [];
  
  ['es', 'en'].forEach(lang => {
    categories.forEach(cat => {
      categoryEntries.push({
        url: `${baseUrl}/${lang}/category/${cat.toLowerCase()}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });
  });

  const articles = await getArticles();

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => {
    const lang = article.seo_metadata?.locale || 'es';
    return {
      url: `${baseUrl}/${lang}/${article.slug}`,
      lastModified: new Date(article.created_at),
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });

  return [...staticEntries, ...categoryEntries, ...articleEntries];
}
