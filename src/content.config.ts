import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // The Red Pen signature for an entry: a before → after pair, e.g. 29.17 s → 0.13 s.
    strike: z.object({ from: z.string(), to: z.string() }).optional(),
    // Number of figures, shown in the page's spec footer.
    images: z.number().optional(),
  }),
});

export const collections = { journal };
