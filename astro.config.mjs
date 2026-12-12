// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { GLOSSARY } from './src/lib/glossary.ts';
import { getAllPosts } from './src/lib/posts.ts';
import { remarkGlossary } from './src/lib/remark-glossary.ts';
import { remarkInternalLinks } from './src/lib/remark-links.ts';
import { remarkMermaid } from './src/lib/remark-mermaid.ts';
import { BASE_PATH, ORIGIN } from './src/lib/site.ts';

// Posts link to siblings as /blog/<slug>/; links to posts in this hub are rewritten to /blog/gov/<slug>/.
const hubSlugs = new Set(getAllPosts().map((post) => post.slug));

export default defineConfig({
  site: ORIGIN,
  base: BASE_PATH,
  output: 'static',
  // out/ is served under assets.base_path /blog/gov by the assets-only Worker (wrangler.jsonc).
  outDir: './out',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    smartypants: false,
    remarkPlugins: [remarkMermaid, remarkInternalLinks(hubSlugs), remarkGlossary(GLOSSARY)],
  },
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
});
