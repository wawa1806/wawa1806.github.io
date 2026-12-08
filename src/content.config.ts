// Colecciones de contenido: Astro lee los archivos Markdown de src/content/
// y valida su encabezado (frontmatter) con estos esquemas de Zod.
// Si un archivo tiene un campo mal escrito o falta uno obligatorio,
// `npm run build` falla y dice exactamente cuál.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un proyecto = un archivo por idioma, con el mismo nombre en es/ y en/.
// Ej.: proyectos/es/memoria-llm.md y proyectos/en/memoria-llm.md
const proyectos = defineCollection({
  loader: glob({ base: './src/content/proyectos', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string().optional(), // etiqueta corta sobre el título: "LLMs · Fine-tuning"
      summary: z.string(), // una o dos frases para la tarjeta
      date: z.coerce.date(), // fecha de término (o de inicio si está en curso)
      status: z.enum(['terminado', 'en-curso']),
      // 'experiencia' = memoria y práctica (página Experiencia); 'proyecto' = el resto.
      type: z.enum(['proyecto', 'experiencia']).default('proyecto'),
      featured: z.boolean().default(false), // destacado (con diagrama) en la página Proyectos
      home: z.boolean().default(false), // aparece en la página de inicio
      order: z.number().default(99), // menor = más arriba
      stack: z.array(z.string()),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      repo: z.url().optional(),
      privateRepo: z.boolean().default(false), // hay repo, pero privado: ícono de GitHub sin enlace
      report: z.string().optional(), // PDF en public/, p. ej. '/docs/memoria-lukas-estay.pdf'
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      figure: image().optional(), // imagen de la fila (276×145): diagrama en src/assets/diagramas/ o foto
      cover: image().optional(), // imagen grande del caso, Astro la optimiza
      coverAlt: z.string().optional(),
    }),
});

// Una lectura = un solo archivo con la nota en ambos idiomas.
const lecturas = defineCollection({
  loader: glob({ base: './src/content/lecturas', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      author: z.string(),
      kind: z.enum(['libro', 'curso']),
      status: z.enum(['actual', 'terminado', 'pendiente']),
      started: z.coerce.date().optional(),
      url: z.url().optional(),
      // Portada en src/assets/lecturas/. Sin portada se dibuja una tarjeta con el título.
      cover: image().optional(),
      note: z.object({ es: z.string(), en: z.string() }),
    }),
});

// Páginas de texto libre (Sobre mí, Ahora), una por idioma.
const paginas = defineCollection({
  loader: glob({ base: './src/content/paginas', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { proyectos, lecturas, paginas };
