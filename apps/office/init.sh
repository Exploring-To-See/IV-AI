#!/usr/bin/env bash
# Startup and verification entrypoint for IV-AI Office. Fails fast on the first problem.
#   ./init.sh            install check, static (syntax) check, unit tests
#   SMOKE=1 ./init.sh    also run the full browser flow against a throwaway server (needs Playwright)
# Windows: run it in Git Bash or WSL, or run the same steps by hand (npm ci, npm test).
set -euo pipefail
cd "$(dirname "$0")"

echo "== node"
node -e 'const [maj]=process.versions.node.split(".").map(Number); if (maj < 20) { console.error("Node 20+ required, found " + process.version); process.exit(1) }; console.log(process.version)'

echo "== install (only if needed; never runs package scripts)"
if [ ! -d node_modules/@anthropic-ai/sdk ] || [ ! -d node_modules/zod ]; then npm ci --ignore-scripts --no-audit --no-fund; fi

echo "== static check: every module parses"
for f in server.mjs platform.mjs engine/*.mjs engine/providers/*.mjs public/*.mjs scripts/*.mjs test/*.mjs; do node --check "$f"; done

echo "== catalog builds (to a temp file; the committed catalog is untouched)"
node scripts/build-catalog.mjs --public --out "$(mktemp -d)/catalog.json" > /dev/null

echo "== unit tests"
npm test --silent

if [ "${SMOKE:-0}" = "1" ]; then
  echo "== browser smoke"
  DATA="$(mktemp -d)"
  PORT=8795 DATA_DIR="$DATA" OFFICE_PACE_MS=200 OFFICE_WALLET_DEV=1 OFFICE_SERVER_COST_INR=4000 node server.mjs > "$DATA/server.log" 2>&1 &
  SERVER=$!
  trap 'kill $SERVER 2>/dev/null || true' EXIT
  sleep 1.5
  OFFICE_URL=http://localhost:8795 DATA_DIR="$DATA" NODE_PATH="$(npm root -g)" node test/smoke.mjs "$DATA"
fi

echo "INIT OK"
