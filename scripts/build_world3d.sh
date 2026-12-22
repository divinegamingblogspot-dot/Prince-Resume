#!/bin/sh
# Bundle the 3D games (needs: npm i three@0.170 esbuild somewhere on NODE_PATH).
cd "$(dirname "$0")/.." && esbuild src/games/world3d.js --bundle --minify --format=iife --outfile=games/world3d.js
