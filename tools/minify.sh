#!/bin/sh
# Edit the readable files in assets-src/, then run: sh tools/minify.sh
# Writes minified copies to assets/ (the files the pages load). Needs Node (uses npx esbuild).
cd "$(dirname "$0")/.." || exit 1
for f in assets-src/*.css assets-src/*.js; do
  npx --yes esbuild "$f" --minify --legal-comments=none --log-level=error --outfile="assets/$(basename "$f")" --allow-overwrite || exit 1
done
echo minified
