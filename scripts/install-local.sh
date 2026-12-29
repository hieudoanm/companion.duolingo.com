#!/usr/bin/env bash
#
# install-local.sh — build duolingo-companion from this checkout and launch the desktop app.
#
# Usage:
#   ./scripts/install-local.sh [--web-only]

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

pnpm install --frozen-lockfile

if [ "${1:-}" = "--web-only" ]; then
  pnpm --filter @duolingo-companion/tauri build
  echo "static export at packages/apps/cross/tauri/out/ — serve it with any static server"
  exit 0
fi

# Build the web export, then bundle the Tauri desktop app.
pnpm --filter @duolingo-companion/tauri build
pnpm --filter @duolingo-companion/tauri exec tauri build

echo "bundles written under packages/apps/cross/tauri/src-tauri/target/release/bundle/"
