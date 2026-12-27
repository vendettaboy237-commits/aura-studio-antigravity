#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
CLI_BIN="$REPO_ROOT/target/release/aura-theme"

if [ ! -x "$CLI_BIN" ]; then
  if ! command -v cargo >/dev/null 2>&1; then
    echo "[Aura Studio] Binaires manquants et cargo introuvable." >&2
    exit 1
  fi
  echo "[Aura Studio] Compilation Release Rust..."
  (cd "$REPO_ROOT" && cargo build --release)
fi

case "${1:-install}" in
  --foreground|daemon)
    shift || true
    exec "$CLI_BIN" --root "$REPO_ROOT" daemon "$@"
    ;;
  *)
    exec "$CLI_BIN" --root "$REPO_ROOT" "$@"
    ;;
esac
