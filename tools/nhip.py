"""Chèn khoảng lặng vào giọng đã chọn, không đụng vào chữ nào.

  <python có numpy> -B tools/nhip.py 001 [tên nhịp, mặc định là nhip]

Vào:  episodes/<tập>/voice/all.mp3 và all.json (giờ từng chữ, do tools/nghe.py ghi), docs/loi/<tập>.md,
      episodes/<tập>/nhip.json (tuỳ chọn): {"mấy chữ cuối câu": số giây lặng thêm} cho chỗ cần để yên lâu,
      và "_muc": [sau câu, sau dòng, sau cảnh] nếu muốn khác mức mặc định
      (số âm là rút bớt khoảng nghỉ có sẵn), và "_nhanh": 1.1 để đọc nhanh hơn 10% mà giữ nguyên cao độ,
      và "_toi_da": 190 để phần nào vốn đã nhanh thì chỉ tăng tới 190 từ mỗi phút.
Ra:   voice/nhip.wav, và voice/nhip.json: giờ từng chữ sau khi chèn.
Thêm sau mỗi câu .2 giây, sau mỗi dòng của bảng lời .6, sau mỗi cảnh 1.2. Chỗ cắt là giữa khoảng im nhất giữa hai câu.
"""
import json, pathlib, re, subprocess, sys, wave
import numpy as np
CAU, DONG, CANH, DUOI, SR = .2, .6, 1.2, 3.0, 44100
goc = pathlib.Path(__file__).resolve().parent.parent; tap = goc / 'episodes' / sys.argv[1]; V = tap / 'voice'; TEN = sys.argv[2] if len(sys.argv) > 2 else 'nhip'
chu = json.loads((V / 'all.json').read_text())['chu']
rieng = json.loads((tap / f'{TEN}.json').read_text()) if (tap / f'{TEN}.json').exists() else {}
CAU, DONG, CANH = rieng.pop('_muc', (CAU, DONG, CANH)); NHANH = rieng.pop('_nhanh', 1); TOI_DA = rieng.pop('_toi_da', 1e9)
# mỗi phần của lời một tốc độ; ranh giới là giữa chữ cuối phần trước và chữ đầu phần sau
phan = [[w for w in chu if w['doan'] == d] for d in sorted({w['doan'] for w in chu})]; ranh = [0] + [(a[-1]['den'] + b[0]['tu']) / 2 for a, b in zip(phan, phan[1:])] + [1e9]
toc = [max(1, min(NHANH, TOI_DA * (p[-1]['den'] - p[0]['tu']) / 60 / len(p))) if NHANH > 1 else NHANH for p in phan]; moc0 = [0]
for k, v in enumerate(toc): moc0.append(moc0[-1] + (ranh[k + 1] - ranh[k]) / v)
for k, p in enumerate(phan):
    for w in p: w['tu'] = moc0[k] + (w['tu'] - ranh[k]) / toc[k]; w['den'] = moc0[k] + (w['den'] - ranh[k]) / toc[k]
het_dong, trong, i = set(), False, 0
for l in (goc / 'docs/loi' / f'{sys.argv[1]}.md').read_text().split('\n'):
    if not l.startswith('|'): trong = False; continue
    c = l.strip('|').split('|')[0].strip()
    if c == 'Lời': trong = True
    elif trong and not re.fullmatch('-+', c): i += len(c.split()); het_dong.add(i - 1)
if i != len(chu): sys.exit(f'Lời có {i} chữ, giọng có {len(chu)} chữ. Chạy lại tools/nghe.py.')
def lay(k):
    loc = f'atrim={ranh[k]}' + (f':{ranh[k + 1]}' if k + 1 < len(phan) else '') + f',asetpts=PTS-STARTPTS,atempo={toc[k]}'
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(V / 'all.mp3'), '-af', loc, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
    if k + 1 == len(phan): return y
    n = round(moc0[k + 1] * SR) - round(moc0[k] * SR); return np.pad(y, (0, max(0, n - len(y))))[:n]  # giữ đúng mốc giờ đã tính
x = np.concatenate([lay(k) for k in range(len(phan))])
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
    cat.append((k, sum(tot) * H // 2, max(them, .14 - (tot[1] - tot[0]) / 100), tot))
if None in dung.values(): sys.exit(f'{TEN}.json có cụm không khớp câu nào: ' + ', '.join(k for k, v in dung.items() if v is None))
ra, truoc, lech, moi = [], 0, 0.0, [dict(chu=w['chu'], doan=w['doan'], tu=w['tu'], den=w['den']) for w in chu]
for k, o, them, (a, b) in cat:
    moi[k]['den'] = min(moi[k]['den'], a / 100 + .05); moi[k + 1]['tu'] = max(moi[k + 1]['tu'], b / 100 - .03)
for k, o, them, _ in cat:
    b = int(max(0, -them) * SR / 2); ra += [x[truoc:o - b], np.zeros(int(max(0, them) * SR), np.float32)]; truoc = o + b
    for w in moi[k + 1:]: w['tu'] += them; w['den'] += them
    lech += them
ra += [x[truoc:], np.zeros(int(DUOI * SR), np.float32)]; y = np.concatenate(ra)
with wave.open(str(V / f'{TEN}.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
for w in moi: w['tu'], w['den'] = round(w['tu'], 2), round(w['den'], 2)
(V / f'{TEN}.json').write_text(json.dumps({'dai': round(len(y) / SR, 2), 'chu': moi}, ensure_ascii=False) + '\n')
print(f'giọng {len(x) / SR:.1f}s + lặng {lech + DUOI:.1f}s ở {len(cat)} chỗ = {int(len(y) / SR // 60)}:{len(y) / SR % 60:04.1f}')
