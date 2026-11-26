#!/usr/bin/env bash
# One command that says whether the web app is healthy:
# typecheck -> lint -> unit tests -> web export (with the PWA step).
# Stops at the first failure with a non-zero exit code. Works from any directory.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

started=$(date +%s)
current="(none)"

banner() {
  current="$1"
  printf '\n==================================================================\n'
  printf '  %s\n' "$1"
  printf '==================================================================\n'
}

finish() {
  local code=$?
  local elapsed=$(( $(date +%s) - started ))
  printf '\n'
  if [ "$code" -eq 0 ]; then
    printf 'VERIFY PASS  (%ss)\n' "$elapsed"
  else
    printf 'VERIFY FAIL  at step: %s  (exit %s, %ss)\n' "$current" "$code" "$elapsed"
  fi
}
trap finish EXIT

banner "1/4  Typecheck (tsc --noEmit)"
npm run --silent typecheck

banner "2/4  Lint (eslint)"
npm run --silent lint

banner "3/4  Unit tests (jest)"
npm run --silent test

banner "4/4  Web export (expo export + PWA step)"
npm run --silent build:web
