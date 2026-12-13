---
type: Reference
description: How the gov hub site is built and hosted (Astro 7 static site under /blog/gov, assets-only Worker).
tags: [architecture, astro, cloudflare, mdx, pagefind]
generated:
  by: claude
  at: 2026-12-11
---

# Architecture

## Build

- Astro 7, `output: static`, `trailingSlash: always`, `base: /blog/gov`, `outDir: out`. Built with npm.
- `src/lib/posts.ts` reads every MDX file, validates the frontmatter with valibot and fails the build on any error.
- Posts are an Astro content collection (glob loader, id = slug). Remark plugins: mermaid fences to `<Mermaid>`, internal link rewrite (`/blog/<slug>/` to `/blog/gov/<slug>/`), glossary popovers (native `popover`, no JS).
- Build-time extras, no AI: TL;DR from frontmatter, related posts, FAQPage JSON-LD from visible question headings.
- Charts (recharts) and diagrams (mermaid) are React islands with `client:visible`.

## Routes

- `src/pages/index.astro` is the hub home. `src/pages/[...path].astro` serves posts, category, subcategory and paginated listings (`src/lib/routes.ts`).
- Layout copies oriz-finance: oriz-shell Header and Footer, left sidebar with topics and on-page contents, full width, 18px text.

## Location (2026-12-11)

- Submodule `hubs/oriz-blog-gov` of `chirag127/oriz-guides` (blog umbrella), itself `guides/` in `chirag127/oriz-root`.
  Moved there from `repos/own/public/oriz-blog-gov`. The build uses no paths outside the repo; kit packages
  are the `vendor/` tarballs, so the move needed no config change.

## Hosting

- Assets-only Worker `oriz-blog-gov` (`wrangler.jsonc`): no main script, `run_worker_first` default off,
  `not_found_handling: 404-page`, `assets.base_path: /blog/gov`. workers.dev preview only; oriz.in routes
  are attached in the Finalize stage.
- `scripts/check-files.ts` fails above 19,000 output files. `scripts/check-budget.ts` fails above 300 KB gzip
  first-load JS per page.
- Ads (`@chirag127/ads`) and analytics (`@chirag127/consent`) are off unless the `PUBLIC_*` env vars in
  `lib/site.ts` are set at build time. `sensitive: true` posts never get ads.

## Open items

- ToolLink targets for apps other than documents follow `/<app>/<tool>/` and must be re-checked when those apps ship.
