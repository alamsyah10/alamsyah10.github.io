import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { topics, languages } from './lib/topics.mjs';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    pubDate: z.coerce.date(),
    topic: z.enum(topics),
    lang: z.enum(languages).default('en'),
    tags: z.array(z.string()).default([]),
    illustration: z.enum(['town', 'station', 'computer', 'signal', 'journal', 'calendar', 'tisch', 'wallet']).optional(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { blog };
