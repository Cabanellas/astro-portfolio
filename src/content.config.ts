// src/content.config.ts
// Defines your typed content folders. Adding a project/post = adding a .md file
// whose frontmatter matches the schema below. If a field is missing or the wrong
// type, the build fails with a clear, specific error (this is a feature).
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  // glob() = "load every .md file in this folder."
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),                 // one-liner shown on cards
    role: z.string().optional(),         // e.g. "Lead IAM Engineer"
    stack: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),        // manual sort control
    date: z.coerce.date(),
    draft: z.boolean().default(false),   // hide from the live site while writing
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  // `image()` is injected by Astro so heroImage is validated AND optimized via astro:assets.
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: image().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };