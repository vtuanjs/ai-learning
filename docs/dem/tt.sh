#!/bin/bash
# tình trạng hàng đợi vẽ
D="${DEM:-$HOME/.cache/aimadeofclay/dem}"; mkdir -p "$D"; date +%T
lenh() { ps -o etime=,command= -p "${1:-999999}" | sed 's#/bin/bash.*xep.sh##' | cut -c1-120; }
for i in 1 2; do echo "ô $i: $(lenh $(cat $D/khoa/$i/pid 2>/dev/null))"; done
for f in $D/cho/*; do [ -e "$f" ] || continue; p=${f##*-}; echo "chờ: $(lenh $((10#$p)))"; done
ls -la /Volumes/Data/self/ai-learning/episodes/0*/out/*.mp4 | awk '{print $5,$8,$9}' | sed 's#/Volumes.*episodes/##' | grep -v ^.*001
