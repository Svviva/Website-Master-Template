import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const CATEGORIES = ['tees', 'hoodies', 'bottoms', 'outerwear', 'accessories'] as const;

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    name_ar: z.string().default(''),
    category: z.enum(CATEGORIES),
    price: z.number(),
    compareAtPrice: z.number().optional(),
    image: z.string(),
    gallery: z.array(z.string()).optional(),
    colors: z.array(z.object({ name: z.string(), name_ar: z.string().default(''), hex: z.string() })).default([]),
    sizes: z.array(z.string()).default([]),
    badge: z.enum(['new', 'limited']).optional(),
    soldOut: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    description: z.string(),
    description_ar: z.string().default(''),
  }),
});

export const collections = { products };
