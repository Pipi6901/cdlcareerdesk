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
  for (const guide of guides) {
    if (slugs.has(guide.data.slug)) throw new Error(`Duplicate guide: ${guide.data.slug}`);
    slugs.add(guide.data.slug);
  }
  return guides;
}
const guideImages = [
  ['/images/editorial-2.jpg', 'Electronic logging equipment inside a commercial truck cab'],
  ['/images/cdl-rules-fmcsa.jpg', 'A weigh station sign beside Interstate 95'],
  ['/images/getting-your-cdl.jpg', 'An American truck-driving school tractor and trailer'],
  ['/images/pay-jobs.jpg', 'A semi-truck on a mountain highway'],
  ['/images/accidents-road-news.jpg', 'Traffic moving through an Interstate 95 work zone'],
  ['/images/editorial-4.jpg', 'A row of white day-cab tractors'],
  ['/images/editorial-1.jpg', 'Commercial trucks lined up at a staging area'],
  ['/images/carrier-news.jpg', 'A commercial truck parked outside a warehouse'],
  ['/images/editorial-5.jpg', 'A tractor-trailer on an American highway'],
  ['/images/editorial-3.jpg', 'Commercial tractor trucks parked together'],
  ['/images/owner-operator.jpg', 'A red tractor and white trailer travelling in Florida'],
  ['/images/life-on-the-road.jpg', 'Trucks and parked vehicles at a Minnesota truck stop at twilight'],
] as const;
export function imageFor(guide: Guide) {
  const [src, alt] = guideImages[guide.data.order - 1] ?? guideImages[0];
  return { src, alt };
}
