/**
 * Sesión de admin: cookie "<caducidad>.<firma HMAC>".
 * La firma usa ADMIN_PASSWORD, así que cambiarla cierra las sesiones abiertas.
 * Usa Web Crypto para funcionar tanto en el proxy como en las rutas.
 */
export const ADMIN_COOKIE = 'admin_session';
export const SESSION_SECONDS = 60 * 60 * 24 * 7; // 7 días

const encoder = new TextEncoder();

async function hmac(key: string, message: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(message));
  return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Comparación en tiempo constante. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function isCorrectPassword(password: unknown): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof password !== 'string') return false;
  // Se comparan los HMAC para no revelar la longitud de la contraseña.
  return safeEqual(await hmac(expected, password), await hmac(expected, expected));
}

export async function createSessionToken(): Promise<string> {
  const key = process.env.ADMIN_PASSWORD;
  if (!key) throw new Error('ADMIN_PASSWORD not configured');
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return `${expires}.${await hmac(key, `admin:${expires}`)}`;
}

export async function isValidSessionToken(token: string | undefined): Promise<boolean> {
  const key = process.env.ADMIN_PASSWORD;
  if (!key || !token) return false;
  const [expires, signature, ...rest] = token.split('.');
  if (!expires || !signature || rest.length > 0) return false;
  if (!(Number(expires) > Date.now() / 1000)) return false;
  return safeEqual(signature, await hmac(key, `admin:${expires}`));
}
