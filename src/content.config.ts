import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Frontmatter is validated by src/lib/posts.ts (valibot) at build time. The collection only compiles the MDX,
// and uses the frontmatter slug as the entry id so posts stay at flat /blog/gov/<slug>/ URLs.
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content',
    generateId: ({ data }) => String(data.slug),
  }),
  schema: z.looseObject({}),
});

export const collections = { posts };
