#!/bin/sh
# Bundle the 3D games (needs: npm i three@0.170 esbuild somewhere on NODE_PATH).
# vendor/nova-custom.js has no source here; src/games/aiko-viewer.js is bundled and placed at its top.
cd "$(dirname "$0")/.." && python3 scripts/pack_models.py && python3 scripts/build_game_manifest.py --art && esbuild src/games/world3d.js --bundle --minify --format=iife --outfile=games/world3d.js
# Aiko for the website and the admin, from the same code
esbuild src/games/aiko-live.js --bundle --minify --format=iife --outfile=vendor/aiko-live.js
python3 scripts/build_game_manifest.py
