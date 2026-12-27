'use client';

import { useEffect } from 'react';
import { listHref, CATEGORY_SLUGS, type CategorySlug } from '@/lib/categories';

/** Mantiene vivos los enlaces antiguos (?cat=Ciencia&page=2). */
export default function LegacyQueryRedirect({ lang }: { lang: string }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('cat')?.toLowerCase();
    const cat = slug && slug in CATEGORY_SLUGS ? CATEGORY_SLUGS[slug as CategorySlug] : undefined;
    const page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);
    if (cat || page > 1) window.location.replace(listHref(lang, cat, page));
  }, [lang]);
  return null;
}
