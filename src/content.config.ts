import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const courses = defineCollection({
  loader: glob({ pattern: '*/*.{md,mdx}', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    duration: z.string(),
    icon: z.string(),
    order: z.number(),
    description: z.string(),
  }),
});

export const collections = { courses };
