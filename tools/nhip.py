"""Chèn khoảng lặng vào giọng đã chọn, không đụng vào chữ nào.

  <python có numpy> -B tools/nhip.py 001

Vào:  episodes/<tập>/voice/all.mp3 và all.json (giờ từng chữ, do tools/nghe.py ghi), docs/loi/<tập>.md,
      episodes/<tập>/nhip.json (tuỳ chọn): {"mấy chữ cuối câu": số giây lặng thêm} cho chỗ cần để yên lâu.
Ra:   voice/nhip.wav, và voice/nhip.json: giờ từng chữ sau khi chèn.
Thêm sau mỗi câu .2 giây, sau mỗi dòng của bảng lời .6, sau mỗi cảnh 1.2. Chỗ cắt là giữa khoảng im nhất giữa hai câu.
"""
import json, pathlib, re, subprocess, sys, wave
import numpy as np
CAU, DONG, CANH, DUOI, SR = .2, .6, 1.2, 3.0, 44100
goc = pathlib.Path(__file__).resolve().parent.parent; tap = goc / 'episodes' / sys.argv[1]; V = tap / 'voice'
chu = json.loads((V / 'all.json').read_text())['chu']
rieng = json.loads((tap / 'nhip.json').read_text()) if (tap / 'nhip.json').exists() else {}
het_dong, trong, i = set(), False, 0
for l in (goc / 'docs/loi' / f'{sys.argv[1]}.md').read_text().split('\n'):
    if not l.startswith('|'): trong = False; continue
    c = l.strip('|').split('|')[0].strip()
    if c == 'Lời': trong = True
    elif trong and not re.fullmatch('-+', c): i += len(c.split()); het_dong.add(i - 1)
if i != len(chu): sys.exit(f'Lời có {i} chữ, giọng có {len(chu)} chữ. Chạy lại tools/nghe.py.')
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(V / 'all.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
H = SR // 100; f = x[:len(x) // H * H].reshape(-1, H); to = 20 * np.log10(np.sqrt((f ** 2).mean(1)) + 1e-7); im = to < np.percentile(to, 90) - 28
cat, dung = [], {k: None for k in rieng}
for k in range(len(chu) - 1):
    if chu[k]['chu'][-1] not in '.?!': continue
    them = CANH if chu[k]['doan'] != chu[k + 1]['doan'] else DONG if k in het_dong else CAU
    for cum in rieng:
        n = len(cum.split())
        if ' '.join(w['chu'] for w in chu[max(0, k - n + 1):k + 1]) == cum: them = rieng[cum]; dung[cum] = k
    a, b = int(chu[k]['tu'] * 100), min(len(im), int(chu[k + 1]['den'] * 100)); tot, m = None, a
    while m < b:
        if not im[m]: m += 1; continue
        e = m
        while e < b and im[e]: e += 1
        if not tot or e - m > tot[1] - tot[0]: tot = (m, e)
        m = e
    if not tot: print('không thấy chỗ lặng sau', chu[k]['chu'], chu[k]['den']); continue
    cat.append((k, sum(tot) * H // 2, them, tot))
if None in dung.values(): sys.exit('nhip.json có cụm không khớp câu nào: ' + ', '.join(k for k, v in dung.items() if v is None))
ra, truoc, lech, moi = [], 0, 0.0, [dict(chu=w['chu'], doan=w['doan'], tu=w['tu'], den=w['den']) for w in chu]
for k, o, them, (a, b) in cat:
    moi[k]['den'] = min(moi[k]['den'], a / 100 + .05); moi[k + 1]['tu'] = max(moi[k + 1]['tu'], b / 100 - .03)
for k, o, them, _ in cat:
    ra += [x[truoc:o], np.zeros(int(them * SR), np.float32)]; truoc = o
    for w in moi[k + 1:]: w['tu'] += them; w['den'] += them
    lech += them
ra += [x[truoc:], np.zeros(int(DUOI * SR), np.float32)]; y = np.concatenate(ra)
with wave.open(str(V / 'nhip.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
for w in moi: w['tu'], w['den'] = round(w['tu'], 2), round(w['den'], 2)
(V / 'nhip.json').write_text(json.dumps({'dai': round(len(y) / SR, 2), 'chu': moi}, ensure_ascii=False) + '\n')
print(f'giọng {len(x) / SR:.1f}s + lặng {lech + DUOI:.1f}s ở {len(cat)} chỗ = {int(len(y) / SR // 60)}:{len(y) / SR % 60:04.1f}')
