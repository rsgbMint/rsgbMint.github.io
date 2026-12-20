import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      level: z.enum(['basico', 'intermedio', 'avanzado']),
      category: z.string(),
      tags: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      board: z.string().optional(),
      language: z.string().optional(),
      cover: image().optional(),
      repo: z.string().url().optional(),
      demo: z.string().url().optional(),
      featured: z.boolean().default(false),
      // Los borradores se ven en `npm run dev` pero NO se publican
      draft: z.boolean().default(false),
    }),
});

export const collections = { proyectos };
