export const CATEGORY_SLUGS = {
  protocolos: 'Protocolos',
  recomendaciones: 'Recomendaciones',
  ciencia: 'Ciencia',
} as const;

export type CategorySlug = keyof typeof CATEGORY_SLUGS;

export const ARTICLES_PER_PAGE = 16;

export function listHref(lang: string, cat?: string, page = 1): string {
  const base = cat ? `/${lang}/category/${cat.toLowerCase()}` : `/${lang}`;
  if (page <= 1) return base;
  return cat ? `${base}/${page}` : `/${lang}/page/${page}`;
}
