#!/bin/bash
# Xếp hàng cho lệnh vẽ và dựng: nhiều nhất hai lệnh chạy cùng lúc trên cả máy.  xep.sh <lệnh…>
# Việc dựng cả tập chỉ dùng ô 1, mỗi lúc một việc: chỗ nghẽn là card hình, nên chạy hai việc dài cùng lúc không nhanh hơn mà lại chặn việc ngắn.
# Bản nháp cả tập (--nhap) đi trước bản 1080p, để người soát xem nháp trong lúc máy dựng việc khác.
# Việc ngắn (hinh.mjs, --anh, --canh, --tu, --doi) dùng ô 2, và dùng cả ô 1 khi không có việc dài nào chờ.
D="${DEM:-$HOME/.cache/aimadeofclay/dem}"; mkdir -p "$D"; K=$D/khoa; C=$D/cho; mkdir -p $K $C
case " $* " in *hinh.mjs*|*" --anh "*|*" --canh "*|*" --tu "*|*" --doi "*) L=2;; *" --nhap "*) L=1;; *) L=3;; esac
VE=$C/$L-$(date +%s)-$(printf %07d $$); touch $VE
don() { rm -f $VE; [ -n "$S" ] && rm -rf $K/$S; }
trap don EXIT; trap 'exit 130' INT TERM
dau() { for f in "$@"; do [ -e "$f" ] || continue; p=${f##*-}; p=$((10#$p)); if kill -0 $p 2>/dev/null; then echo "$f"; return; else rm -f "$f"; fi; done; }
while :; do
  N=$(dau $C/0-* $C/2-*); T=$(dau $C/1-* $C/3-*); O=
  if [ "$N" = "$VE" ]; then O=2; [ -z "$T" ] && O="2 1"; elif [ "$T" = "$VE" ]; then O=1; fi
  for i in $O; do
    if mkdir $K/$i 2>/dev/null; then S=$i; echo $$ > $K/$i/pid; rm -f $VE; "$@"; exit $?; fi
    p=$(cat $K/$i/pid 2>/dev/null); if [ -n "$p" ] && ! kill -0 $p 2>/dev/null; then rm -rf $K/$i; fi
  done; sleep 1; done
