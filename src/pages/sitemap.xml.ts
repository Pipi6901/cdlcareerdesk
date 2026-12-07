import type { APIRoute } from 'astro';
import { getGuides, guidePath, SITE, TOPICS } from '../lib/guides';
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL(SITE.url);
  const guides = await getGuides();
  const modified = (guide: (typeof guides)[number]) => guide.data.updatedAt ?? guide.data.publishedAt ?? new Date(SITE.published);
  const newest = (entries: typeof guides) => new Date(Math.max(...entries.map((guide) => modified(guide).getTime())));
  const pages: { path: string; lastmod?: Date }[] = [
    { path: '/', lastmod: newest(guides) },
    { path: '/guides/', lastmod: newest(guides) },
    ...['/about/', '/editorial-policy/', '/contact/', '/privacy/', '/photo-credits/'].map((path) => ({ path })),
    ...Object.keys(TOPICS).map((topic) => ({
      path: `/topics/${topic}/`,
      lastmod: newest(guides.filter((guide) => guide.data.category === topic)),
    })),
    ...guides.map((guide) => ({ path: guidePath(guide), lastmod: modified(guide) })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(({ path, lastmod }) => `<url><loc>${new URL(path, origin).href}</loc>${lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : ''}</url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
