import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(20).max(110),
    description: z.string().min(60).max(200),
    category: z.enum(['checks', 'records', 'interviews', 'onboarding']),
    order: z.number().int().min(1).max(14),
    publishedAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    takeaways: z.array(z.string()).length(3),
    sources: z.array(z.object({ title: z.string(), url: z.url() })).min(2),
  }),
});
export const collections = { guides };
