import { ARTICLE_PHOTOS } from './photos';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;
export type Topic = 'checks' | 'records' | 'interviews' | 'onboarding';
export const SITE = {
  name: 'CDL Career Desk',
  url: 'https://cdlcareerdesk.com',
  description: 'Practical, sourced guides for U.S. carriers checking CDL drivers, reading records and organizing a clearer hiring process.',
  reviews: 'https://cdlscan.com/',
  reports: 'https://cdlscan-pro.com/',
  published: '2026-12-03T12:00:00+03:00',
};
export const TOPICS: Record<Topic, { label: string; short: string; description: string; image: string }> = {
  checks: { label: 'Driver checks', short: 'Checks', description: 'Confirm the person, organize permissions and resolve conflicting information.', image: '/images/editorial-2.jpg' },
  records: { label: 'Records & reports', short: 'Records', description: 'Read MVRs, PSP records and previous-employer responses in context.', image: '/images/cdl-rules-fmcsa.jpg' },
  interviews: { label: 'Better interviews', short: 'Interviews', description: 'Ask job-related follow-ups that turn a label or a gap into a useful account.', image: '/images/editorial-4.jpg' },
  onboarding: { label: 'Hiring workflow', short: 'Onboarding', description: 'Keep open items, candidate communication and the next handoff visible.', image: '/images/life-on-the-road.jpg' },
};
export const guidePath = (guide: Guide) => `/guides/${guide.data.slug}/`;
export const minutes = (guide: Guide) => Math.max(1, Math.ceil((guide.body ?? '').split(/\s+/).filter(Boolean).length / 220));
export async function getGuides() {
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const slugs = new Set<string>();
  const orders = new Set<number>();
  for (const guide of guides) {
    if (slugs.has(guide.data.slug)) throw new Error(`Duplicate guide: ${guide.data.slug}`);
    slugs.add(guide.data.slug);
    if (orders.has(guide.data.order)) throw new Error(`Duplicate guide order: ${guide.data.order}`);
    orders.add(guide.data.order);
  }
  return guides;
}
export function imageFor(guide: Guide) {
  const photo = ARTICLE_PHOTOS[guide.data.order - 1] ?? ARTICLE_PHOTOS[0];
  return { src: photo.src, alt: photo.alt, width: photo.width, height: photo.height, position: photo.position ?? '50% 50%' };
}
