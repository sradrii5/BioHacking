import { Suspense } from 'react';
import AdminEditLoader from '@/components/AdminEditLoader';

export default async function EditArticlePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return (
    <Suspense>
      <AdminEditLoader lang={lang} />
    </Suspense>
  );
}
