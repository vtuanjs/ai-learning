#!/usr/bin/env python3
# muc.py <tập> [ghi]: tính lại mục lục trong youtube.md theo nhip.json; `ghi` thì chép đè vào Mô tả
import json, re, sys
t = sys.argv[1]; p = f"/Volumes/Data/self/ai-learning/episodes/{t}/upload/youtube.md"; s = open(p).read()
gon = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
d = json.load(open(f"/Volumes/Data/self/ai-learning/episodes/{t}/voice/nhip.json")); chu = [(gon(c["chu"]), c["tu"]) for c in d["chu"]]
ds = re.findall(r"^\| (.+?) \| `(.+?)` \|$", s, re.M); phut = lambda x: f"{int(x + .5) // 60}:{int(x + .5) % 60:02d}"
print(t, "dài", phut(d["dai"]), "| trong file:", re.findall(r"\b\d+:\d\d\b", s[:600])[:3])
if not ds: print("  không có bảng mốc"); sys.exit()
i, moi = 0, []
for k, (ten, dau) in enumerate(ds):
    can = [gon(w) for w in dau.split()]
    while i < len(chu) and [c[0] for c in chu[i:i + len(can)]] != can: i += 1
    if i >= len(chu): sys.exit(f"KHÔNG THẤY: {dau}")
    moi.append(f"{phut(chu[i][1] if k else 0)} {ten}")
cu = re.findall(r"^\d+:\d\d .+$", s, re.M)
print("  khớp" if cu == moi else "  LỆCH:\n   " + "\n   ".join(f"{a}  ->  {b}" for a, b in zip(cu, moi) if a != b))
if len(sys.argv) > 2 and cu != moi and len(cu) == len(moi):
    for a, b in zip(cu, moi): s = s.replace("\n" + a + "\n", "\n" + b + "\n", 1)
    open(p, "w").write(s); print("  đã ghi")
