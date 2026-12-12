import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Optional before → after pair shown under the title, e.g. 29.17 s → 0.13 s.
    strike: z.object({ from: z.string(), to: z.string() }).optional(),
    // Shown as a label before the post on the Writing page.
    topic: z.enum(['Hardware', 'Software']),
    // The picture shown when the post is shared (LinkedIn and others): a 1200 x 630 file in public/share/.
    share: z.object({ src: z.string(), alt: z.string() }).optional(),
    // Number of figures, shown in the page's spec footer.
    images: z.number().optional(),
  }),
});

export const collections = { journal };
