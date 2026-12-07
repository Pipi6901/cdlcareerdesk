import type { APIRoute } from 'astro';
import { getGuides, guidePath, SITE, TOPICS } from '../lib/guides';
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL(SITE.url);
  const guides = await getGuides();
  const paths = ['/', '/guides/', '/about/', '/editorial-policy/', '/contact/', '/privacy/', '/photo-credits/', ...Object.keys(TOPICS).map((topic) => `/topics/${topic}/`), ...guides.map(guidePath)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${new URL(path, origin).href}</loc></url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
