"""Giờ tạm cho lời một tập, để dựng và xem hình trước khi có giọng.

  python3 tools/gia.py 002     ->  episodes/002/voice/gia.json

Khoảng 178 từ mỗi phút, nghỉ .3 giây sau câu, thêm .22 sau dòng và .35 giữa hai cảnh. Cùng dạng với nhip.json,
nên trang chuyển động mở bằng "index.html?gio=gia" chạy y như lúc có giọng thật.
"""
import json, pathlib, re, subprocess, sys
goc = pathlib.Path(__file__).resolve().parent.parent; tap = sys.argv[1]; T, W, doan = 0, [], -1
for l in subprocess.run(['node', 'tools/nguoi-xem.mjs', tap, 'loi'], cwd=goc, capture_output=True, text=True, check=True).stdout.strip().split('\n'):
    if not l: continue
    if re.fullmatch(r'\[\S+\]', l): doan += 1; T += .35 if W else 0; continue
    for w in l.split():
        d = .1 + .052 * len(re.sub(r'\W', '', w)); W.append(dict(chu=w, doan=doan, tu=round(T, 3), den=round(T + d, 3))); T += d + (.3 if w[-1] in '.?!' else .12 if w[-1] in ',:;' else .01)
    T += .22
ra = goc / 'episodes' / tap / 'voice' / 'gia.json'; ra.parent.mkdir(parents=True, exist_ok=True); ra.write_text(json.dumps(dict(dai=round(T + 2.5, 2), chu=W), ensure_ascii=False))
print(f'{len(W)} từ, {T:.0f} giây')
