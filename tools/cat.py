"""Cắt bản ngắn từ giọng đã thu của một tập, theo episodes/<tập>/ngan.json.

  <python có numpy> -B tools/cat.py 001

Ghi voice/ngan.wav, và voice/ngan.json: giờ từng chữ, cùng với đoạn nào của bản dài nằm ở đâu trong bản ngắn (để dời phụ đề).
"""
import json, re, sys, wave
from pathlib import Path
import numpy as np
V = Path(__file__).resolve().parent.parent / 'episodes' / sys.argv[1]; cfg = json.load(open(V / 'ngan.json')); chu = json.load(open(V / 'voice/nhip.json'))['chu']
w = wave.open(str(V / 'voice/nhip.wav')); SR = w.getframerate(); y = np.frombuffer(w.readframes(10 ** 9), np.int16).astype(np.float32)
goc = lambda s: re.sub(r'[^a-z0-9]', '', s.lower()); G = [goc(c['chu']) for c in chu]
def tim(cum, tu):
    c = [goc(x) for x in cum.split() if goc(x)]
    for i in range(tu, len(G) - len(c) + 1):
        if G[i:i + len(c)] == c: return i, i + len(c) - 1
    raise SystemExit(f'Không thấy "{cum}"')
ra = [np.zeros(int(cfg['dau'] * SR), np.float32)]; n = len(ra[0]); C, D = [], []
for dau, cuoi, nghi in cfg['doan']:
    i, _ = tim(dau, 0); _, j = tim(cuoi, i); a, b = chu[i]['tu'], chu[j]['den']
    # nới ra tới giữa khoảng lặng hai bên, nhiều nhất 0,12 và 0,25 giây, để không cụt chữ
    a0 = max(a - .12, (a + chu[i - 1]['den']) / 2 if i else 0); b0 = min(b + .25, (b + chu[j + 1]['tu']) / 2 if j + 1 < len(chu) else b + .25)
    s = y[int(a0 * SR):int(b0 * SR)].copy(); f = int(.012 * SR); s[:f] *= np.linspace(0, 1, f); s[-f:] *= np.linspace(1, 0, f); o = n / SR + a - a0
    C += [{**c, 'tu': round(c['tu'] - a + o, 3), 'den': round(c['den'] - a + o, 3)} for c in chu[i:j + 1]]; D.append({'tu': round(a, 3), 'den': round(b, 3), 'o': round(o, 3)})
    im = np.zeros(max(0, int((nghi - (b0 - b)) * SR)), np.float32); ra += [s, im]; n += len(s) + len(im)
dai = int(sum(map(len, ra)) / SR * 30) / 30; y2 = np.concatenate(ra + [np.zeros(SR // 5, np.float32)]); f = wave.open(str(V / 'voice/ngan.wav'), 'wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(y2.astype(np.int16).tobytes()); f.close()
json.dump({'dai': round(dai, 4), 'chu': C, 'doan': D}, open(V / 'voice/ngan.json', 'w'), ensure_ascii=False)
print(f'{dai:.1f} giây, {len(C)} chữ'); [print(f"{d['o']:6.2f}  {q[0]} … {q[1]}") for d, q in zip(D, cfg['doan'])]
