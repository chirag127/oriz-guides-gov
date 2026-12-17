# Oriz Gov & Law blog hub: agent instructions

The Government, law and NRI life hub, served at `oriz.in/blog/gov/`. Read `okf/index.md` first.

## Where it lives

- Repository `chirag127/oriz-blog-gov`, checked out as the submodule `hubs/oriz-blog-gov` of the blog
  umbrella `chirag127/oriz-guides` (`guides/` in the top umbrella `chirag127/oriz-root`).
- Shared blog assets (`/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy, new-hub
  template) live in `oriz-guides`, not here. Commit and push here first, then bump the pointer there.
- This repo has no relative paths outside itself. The kit comes from `vendor/` tarballs, not `../../../../../../oriz-misc/subs/oriz-kit`.

## Stack

- Astro 7 (static output, `trailingSlash: always`, `base: /blog/gov`, `outDir: out`). Built with npm (`--legacy-peer-deps`); pnpm skips optional binaries on Windows.
- The build is `astro build` then the file-count check. Pagefind is not wired up in the Astro port; search is the shell command palette.
- Posts are an Astro content collection (`src/content.config.ts`, glob loader, id = frontmatter slug). Remark plugins in `astro.config.mjs`: mermaid fences, internal links, glossary. No MDX runtime ships to the browser.
- Look copied from oriz-finance: `@chirag127/oriz-shell` Header, Footer and Breadcrumbs, `@chirag127/oriz-design` tokens, 18px text, full width, left sidebar (topics and on-page contents), auto-fit rounded card grid. Linked with `file:../../../../../../oriz-misc/subs/oriz-kit/packages/*`.
- JSON-LD from `src/lib/jsonld.ts`. Env switches are `PUBLIC_*` (see `src/lib/site.ts`).
- Hosted as an assets-only Cloudflare Worker (`wrangler.jsonc`, `assets.base_path` `/blog/gov`). No main script.

## Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `npm run typecheck` | no output, exit 0 |
| Lint | `npm run lint` | `Checked N files ... No fixes applied.` |
| Unit tests | `npm run test` | `Tests  N passed` |
| Build | `npm run build` | `File count OK: N files in out/ (limit 19000).` |
| JS budget | `npm run check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| Local preview | `npm run preview` | serves `out/` at `http://127.0.0.1:4322/blog/gov/` |
| Deploy | `npm run deploy` | workers.dev URL only |

## Rules

- Posts live in `content/<category>/<subcategory>/<slug>.mdx`. Frontmatter is validated in `lib/posts.ts`.
  An invalid post fails the build.
- Post URLs are flat: `/blog/gov/<slug>/`. Posts link to siblings as `/blog/<slug>/`; `lib/remark-links.ts`
  rewrites links to posts in this hub.
- `sensitive: true` turns ads off on that page. Never place ads on AI output (this hub has none).
- No runtime AI. TL;DR, related posts and glossary popovers are built at build time.
- Heavy libraries (recharts, mermaid) load only when a chart or diagram scrolls into view.
- Deploy only to workers.dev from this repo. Routes on oriz.in are attached by the Finalize stage.
- Never create `log.md`. Update okf notes in place.
