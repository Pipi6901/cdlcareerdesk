import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getGuides, guidePath, SITE } from '../lib/guides';
export async function GET(context: APIContext) {
  const guides = await getGuides();
  return rss({ title: SITE.name, description: SITE.description, site: context.site ?? SITE.url, items: guides.map((guide) => ({ title: guide.data.title, description: guide.data.description, pubDate: guide.data.publishedAt ?? new Date(SITE.published), link: guidePath(guide) })), customData: '<language>en-us</language>' });
}
