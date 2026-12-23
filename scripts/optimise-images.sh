#!/bin/zsh
# Convert a photo into the three WebP sizes the site's image loader expects.
#
#   scripts/optimise-images.sh <source-image> <public/images/...> [quality]
#
# Example:
#   scripts/optimise-images.sh ~/Desktop/new-tiger.jpg public/images/photos/new-tiger
#
# Produces new-tiger.webp (max 2400 px), new-tiger.w1200.webp and new-tiger.w640.webp.
# Then add the file to src/data/photos.ts with its width, height and alt text
# (`magick identify -format "%w %h" new-tiger.webp` prints the size).
# Requires ImageMagick 7 (`brew install imagemagick`).
set -e
src="$1"; out="${2%.webp}"; q="${3:-76}"
[[ -z "$src" || -z "$out" ]] && { echo "usage: $0 <source> <output-path-without-extension> [quality]"; exit 1; }
mkdir -p "$(dirname "$out")"
magick "${src}[0]" -auto-orient -colorspace sRGB -strip -resize '2400x2400>' -quality "$q" "$out.webp"
magick "$out.webp" -resize '1200x1200>' -quality "$q" "$out.w1200.webp"
magick "$out.webp" -resize '640x640>' -quality "$q" "$out.w640.webp"
magick identify -format "%f  %wx%h\n" "$out.webp"
