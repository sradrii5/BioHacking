/**
 * Datos de la web, leídos una sola vez durante `next build`.
 * Si Supabase falla, el build falla: mejor no publicar una web vacía.
 */
import { getSupabaseAdmin } from '@/lib/supabase';

const PAGE = 1000; // máximo de filas por consulta en Supabase

async function loadArticles(): Promise<any[]> {
  const supabase = getSupabaseAdmin();
  const all: any[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from('articles')
      .select('*, studies (*)')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`Supabase (articles): ${error.message}`);
    all.push(...(data ?? []));
    if (!data || data.length < PAGE) return all;
  }
}

async function loadProducts(): Promise<any[]> {
  const { data, error } = await getSupabaseAdmin().from('products').select('*');
  if (error) throw new Error(`Supabase (products): ${error.message}`);
  return data ?? [];
}

let articles: Promise<any[]> | undefined;
let products: Promise<any[]> | undefined;

export const getArticles = () => (articles ??= loadArticles());
export const getProducts = () => (products ??= loadProducts());

export async function getListArticles(lang: string, category?: string) {
  return (await getArticles()).filter(
    (a) =>
      a.seo_metadata?.locale === lang &&
      (!category || category === 'Recomendaciones' || a.seo_metadata?.category === category),
  );
}
