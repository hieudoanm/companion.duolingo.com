# Contributing to duolingo-companion

## Setup

```bash
pnpm install
pnpm dev          # web app on http://localhost:3000
```

## Workflow

1. Branch from `master`.
2. Keep functions ≤ 30 lines, files ≤ 200 lines; arrow functions only.
3. Run `pnpm typecheck`, `pnpm lint`, `pnpm test` before pushing.
4. Conventional Commits (`feat:`, `fix:`, `chore:`, …) — enforced by commitlint.

## Layout

- `packages/apps/mobile/tauri/` — the app: Next.js 16 static export + Tauri 2
  shell (`src-tauri/`), Vitest unit tests, Playwright e2e.
- `packages/landing/` — marketing site → GitHub Pages.
- `docs/` — numbered spec docs (requirements → operations).
- `assets/branding/` — logo SVG sources + `brand.sh` to rasterise PNGs.
- `scripts/` — install helpers for end users.
