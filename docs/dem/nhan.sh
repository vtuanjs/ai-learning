#!/bin/bash
# nhan.sh <tập>: link tải đọc từ stdin. Tải ban-1.mp3, nghe lại so với lời, chép thành all, chèn nhịp, tách câu phụ đề.
D="${DEM:-$HOME/.cache/aimadeofclay/dem}"; mkdir -p "$D"; cd /Volumes/Data/self/ai-learning; V=episodes/$1/voice
read -r U; curl -sSf -o $V/ban-1.mp3 "$U" || exit 1
bash docs/dem/sau-thu.sh $1
cp $V/ban-1.mp3 $V/all.mp3; cp $V/ban-1.json $V/all.json
/Volumes/Data/self/delete-until-dead/.venv/bin/python -B tools/nhip.py $1 | tail -3 && rm -f $V/gia.wav
node tools/phu-de.mjs $1 | tail -8
