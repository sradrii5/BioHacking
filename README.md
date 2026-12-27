# BioHackerAge

Web estática (Next.js) en Cloudflare Workers, con un Worker pequeño para `/api/*` y datos en Supabase.

- **Publicar** (GitHub Actions): los lunes escribe artículos y despliega; también despliega con cada push a `main`.
- **Newsletter semanal** (GitHub Actions): los domingos, si hay artículos nuevos.
- Secretos y configuración: ver `MIGRACION-CLOUDFLARE.md`.

```bash
npm install
npm run dev
```
