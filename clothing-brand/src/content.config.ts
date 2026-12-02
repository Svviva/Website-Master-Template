import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const CATEGORIES = ['tees', 'hoodies', 'bottoms', 'outerwear', 'accessories'] as const;

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(CATEGORIES),
    price: z.number(),
    compareAtPrice: z.number().optional(),
    image: z.string(),
    gallery: z.array(z.string()).optional(),
    colors: z.array(z.object({ name: z.string(), hex: z.string() })).default([]),
    sizes: z.array(z.string()).default([]),
    badge: z.enum(['new', 'limited']).optional(),
    soldOut: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    description: z.string(),
  }),
});

const lookbook = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lookbook' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().default(''),
    looks: z.array(z.object({
      image: z.string(),
      caption: z.string().default(''),
      // Background colour behind the image (useful for cut-out product shots).
      tone: z.enum(['bone', 'gold', 'red', 'green', 'dark']).default('bone'),
      products: z.array(z.string()).default([]),
    })),
  }),
});

const fits = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fits' }),
  schema: z.object({
    image: z.string(),
    // Customer's handle, e.g. "@kofi.fits". Only post photos you have permission to share.
    handle: z.string().default(''),
    caption: z.string().default(''),
    postUrl: z.string().optional(),
    products: z.array(z.string()).default([]),
    date: z.coerce.date(),
    tone: z.enum(['bone', 'gold', 'red', 'green', 'dark']).default('bone'),
    // Sample tiles that ship with the template. Delete them once real fit pics arrive.
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { products, lookbook, fits };
