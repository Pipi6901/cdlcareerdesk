import type { APIRoute } from 'astro';
import { SITE } from '../lib/guides';
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site ?? SITE.url).href}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
