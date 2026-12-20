# AGENTS.md — packages/landing

Marketing site for Duolingo Companion — a single-page product overview deployed
to GitHub Pages under `/companion.duolingo.com/` (`BASE_PATH`). The app itself
(Tauri desktop/mobile) lives in `packages/apps/mobile/tauri`.

## Conventions

- Arrow functions for all function declarations and component exports
- `FC` type for components
- `@/*` path aliases
- DaisyUI component classes; theme `duolingo-light` on `<html data-theme>`,
  styled by the shared `src/styles/globals.css` (kept in sync with the app's)
- `prettier-plugin-tailwindcss` for class sorting
- `console.*` stripped in production via `compiler.removeConsole`
- CTAs link to the GitHub repo — there is no web-hosted app

## Commands

```bash
pnpm install         # from repo root first
pnpm dev             # Next.js dev server on :3000
pnpm build           # Static export to out/ (set BASE_PATH for Pages)
pnpm test            # Vitest unit tests (80% coverage thresholds)
pnpm test:e2e        # Playwright e2e tests
pnpm lint
pnpm format
```

## Structure

```txt
src/app/            # / (marketing), robots.ts
src/styles/         # globals.css — copy of the app's theme stylesheet
public/             # favicon, logo, apple-touch-icon, og/, robots.txt, sitemap.xml
e2e/                # Playwright specs
```

## Validation

`pnpm test` (Vitest, 80% coverage) + `pnpm test:e2e` (Playwright) + `pnpm lint`

- `pnpm tsc --noEmit`; `pnpm build` with `BASE_PATH=/companion.duolingo.com`
  must produce the static `out/` export for GitHub Pages.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` (resolved from this file's directory; in
monorepos the `next` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a
diff only re-creates the uncommitted change; committing it with your work keeps
the tree clean.

<!-- END:nextjs-agent-rules -->
