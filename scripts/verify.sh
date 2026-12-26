#!/usr/bin/env bash
# All checks of the project: types, build, tests. The port comes from PORT, or from .worktree.
set -euo pipefail
cd "$(dirname "$0")/.."
[[ -n "${PORT:-}" || ! -f .worktree ]] || export $(grep -E '^PORT=[0-9]+$' .worktree)
export NEXT_TELEMETRY_DISABLED=1

step() { # name, command…: runs it quietly and shows its output only if it fails
  local name=$1 log start=$SECONDS
  shift
  log=$(mktemp)
  if "$@" >"$log" 2>&1; then
    echo "ok   $name ($((SECONDS - start)) s)$(grep -hE '^ *[0-9]+ (passed|skipped)|^(og|stars):' "$log" | tr -s ' \n' ' ' | sed 's/^/  /')"
    rm -f "$log"
  else
    echo "FAIL $name ($((SECONDS - start)) s)"
    cat "$log"
    rm -f "$log"
    return 1
  fi
}

[[ -d node_modules ]] || step install npm ci
# Before the build: it writes into .next/types, which tsc reads
step types npx tsc --noEmit & types=$!
step pictures node scripts/og.mjs & pictures=$!
step stars node scripts/stars.mjs & stars=$!
failed=0
for job in $types $pictures $stars; do wait "$job" || failed=1; done
[[ $failed == 0 ]] || exit 1
step build npx next build
step texts node scripts/write-text.mjs
step tests npx playwright test
echo "verify: all green in $SECONDS s"
