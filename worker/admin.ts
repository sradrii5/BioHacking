/** API del panel. worker/index.ts ya ha comprobado la sesión antes de llegar aquí. */
import { getSupabaseAdmin } from '@/lib/supabase';

const json = Response.json;
const PAGE = 50;
const ARTICLE_LIST = 'id, title, created_at, trust_score, seo_metadata, slug';
const QUEUE_LIST = 'id, query, locale, status, error_message, created_at, processed_at';
const PRODUCT_FIELDS = ['name', 'description', 'affiliate_link', 'price_point', 'keywords', 'image_url', 'lang'];

function check<T extends { error: { message: string } | null }>(result: T): T {
  if (result.error) throw new Error(result.error.message);
  return result;
}

const listArticles = (offset: number) =>
  getSupabaseAdmin()
    .from('articles')
    .select(ARTICLE_LIST)
    .order('created_at', { ascending: false })
    .range(offset, offset + PAGE - 1);

export async function handleAdmin(request: Request, path: string): Promise<Response> {
  const db = getSupabaseAdmin();
  const { method } = request;
  const url = new URL(request.url);
  const article = path.match(/^articles\/([0-9a-f-]{36})$/i);
  const retry = path.match(/^queue\/([\w-]+)\/retry$/);

  if (method === 'GET' && path === 'dashboard') {
    const [totalArticles, recent, products] = await Promise.all([
      db.from('articles').select('id', { count: 'exact', head: true }),
      listArticles(0),
      db.from('products').select('*').order('created_at', { ascending: false }),
    ]);
    check(totalArticles);
    const productRows = check(products).data ?? [];
    return json({
      totalArticles: totalArticles.count ?? 0,
      totalProducts: productRows.length,
      recentArticles: check(recent).data ?? [],
      products: productRows,
    });
  }

  if (method === 'GET' && path === 'articles') {
    const offset = Math.max(0, parseInt(url.searchParams.get('offset') || '0', 10) || 0);
    return json({ data: check(await listArticles(offset)).data });
  }

  if (article) {
    const id = article[1];
    if (method === 'GET') {
      const { data } = await db.from('articles').select('*').eq('id', id).single();
      return data ? json({ data }) : json({ error: 'Not found' }, { status: 404 });
    }
    if (method === 'DELETE') {
      check(await db.from('articles').delete().eq('id', id));
      return json({ success: true });
    }
    if (method === 'PATCH') {
      const { title, tl_dr, content, trust_score, category } = (await request.json()) as any;
      const payload: Record<string, unknown> = { title, tl_dr, content_html: content, trust_score };
      if (category) {
        const { data: current } = await db.from('articles').select('seo_metadata').eq('id', id).single();
        payload.seo_metadata = { ...(current?.seo_metadata || {}), category };
      }
      const { data } = check(await db.from('articles').update(payload).eq('id', id).select().single());
      return json({ success: true, data });
    }
  }

  if (path === 'products') {
    if (method === 'GET') {
      return json({ success: true, data: check(await db.from('products').select('*')).data });
    }
    if (method === 'POST') {
      const body = (await request.json()) as Record<string, unknown>;
      const product = Object.fromEntries(PRODUCT_FIELDS.filter((k) => k in body).map((k) => [k, body[k]]));
      const { data } = check(await db.from('products').insert([product]).select().single());
      return json({ success: true, data });
    }
    if (method === 'DELETE') {
      check(await db.from('products').delete().eq('id', url.searchParams.get('id')));
      return json({ success: true });
    }
  }

  if (method === 'GET' && path === 'queue') {
    const { data } = check(
      await db.from('ingestion_queue').select(QUEUE_LIST).order('created_at', { ascending: false }).limit(20),
    );
    return json({ data });
  }

  if (method === 'DELETE' && path === 'queue/clear') {
    check(await db.from('ingestion_queue').delete().in('status', ['done', 'failed']));
    return json({ success: true });
  }

  if (method === 'POST' && retry) {
    check(await db.from('ingestion_queue').update({ status: 'pending', error_message: null }).eq('id', retry[1]));
    return json({ success: true });
  }

  return json({ error: 'Not found' }, { status: 404 });
}
