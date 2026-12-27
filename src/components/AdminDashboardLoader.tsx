'use client';

import { useEffect, useState } from 'react';
import AdminDashboardClient from '@/components/AdminDashboardClient';
import LogoutButton from '@/components/LogoutButton';

/** La página es estática: los datos se piden al Worker, que exige sesión de admin. */
export default function AdminDashboardLoader({ lang }: { lang: string }) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(async (res) => {
        if (res.status === 401) {
          window.location.href = `/${lang}/admin/login`;
          return;
        }
        if (!res.ok) throw new Error((await res.json()).error);
        setData(await res.json());
      })
      .catch((err) => setError(err.message || 'Error de conexión'));
  }, [lang]);

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-400 p-8">{error || 'Cargando…'}</div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tighter">MISSION<span className="text-blue-500">CONTROL</span></h1>
            <p className="text-slate-500 font-medium">Panel de administración bilingüe v1.0</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="bg-slate-900 px-6 py-3 rounded-2xl border border-slate-800">
              <span className="text-slate-500 text-xs font-black uppercase tracking-widest block mb-1">Artículos</span>
              <span className="text-2xl font-black">{data.totalArticles}</span>
            </div>
            <div className="bg-slate-900 px-6 py-3 rounded-2xl border border-slate-800">
              <span className="text-slate-500 text-xs font-black uppercase tracking-widest block mb-1">Productos</span>
              <span className="text-2xl font-black">{data.totalProducts}</span>
            </div>
            <LogoutButton lang={lang} />
          </div>
        </header>

        <AdminDashboardClient lang={lang} recentArticles={data.recentArticles} products={data.products} />
      </div>
    </div>
  );
}
