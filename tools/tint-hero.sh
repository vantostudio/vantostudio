#!/usr/bin/env bash
# Recolours the hero artwork into the site palette.
#
# The source art is a warm, dark render. This maps its luminance through a
# five-stop ramp so shadows fall to the page stone, mid-tones carry the green,
# and highlights lift to near-white — which leaves the left of the frame clean
# for the headline. To try another palette, change the five stops and re-run.
#
#   tools/tint-hero.sh                       # site palette
#   tools/tint-hero.sh "#ebe6de #d9c3c0 #9a5a5e #d6bcb9 #f6f3ee"
#
# Requires ImageMagick 7.
set -euo pipefail
cd "$(dirname "$0")/.."

read -r -a stops <<< "${1:-#e8e5dc #c3d0c6 #6e9684 #b4cbbf #f4f3ee}"
ramp="$(mktemp --suffix=.png)"
trap 'rm -f "$ramp"' EXIT

magick "${stops[@]/#/xc:}" +append -filter Catrom -resize '256x1!' "$ramp"
magick tools/art/hero-source.webp -colorspace Gray -level 12%,100% "$ramp" -clut \
  -quality 86 public/art/hero-stone.webp
echo "wrote public/art/hero-stone.webp"
