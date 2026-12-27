import { PubMedService } from '@/lib/services/pubmed';
import { getSupabaseAdmin } from '@/lib/supabase';

/**
 * POST /api/ingest/batch
 * Enqueues articles for async processing. Returns immediately without doing AI work.
 * The actual processing is handled by GitHub Actions (scripts/jobs/queue.ts).
 * La sesión de admin la exige worker/index.ts.
 */
export async function POST(req: Request) {
  try {
    const { query, count } = await req.json();
    // Cap count to prevent resource exhaustion
    const safeCount = Math.min(Math.max(1, count || 5), 50);

    if (!query) {
      return Response.json({ error: 'query is required' }, { status: 400 });
    }

    const pubmed = new PubMedService();
    const supabase = getSupabaseAdmin();

    // 1. Search PubMed for IDs only (fast, no AI)
    console.log(`📥 Enqueuing batch: ${safeCount} articles for "${query}" in both 'es' and 'en'`);
    const ids = await pubmed.searchStudies(query, safeCount);

    if (ids.length === 0) {
      return Response.json({ message: 'No articles found for this query.', queued: 0 });
    }

    // 2. Save two queue jobs (ES and EN) per article ID
    const jobs = ids.flatMap((pmid) => [
      {
        query,
        locale: 'es',
        pubmed_ids: [pmid],
        status: 'pending',
      },
      {
        query,
        locale: 'en',
        pubmed_ids: [pmid],
        status: 'pending',
      }
    ]);

    const { data, error } = await supabase
      .from('ingestion_queue')
      .insert(jobs)
      .select('id');

    if (error) throw error;

    console.log(`✅ Queued ${data.length} jobs for processing (both Spanish and English).`);

    return Response.json({
      message: `${data.length} jobs (Spanish & English versions) added to the processing queue. Se publicarán en la próxima ejecución de GitHub Actions.`,
      queued: data.length,
      jobIds: data.map((j: { id: string }) => j.id),
    });

  } catch (error: unknown) {
    console.error('Enqueue error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
