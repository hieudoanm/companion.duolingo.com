# packages/apps/cross — Duolingo Companion app

"I Learn" — a Duolingo-style language learning app: vocabulary flashcards,
dictionary, sign-language recognition and an ear-training music game. Next.js
16 + React 19 + Tailwind CSS 4 (DaisyUI 5) static export packaged with Tauri 2
for desktop (and mobile via `tauri android|ios`). See `tauri/AGENTS.md` and the
repo-root `docs/` spec series for details.

## Layout

- `tauri/` (`@companion.duolingo.com/tauri`) — the app:
  - `src/app/` — `/` app hub plus `(app)` route group: `/games/languages` hub,
    `/games/languages/[language]` flashcard decks, per-subject theory/game pages
    under `src/games/{arts,health, humanities,stem}/`
  - `src/games/<subject>/<game>/` — self-contained games (`index.tsx` UI +
    `utils.ts` pure logic; stateful games add `use<Name>.ts` + `constants.ts`)
  - `src/components/`, `src/hooks/`, `src/lib/` (progress in IndexedDB via
    `lib/progress.ts`), `src/providers/`, `src/styles/`
  - `src-tauri/` — Tauri v2 host (`Duolingo Companion`,
    `io.github.hieudoanm.companion.duolingo.com`)
  - `public/` — manifest, sw.js, icons, `data/`, `models/`, `audio/`
  - `e2e/` — Playwright specs

## Commands

Run inside `tauri/`:

```bash
pnpm dev                        # Next.js dev server on :3100
pnpm build                      # static export -> out/
pnpm test                       # Vitest (80% coverage thresholds)
pnpm test:e2e                   # Playwright
pnpm tauri:dev                  # Tauri shell
pnpm tauri:android:{init,dev,build}   # requires Android SDK + NDK
pnpm tauri:ios:{init,dev,build}       # requires macOS + Xcode
```

## Conventions

- Arrow functions for all function declarations/exports; `FC` for components;
  `@/*` → `src/*`.
- Each game is a self-contained folder — UI render-only, logic in `utils.ts`
  (injectable clock for state machines); games are standalone with no `onClose`
  prop.
- Progress (XP + streak) lives in IndexedDB; scoring is pure (`applyActivity`),
  never recomputed in components.
- Static assets load at runtime via `src/lib/publicPaths.ts` (respects
  `NEXT_PUBLIC_BASE_PATH`, empty for Tauri).
- DaisyUI themes `duolingo-light` (default) / `duolingo-dark` via `data-theme`,
  persisted in `localStorage['duolingo-companion:theme']`.
