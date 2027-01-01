#!/bin/bash
# sau-thu.sh <tập>: nghe lại ban-1, ban-2 với lời, in số đo để chọn bản. Không gửi gì đi đâu.
PY=/Volumes/Data/self/delete-until-dead/.venv/bin/python; cd /Volumes/Data/self/ai-learning
node tools/loi.mjs $1 gui >/dev/null
for i in 1 2; do f=episodes/$1/voice/ban-$i.mp3; [ -f $f ] || continue
  echo "== $1 bản $i"; LUONG=5 $PY -B tools/nghe.py $f 2>&1 | tail -40
  ffmpeg -hide_banner -i $f -af loudnorm=print_format=json -f null - 2>&1 | grep -E '"input_(i|tp|lra)"' | tr -d '\n'; echo
  python3 - $1 $i <<'P'
import json,sys
t,i=sys.argv[1:]; d=json.load(open(f'episodes/{t}/voice/ban-{i}.json')); W=d['chu'] if isinstance(d,dict) else d
p={}
for w in W: p.setdefault(w['doan'],[]).append(w)
v=[round(len(x)*60/(x[-1]['den']-x[0]['tu'])) for x in p.values()]
im=[(round(b['tu']-a['den'],1),a['chu'],round(a['den'])) for a,b in zip(W,W[1:]) if b['tu']-a['den']>1.6]
import statistics as s
print('từ mỗi phút theo phần:',v,'lệch chuẩn',round(s.pstdev(v),1),'| dài',round(W[-1]['den']),'giây | im >1,6s:',im[:12])
P
done
