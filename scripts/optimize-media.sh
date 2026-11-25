#!/usr/bin/env bash
# Turn camera files into web-sized files for the site.
#
#   scripts/optimize-media.sh ~/Downloads/IMG_4720.jpeg     → public/media/photos/img_4720.jpg (+ -sm.jpg)
#   scripts/optimize-media.sh ~/Downloads/MVI_4713.MP4      → public/media/video/mvi_4713.mp4 (+ -poster.jpg)
#   scripts/optimize-media.sh ~/Downloads/track.wav         → public/media/audio/track.mp3
#
# Needs ImageMagick (`convert`) and ffmpeg. On a Mac: `brew install imagemagick ffmpeg`
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/media

for f in "$@"; do
  name=$(basename "$f")
  base=$(echo "${name%.*}" | tr 'A-Z ' 'a-z-' | tr -d '()')
  ext=$(echo "${name##*.}" | tr 'A-Z' 'a-z')
  case "$ext" in
    jpg|jpeg|png|heic)
      convert "$f" -auto-orient -strip -resize '2400x2400>' -sampling-factor 4:2:0 -interlace JPEG -quality 76 "$OUT/photos/$base.jpg"
      convert "$f" -auto-orient -strip -resize '1000x1000>' -sampling-factor 4:2:0 -interlace JPEG -quality 74 "$OUT/photos/$base-sm.jpg"
      echo "photo  → $OUT/photos/$base.jpg  (add it to src/content/media.ts)"
      ;;
    mp4|mov|m4v)
      ffmpeg -v error -y -i "$f" -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -vf "scale='min(1280,iw)':-2" \
        -c:a aac -b:a 96k -movflags +faststart "$OUT/video/$base.mp4"
      ffmpeg -v error -y -ss 2 -i "$OUT/video/$base.mp4" -frames:v 1 -q:v 3 "$OUT/video/$base-poster.jpg"
      echo "video  → $OUT/video/$base.mp4  (add it to videos in src/content/media.ts)"
      ;;
    mp3|wav|m4a|aif|aiff)
      ffmpeg -v error -y -i "$f" -codec:a libmp3lame -q:a 3 "$OUT/audio/$base.mp3"
      echo "audio  → $OUT/audio/$base.mp3  (add it to tracks in src/content/media.ts)"
      ;;
    *) echo "skipped $name (unknown type)";;
  esac
done
