# duolingo-companion

[![CI](https://github.com/hieudoanm/companion.duolingo.com/actions/workflows/ci.yaml/badge.svg)](https://github.com/hieudoanm/companion.duolingo.com/actions/workflows/ci.yaml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> "I Learn" — Duolingo-style language learning as a hybrid web/desktop app.

Duolingo Companion bundles language-learning tools in one offline-first app:

| Feature        | What it does                                                                        |
| -------------- | ----------------------------------------------------------------------------------- |
| **Flashcards** | Spaced-repetition style card browser over a vocabulary dataset, keyboard navigable  |
| **Dictionary** | Word lookup with definitions grouped by part of speech and linked synonyms/antonyms |
| **Languages**  | 100+ language decks under `/games/languages`                                        |
| **Sign**       | Real-time sign-language letter recognition from the webcam (MediaPipe Hands + ONNX) |
| **Games**      | Theory pages and mini-games across neuroscience, chemistry, geography, …            |

A shared gamification layer tracks XP and daily streaks in IndexedDB.

## Screenshots

![Games](packages/landing/screenshots/01-games.png)

|                                                      |     |
| ---------------------------------------------------- | --- |
| ![Landing](packages/landing/screenshots/00-home.png) |     |

## Quickstart

```bash
pnpm install          # pnpm 12 + Node 26
pnpm dev              # http://localhost:3000
pnpm build            # static export → out/ in each package
pnpm test             # Vitest unit tests
pnpm test:e2e         # Playwright
```

Desktop app: `pnpm --filter @companion.duolingo.com/tauri tauri dev|build`, or
`./scripts/install-local.sh` to build installers from source /
`./scripts/install.sh` to fetch the latest release.

Deployed web export: <https://hieudoanm.github.io/companion.duolingo.com/>

See [`docs/`](./docs/) for the spec docs and [`AGENTS.md`](./AGENTS.md) for repo
conventions.

## License

[MIT](LICENSE)
