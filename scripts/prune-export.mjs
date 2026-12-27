// Cloudflare gratis admite 20.000 archivos. Next genera ~9 por artículo;
// los .txt solo sirven para precargar la navegación, así que se quitan y queda el .html.
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

for (const lang of ['es', 'en']) {
  const root = join('out', lang);
  for (const file of readdirSync(root).filter((f) => f.endsWith('.html'))) {
    const page = join(root, file.slice(0, -'.html'.length));
    rmSync(`${page}.txt`, { force: true });
    if (!existsSync(page)) continue;
    for (const entry of readdirSync(page).filter((f) => f.startsWith('__next'))) {
      rmSync(join(page, entry), { recursive: true });
    }
    if (readdirSync(page).length === 0) rmSync(page, { recursive: true });
  }
}
