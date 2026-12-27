# BH en Cloudflare, gratis

## Cómo queda
- Web estática (`next build` genera `out/`). Cloudflare la sirve sin gastar CPU.
- `worker/`: solo atiende `/api/*` (admin, newsletter, contacto).
- GitHub Actions: escribe artículos, regenera y despliega (los lunes), y envía la newsletter (domingos).

## 1. Supabase (hazlo aunque no migres)
No sé si estas tablas tienen RLS. Si no lo tienen, cualquiera con la clave pública puede leer
los emails de tus suscriptores. En SQL Editor:

```sql
alter table subscribers      enable row level security;
alter table ingestion_queue  enable row level security;
alter table api_rate_limits  enable row level security;
```
La versión nueva solo accede a ellas desde el servidor, así que no necesitan políticas.
(El panel antiguo de Vercel dejaría de ver la cola.)

## 2. Secretos en GitHub (Settings > Secrets and variables > Actions)
NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY,
GROQ_API_KEY, GEMINI_API_KEY, UNSPLASH_ACCESS_KEY, RESEND_API_KEY,
CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID

El token de Cloudflare se crea con la plantilla "Edit Cloudflare Workers".
CRON_SECRET ya no hace falta.

## 3. Primer despliegue
Con el código en `main`: Actions > Publicar > Run workflow, marcando "Solo regenerar y desplegar".

## 4. Secretos del Worker (Cloudflare > Workers > biohackerage > Settings)
Tipo "Secret": ADMIN_PASSWORD (nueva y larga), NEXT_PUBLIC_SUPABASE_URL,
SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, GROQ_API_KEY, GEMINI_API_KEY

## 5. Probar en la URL *.workers.dev
Portada, un artículo, /es/admin (login, editar), alta en la newsletter y formulario de contacto.
Mira en las métricas del Worker que no haya errores de CPU (sobre todo en el alta, que envía un email).

## 6. Dominio
Añade www.biohackerage.com al Worker y, cuando funcione, borra el proyecto de Vercel.

## A tener en cuenta
- Editar o borrar en el panel no cambia la web hasta el siguiente despliegue (lunes, o a mano en Actions).
- Cloudflare gratis admite 20.000 archivos. El build deja un solo archivo por artículo
  (`scripts/prune-export.mjs`), así que caben unos 19.000. A cambio, el navegador no precarga
  las páginas y verás algún 404 en la consola: es normal.
- Cada build descarga todos los artículos de Supabase. Con miles, vigila la cuota de transferencia.
- GitHub desactiva las tareas programadas de un repo público tras 60 días sin actividad.
- Los logs de Actions de este repo son públicos: no imprimas emails ni claves.
