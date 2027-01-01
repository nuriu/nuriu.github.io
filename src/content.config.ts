import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/products" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    label: z.string(),
    order: z.number().default(0),
    cta: z.object({
      text: z.string(),
      href: z.string(),
    }),
    features: z.array(z.object({
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
    })).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

// The front matter is the one Hexo used, so posts from the old site are copied over unchanged.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    // Hexo writes 2016.03.13. It is read as that day in UTC, so the address does not depend on the build machine.
    date: z.preprocess((value) => typeof value === 'string' ? value.replaceAll('.', '-') : value, z.coerce.date()),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).min(1),
  }),
});

export const collections = { products, blog };
