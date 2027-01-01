#!/bin/bash
# xemva.sh <tập> <giây…>: ghép vài khung của out/video.mp4 thành một tấm để xem nhanh
S="${DEM:-$HOME/.cache/aimadeofclay/dem}/$1/va"; V=/Volumes/Data/self/ai-learning/episodes/$1/out/${VID:-video.mp4}; shift; rm -rf "$S"; mkdir -p "$S"; i=0
for t in "$@"; do i=$((i+1)); ffmpeg -v error -y -ss $t -i "$V" -frames:v 1 -vf scale=640:-1 "$S/k$(printf %02d $i).jpg"; done
C=${COT:-3}; ffmpeg -v error -y -framerate 1 -i "$S/k%02d.jpg" -vf "tile=${C}x$(( (i+C-1)/C )):padding=6" -frames:v 1 "$S/tam.jpg"; echo "$S/tam.jpg ($i khung)"
