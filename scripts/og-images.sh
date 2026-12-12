#!/usr/bin/env bash
# Builds link-preview images (public/og/<name>.jpg, 1200x630) from the post
# hero illustrations in public/optimized/thumbnails. JPEG because WhatsApp
# does not reliably render WebP previews. Requires ImageMagick.
# public/og/home.jpg is the first frame of the home video and is not built here.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/og
for src in public/optimized/thumbnails/*.webp; do
  name=$(basename "$src" .webp)
  magick "$src" -resize 630x630 -background white -gravity center -extent 1200x630 \
    -strip -quality 86 "public/og/$name.jpg"
  echo "public/og/$name.jpg"
done
