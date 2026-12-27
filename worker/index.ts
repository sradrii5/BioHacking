/**
 * Solo atiende /api/*. El resto de la web son archivos estáticos que
 * Cloudflare sirve sin ejecutar código (y sin gastar CPU).
 */
import { ADMIN_COOKIE, SESSION_SECONDS, createSessionToken, isCorrectPassword, isValidSessionToken } from '@/lib/auth';
import { handleAdmin } from './admin';
import { POST as contact } from './contact';
import { POST as subscribe } from './subscribe';
import { POST as unsubscribe } from './unsubscribe';
import { POST as generateSocial } from './generate-social';
import { POST as ingestBatch } from './ingest-batch';

const publicPosts: Record<string, (req: Request) => Promise<Response>> = {
  '/api/contact': contact,
  '/api/newsletter/subscribe': subscribe,
  '/api/newsletter/unsubscribe': unsubscribe,
};

function readCookie(request: Request, name: string): string | undefined {
  const match = (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match?.[1];
}

function sessionCookie(request: Request, value: string, maxAge: number): string {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `${ADMIN_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

async function login(request: Request): Promise<Response> {
  if (request.method === 'DELETE') {
    return Response.json({ success: true }, { headers: { 'Set-Cookie': sessionCookie(request, '', 0) } });
  }
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 });
  if (!process.env.ADMIN_PASSWORD) {
    return Response.json({ error: 'ADMIN_PASSWORD not configured' }, { status: 500 });
  }
  const { password } = (await request.json()) as { password?: unknown };
  if (!(await isCorrectPassword(password))) {
    return Response.json({ error: 'Contraseña incorrecta' }, { status: 401 });
  }
  const token = await createSessionToken();
  return Response.json({ success: true }, { headers: { 'Set-Cookie': sessionCookie(request, token, SESSION_SECONDS) } });
}

async function route(request: Request): Promise<Response> {
  const { pathname } = new URL(request.url);

  if (pathname in publicPosts) {
    if (request.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 });
    return publicPosts[pathname](request);
  }
  if (pathname === '/api/admin/auth') return login(request);

  // A partir de aquí, todo exige sesión de admin.
  if (!(await isValidSessionToken(readCookie(request, ADMIN_COOKIE)))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (request.method === 'POST' && pathname === '/api/ingest/batch') return ingestBatch(request);
  if (request.method === 'POST' && pathname === '/api/admin/generate-social') return generateSocial(request);
  if (pathname.startsWith('/api/admin/')) return handleAdmin(request, pathname.slice('/api/admin/'.length));
  return Response.json({ error: 'Not found' }, { status: 404 });
}

export default {
  async fetch(request: Request): Promise<Response> {
    try {
      return await route(request);
    } catch (error) {
      console.error(error);
      return Response.json({ error: 'Error interno' }, { status: 500 });
    }
  },
};
