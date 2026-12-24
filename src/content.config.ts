import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '**/*.md' }),
  schema: z.object({
    date: z.coerce.date(),
    statut: z.string(),
    brouillon: z.boolean().default(false),
  }),
});

const projets = defineCollection({
  loader: glob({ base: './src/content/projets', pattern: '*/index.md' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      resume: z.string(),
      descriptionSociale: z.string().optional(),
      role: z.string(),
      stack: z.array(z.string()).default([]),
      duree: z.string().optional(),
      annee: z.coerce.number().int(),
      type: z.string().optional(),
      resultat: z.string().optional(),
      demoUrl: z.url().optional(),
      repoUrl: z.url().optional(),
      couverture: image(),
      couvertureAlt: z.string(),
      imageSociale: image().optional(),
      galerie: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            legende: z.string().optional(),
          }),
        )
        .default([]),
      ordre: z.number().int().default(100),
      brouillon: z.boolean().default(false),
    }),
});

export const collections = { journal, projets };
