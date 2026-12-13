import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const cta = z.object({
  label: z.string(),
  href: z.string(),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    category: z.string(),
    tagline: z.string(),
    audience: z.string(),
    summary: z.string(),
    icon: z.enum(['book', 'robot']),
    order: z.number(),
    bullets: z.array(z.string()).length(4),
    mock: z.enum(['case-workbench', 'filing-board']),
    hero: z.object({
      eyebrow: z.string(),
      title: z.string(),
      subtitle: z.string(),
      description: z.string(),
      primaryCta: cta,
      secondaryCta: cta,
    }),
    pains: z.object({
      before: z.object({ title: z.string(), items: z.array(z.string()) }),
      after: z.object({ title: z.string(), items: z.array(z.string()) }),
    }),
    features: z.array(z.object({ title: z.string(), description: z.string() })).length(4),
    delivery: z.array(z.object({ title: z.string(), description: z.string() })).length(3),
    finalCta: z.object({
      title: z.string(),
      description: z.string(),
      label: z.string(),
      href: z.string(),
    }),
    seo: z.object({ title: z.string(), description: z.string() }).optional(),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    client: z.string(),
    scene: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).min(2).max(4),
    order: z.number().default(0),
    draft: z.boolean().default(false),
    seo: z.object({ title: z.string(), description: z.string() }).optional(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    description: z.string(),
    updatedAt: z.string(),
    order: z.number().default(0),
  }),
});

export const collections = { products, cases, legal };
