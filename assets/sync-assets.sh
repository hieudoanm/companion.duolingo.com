#!/usr/bin/env bash
# Sync canonical branding SVGs into the app + landing public dirs.
#
#   assets/branding/svg/og.svg   -> landing/public/og/* + app/public/og/*
#   assets/branding/svg/icon.svg -> app/public/icons/* + app/public/favicon.ico
#
# Requires rsvg-convert (librsvg); ImageMagick (magick) for favicon.ico.
# No-op when the package public dirs do not exist.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRANDING_SVG="$REPO_ROOT/assets/branding/svg"
APP_PUBLIC="$REPO_ROOT/packages/apps/mobile/tauri/public"
LANDING_PUBLIC="$REPO_ROOT/packages/landing/public"

if [ ! -d "$APP_PUBLIC" ] && [ ! -d "$LANDING_PUBLIC" ]; then
  echo "no package public dirs — nothing to sync"
  exit 0
fi

command -v rsvg-convert >/dev/null 2>&1 || {
  echo "rsvg-convert is required but not installed" >&2
  echo "  macOS:  brew install librsvg" >&2
  exit 1
}

mkdir -p "$APP_PUBLIC/icons" "$LANDING_PUBLIC/og" "$APP_PUBLIC/og"

if [ -f "$BRANDING_SVG/og.svg" ]; then
  for d in "$LANDING_PUBLIC" "$APP_PUBLIC"; do
    [ -d "$d" ] || continue
    mkdir -p "$d/og"
    cp "$BRANDING_SVG/og.svg" "$d/og/og.svg"
    rsvg-convert -w 1200 -h 630 -o "$d/og/og.png" "$BRANDING_SVG/og.svg"
  done
  echo "synced og.svg + rendered og.png (1200x630)"
fi

if [ -f "$BRANDING_SVG/icon.svg" ]; then
  cp "$BRANDING_SVG/icon.svg" "$APP_PUBLIC/icons/icon.svg"
  for size_file in "$APP_PUBLIC"/icons/icon-*.png; do
    [ -f "$size_file" ] || continue
    size="$(basename "$size_file" .png | sed -E 's/icon-([0-9]+)x[0-9]+/\1/')"
    rsvg-convert -w "$size" -h "$size" -o "$size_file" "$BRANDING_SVG/icon.svg"
  done
  echo "synced icon.svg + re-rendered icon PNGs"
fi

if command -v magick >/dev/null 2>&1 && [ -f "$APP_PUBLIC/icons/icon.svg" ]; then
  magick -background none "$APP_PUBLIC/icons/icon.svg" \
    \( -clone 0 -resize 16x16 \) \
    \( -clone 0 -resize 32x32 \) \
    \( -clone 0 -resize 48x48 \) \
    -delete 0 "$APP_PUBLIC/favicon.ico"
  echo "rendered $APP_PUBLIC/favicon.ico (16/32/48)"
elif [ -f "$APP_PUBLIC/icons/icon.svg" ]; then
  echo "note: 'magick' not found — favicon.ico left unchanged" >&2
fi
