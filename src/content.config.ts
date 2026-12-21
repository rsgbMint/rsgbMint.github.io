import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

const level = z.enum(['basico', 'intermedio', 'avanzado']);

/**
 * Cada proyecto o apunte vive en su carpeta: index.md (español) y, opcionalmente,
 * index.en.md (inglés). El id es el nombre de la carpeta, más "@en" para la versión en inglés.
 */
const pattern = '**/index*.{md,mdx}';
const generateId = ({ entry }: { entry: string }) => {
  const m = entry.match(/^(.*?)\/?index(\.en)?\.mdx?$/);
  return m ? `${m[1]}${m[2] ? '@en' : ''}` : entry;
};

/** Proyectos: trabajos importantes, contados como caso (problema → arquitectura → resultados). */
const proyectos = defineCollection({
  loader: glob({ pattern, base: './src/content/proyectos', generateId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      level,
      category: z.string(),
      hdl: z.string().optional(),
      fpga: z.string().optional(),
      toolchain: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      repo: z.string().optional(),
      demo: z.string().optional(),
      stamp: z.string().optional(), // sello en la tabla, p. ej. "FINANCIADO", "1.er PUESTO"
      org: z.string().optional(), // si se hizo dentro de una organización, p. ej. "FPGAeduDesign"
      role: z.string().optional(), // tu rol en ese proyecto
      featured: z.boolean().default(false),
      draft: z.boolean().default(false), // visible en `npm run dev`, oculto al publicar
    }),
});

/** Apuntes: tutoriales cortos (MUX, divisor, flip-flops…). */
const apuntes = defineCollection({
  loader: glob({ pattern, base: './src/content/apuntes', generateId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      category: z.string(),
      level: level.default('basico'),
      hdl: z.string().optional(),
      language: z.string().optional(), // compatibilidad con apuntes antiguos
      tags: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      cover: image().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

/** Productos: placas y desarrollos propios (src/data/productos.yaml). */
const productos = defineCollection({
  loader: file('./src/data/productos.yaml'),
  schema: z.object({
    name: z.string(),
    fpga: z.string(),
    luts: z.number(),
    features: z.string(),
    features_en: z.string().optional(), // periféricos en inglés
    level: z.string().optional(),
    url: z.string(),
  }),
});

/** Publicaciones (src/data/publicaciones.yaml). */
const publicaciones = defineCollection({
  loader: file('./src/data/publicaciones.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    type: z.enum(['artículo', 'congreso', 'tesis', 'póster', 'otro']).default('congreso'),
    doi: z.string().optional(),
    url: z.string().optional(),
    pdf: z.string().optional(),
    status: z.string().optional(), // p. ej. "en revisión"; vacío cuando ya está publicada
  }),
});

/** Reconocimientos: concursos, fondos, becas (src/data/reconocimientos.yaml). */
const reconocimientos = defineCollection({
  loader: file('./src/data/reconocimientos.yaml'),
  schema: z.object({
    year: z.number(),
    title: z.string(),
    title_en: z.string().optional(),
    org: z.string(),
    org_en: z.string().optional(),
    note: z.string().optional(), // tu rol o un comentario breve
    note_en: z.string().optional(),
    type: z.enum(['premio', 'financiamiento', 'beca', 'mención', 'otro']),
    result: z.string().optional(), // "1.er puesto", "S/ 50 000", …
    project: reference('proyectos').optional(),
    url: z.string().optional(),
  }),
});

export const collections = { proyectos, apuntes, productos, publicaciones, reconocimientos };
