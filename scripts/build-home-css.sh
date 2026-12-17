#!/usr/bin/env bash
# Builds home.min.css: the homepage's stylesheets concatenated in load order and minified.
# Run from the repo root after editing any of the source CSS files below, then commit home.min.css.
#   bash scripts/build-home-css.sh
set -euo pipefail
FILES=(style.css portfolio.css pro-enhancements.css themes.css design.css refine.css tidy.css clarity.css polish.css)
cat "${FILES[@]}" | npx --yes esbuild@0.25.0 --loader=css --minify > home.min.css
echo "home.min.css: $(wc -c < home.min.css) bytes from ${#FILES[@]} files"
