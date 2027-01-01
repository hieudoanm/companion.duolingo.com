# AGENTS.md — duolingo-companion

"I Learn" — a Duolingo-style language learning app: vocabulary flashcards,
dictionary, sign-language recognition and an ear-training music game. Next.js
16 + React 19 + Tailwind CSS 4 (DaisyUI 5) static export, packaged with Tauri 2
for desktop.

## Structure

```text
duolingo-companion/
├── packages/
│   ├── landing/          # marketing site — Next.js static export → GitHub Pages
│   └── apps/cross/tauri/  # the app — Next.js static export + Tauri 2 shell
│       ├── src/          # app/ routes (/ + games/), components/, games/
│       ├── src-tauri/    # Tauri 2 shell (updater, dialog, notification)
│       ├── public/       # manifest, sw.js, icons, data/, models/, audio/
│       └── e2e/          # Playwright specs
├── docs/                 # numbered spec docs (00-overview … 12-operations)
├── assets/branding/      # logo SVG sources + svg-to-png.sh/sync-assets.sh rasterisers
└── scripts/              # install.sh / install-local.sh for end users
```

## Commands

Run from the repo root (pnpm 12 + Node 26, Turborepo):

```bash
pnpm install
pnpm dev            # turbo dev — web app on :3000
pnpm build          # turbo build → out/ in each package
pnpm typecheck      # tsc --noEmit
pnpm lint           # eslint
pnpm test           # vitest (serialised)
pnpm format         # prettier --write
```

App specifics (`packages/apps/cross/tauri`, `@companion.duolingo.com/tauri`):

```bash
pnpm --filter @companion.duolingo.com/tauri dev         # web app on :3100
pnpm --filter @companion.duolingo.com/tauri test:e2e   # Playwright
pnpm --filter @companion.duolingo.com/tauri tauri dev  # desktop shell
pnpm --filter @companion.duolingo.com/tauri tauri build
./scripts/install-local.sh              # build web export + desktop bundle
./scripts/install.sh                    # download latest release installer
```

## Conventions

- Arrow functions for all function declarations and component exports; `FC` type
  for components; `@/*` path aliases.
- DaisyUI component classes; themes `duolingo-light` (default) / `duolingo-dark`
  via `data-theme`, persisted in `localStorage['duolingo-companion:theme']`.
- Each game is a self-contained folder under `src/games/`: `index.tsx` (UI) and
  `utils.ts` (pure logic); stateful games also split `use<Name>.ts` +
  `constants.ts`.
- Progress (XP + streak) lives in IndexedDB via `src/lib/progress.ts`; scoring
  is pure (`applyActivity`).
- Static assets are fetched at runtime through `src/lib/publicPaths.ts`, which
  respects `NEXT_PUBLIC_BASE_PATH` (empty for the Tauri build).
- `console.*` stripped in production via `compiler.removeConsole`.
- Shared repo conventions: Conventional Commits (commitlint), lint-staged +
  Prettier on commit, Renovate with pinned ranges.

## CI

- `.github/workflows/ci-landing.yaml` — `Landing - Build`
  (typecheck/lint/vitest, `next build` with `BASE_PATH=/companion.duolingo.com`,
  Playwright e2e) and `Landing - Deploy` to GitHub Pages on `master`.
- `.github/workflows/ci-cross-tauri.yaml` — app quality (typecheck/lint/vitest
  coverage/build), Playwright e2e, and Rust fmt/clippy/check for `src-tauri`.
- No release job — desktop installers are not built by CI; `pnpm tauri build`
  locally.

## Validation

- `pnpm typecheck`, `pnpm lint`, `pnpm test` (Vitest, 80% coverage thresholds),
  `pnpm test:e2e` (Playwright), `pnpm build` → static `out/` export.
