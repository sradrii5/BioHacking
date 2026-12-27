import AdminDashboardLoader from '@/components/AdminDashboardLoader';

export default async function AdminPage({ params }: { params: Promise<{ lang: 'en' | 'es' }> }) {
  const { lang } = await params;
  return <AdminDashboardLoader lang={lang} />;
}
