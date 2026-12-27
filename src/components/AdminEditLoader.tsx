'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import AdminEditArticleClient from '@/components/AdminEditArticleClient';

export default function AdminEditLoader({ lang }: { lang: string }) {
  const id = useSearchParams().get('id');
  const [article, setArticle] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/admin/articles/${encodeURIComponent(id ?? '')}`)
      .then(async (res) => {
        if (res.status === 401) {
          window.location.href = `/${lang}/admin/login`;
          return;
        }
        if (!res.ok) throw new Error('Artículo no encontrado');
        setArticle((await res.json()).data);
      })
      .catch((err) => setError(err.message));
  }, [id, lang]);

  if (!article) return <div className="min-h-screen bg-zinc-950 text-zinc-400 p-8">{error || 'Cargando…'}</div>;
  return <AdminEditArticleClient article={article} lang={lang} />;
}
