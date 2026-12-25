import { defineCollection, z } from 'astro:content';

const stories = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    lastmod: z.date().optional(),
    author: z.string().default('MiMaji Foundation'),
    category: z.enum(['impact', 'data', 'community', 'news', 'explainer']),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageWidth: z.number().optional(),
    imageHeight: z.number().optional(),
    tags: z.array(z.string()).optional(),
    readingTime: z.string().optional(),
    canonical: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { stories };
