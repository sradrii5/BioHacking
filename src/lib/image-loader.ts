/** Sin servidor de imágenes: Unsplash ya redimensiona por parámetros. */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!/^https:\/\/(images|plus)\.unsplash\.com\//.test(src)) return src;
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality ?? 75));
  url.searchParams.set('auto', 'format');
  return url.toString();
}
