#!/usr/bin/env bash
# Builds vendor/dna-pro.js from src/js/dna-scene.js (three.js is tree-shaken in; nothing is committed from node_modules).
#   bash scripts/build-dna.sh      then run: python3 scripts/bust_cache.py (only if you changed a script tag) and commit
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; T="$(mktemp -d)"
cp "$ROOT/src/js/dna-scene.js" "$T/"; cd "$T"
npm init -y >/dev/null; npm i three --silent
npm i esbuild --silent
npx esbuild dna-scene.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile="$ROOT/vendor/dna-pro.js"
echo "vendor/dna-pro.js: $(wc -c < "$ROOT/vendor/dna-pro.js") bytes ($(gzip -9c "$ROOT/vendor/dna-pro.js" | wc -c) gz); three $(node -p "require('three/package.json').version" 2>/dev/null || grep -o '"version": "[^"]*"' node_modules/three/package.json)"
rm -rf "$T"
