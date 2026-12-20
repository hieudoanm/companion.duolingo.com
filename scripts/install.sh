#!/usr/bin/env bash
#
# install.sh — download the latest duolingo-companion desktop release for this machine.
#
# Usage:
#   ./scripts/install.sh [--macos|--linux|--windows|--all] [DEST]
#
# Assets are expected on the rolling "latest" GitHub release as Tauri
# bundles (Duolingo Companion_<version>_<target>.<ext>). Until desktop CI publishes
# them, use scripts/install-local.sh to build from source.

set -euo pipefail

REPO="hieudoanm/companion.duolingo.com"
BASE="https://github.com/${REPO}/releases/latest/download"
DEST="${HOME}/Downloads"
OS=""

usage() {
  sed -n '3,9p' "$0" >&2
  exit 1
}

while [ $# -gt 0 ]; do
  case "$1" in
    --macos|--osx|--mac) OS="macos" ;;
    --linux) OS="linux" ;;
    --windows|--win) OS="windows" ;;
    --all) OS="all" ;;
    -h|--help) usage ;;
    -*) echo "unknown flag: $1" >&2; usage ;;
    *) DEST="$1" ;;
  esac
  shift
done

[ -z "$OS" ] && OS="$(uname -s | tr '[:upper:]' '[:lower:]')"
mkdir -p "$DEST"

fetch() {
  local url="$1" out="$2"
  echo "downloading $out"
  curl -fL --retry 3 -o "$DEST/$out" "$url"
}

case "$OS" in
  darwin|macos|osx)
    arch="$(uname -m)"
    [ "$arch" = "arm64" ] && target="aarch64" || target="x64"
    fetch "$BASE/duolingo-companion_latest_${target}.dmg" "Duolingo Companion-${target}.dmg" ;;
  linux)
    arch="$(uname -m)"
    fetch "$BASE/duolingo-companion_latest_${arch}.AppImage" "duolingo-companion-${arch}.AppImage"
    chmod +x "$DEST/duolingo-companion-${arch}.AppImage" ;;
  msys*|mingw*|cygwin*|windows|win)
    fetch "$BASE/duolingo-companion_latest_x64-setup.exe" "duolingo-companion-setup.exe" ;;
  all)
    fetch "$BASE/duolingo-companion_latest_aarch64.dmg" "duolingo-companion-aarch64.dmg"
    fetch "$BASE/duolingo-companion_latest_x64.dmg" "duolingo-companion-x64.dmg"
    fetch "$BASE/duolingo-companion_latest_amd64.AppImage" "duolingo-companion-amd64.AppImage"
    chmod +x "$DEST/duolingo-companion-amd64.AppImage"
    fetch "$BASE/duolingo-companion_latest_x64-setup.exe" "duolingo-companion-setup.exe" ;;
  *)
    echo "unsupported OS: $OS" >&2
    exit 1 ;;
esac

echo "installed to $DEST"
