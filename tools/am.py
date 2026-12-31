"""Trộn giọng với tiếng động trong xưởng và nhạc nền. Mọi âm đều tự tổng hợp nên không vướng bản quyền.

  <python có numpy> -B tools/am.py voice/nhip.wav tieng.json ra.wav

tieng.json: [{t, ten, to}] do trang chuyển động báo ra. ten 'nhac' đặt mức nhạc từ lúc t (0 là tắt, 1 là bình thường).
Nhạc luôn nhỏ hơn giọng hơn 10 dB, và tự hạ xuống khi có tiếng nói.
"""
import json, sys, wave
import numpy as np
SR = 44100; w = wave.open(sys.argv[1]); assert w.getframerate() == SR and w.getnchannels() == 1
giong = np.frombuffer(w.readframes(10 ** 9), np.int16).astype(np.float32) / 32768; N = len(giong); viec = json.load(open(sys.argv[2]))
rng = np.random.default_rng(5); T = lambda d: np.arange(int(d * SR)) / SR
def on(d, thap, cao):
    """Tiếng rào đã lọc, chỉ giữ dải từ thap tới cao Hz"""
    n = int(d * SR); F = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); F *= 1 / (1 + (thap / np.maximum(f, 1)) ** 4) / (1 + (f / cao) ** 4); y = np.fft.irfft(F, n); return y / (np.abs(y).max() + 1e-9)
sin = lambda f, t: np.sin(2 * np.pi * f * t)
def am(ten):
    if ten == 'giay': t = T(.13); return .10 * on(.13, 1400, 5200) * (np.exp(-t * 60) + .5 * np.exp(-((t - .05) / .012) ** 2)) + .05 * sin(210, t) * np.exp(-t * 50)
    if ten == 'viet': t = T(.16); return .05 * on(.16, 2500, 6500) * np.clip(sin(19, t), 0, 1) * np.exp(-t * 6)
    if ten == 'pop': t = T(.1); return .13 * np.sin(2 * np.pi * (300 * t + 1500 * t * t)) * np.exp(-t * 38) * np.minimum(1, t / .004)
    if ten == 'quet': t = T(.62); return .13 * on(.62, 900, 4200) * np.sin(np.pi * np.minimum(1, t / .62)) ** 1.3 * (.7 + .3 * sin(13, t))
    if ten == 'goc': t = T(.12); return .16 * (sin(860, t) + .6 * sin(1390, t)) * np.exp(-t * 62)
    if ten == 'dat': t = T(.16); return .20 * np.sin(2 * np.pi * (85 * t + 70 * (1 - np.exp(-t * 40)) / 40)) * np.exp(-t * 26) + .03 * on(.16, 300, 1800) * np.exp(-t * 60)
    if ten == 'cham': t = T(.35); return .05 * (sin(1960, t) * np.exp(-t * 15) + .7 * sin(3130, t) * np.exp(-t * 22) + .5 * sin(4410, t) * np.exp(-t * 34)) + .06 * sin(240, t) * np.exp(-t * 45)
    raise SystemExit(f'am.py: không có tiếng "{ten}"')
def dat(vao, t, x, g=1.0):
    a = int(t * SR)
    if 0 <= a < N: n = min(len(x), N - a); vao[a:a + n] += x[:n] * g
dong = np.zeros(N, np.float32)
for v in viec:
    if v['ten'] != 'nhac': dat(dong, v['t'], am(v['ten']), v['to'])
# Nhạc: đàn gỗ gõ thong thả, bốn hợp âm C, Am, F, G, 100 nhịp mỗi phút
muc = sorted((v for v in viec if v['ten'] == 'nhac'), key=lambda v: v['t']); nhac = np.zeros(N, np.float32)
if muc:
    P = 60 / 100; HOP = [(48, [60, 64, 67, 72]), (45, [57, 60, 64, 69]), (41, [57, 60, 65, 69]), (43, [59, 62, 67, 71])]; MAU = [[0, None, 2, 1, None, 3, 2, None], [0, 2, None, 3, None, 2, 1, None]]; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    def go(m): t = T(.5); f = hz(m); return (sin(f, t) * np.exp(-t * 8) + .32 * sin(3.98 * f, t) * np.exp(-t * 28) + .1 * sin(9.2 * f, t) * np.exp(-t * 60)) * np.minimum(1, t / .003)
    def tram(m): t = T(.7); f = hz(m); return (sin(f, t) + .5 * sin(2 * f, t) + .2 * sin(3 * f, t)) * np.exp(-t * 5) * np.minimum(1, t / .008)
    KHO = {}; lay = lambda f, m: KHO.setdefault((f, m), f(m)); o, t0 = 0, muc[0]['t']
    while t0 + o * P / 2 < N / SR:
        t = t0 + o * P / 2 + (.02 if o % 2 else 0); bar, k = divmod(o, 8); goc, not_ = HOP[bar % 4]; m = MAU[bar % 2][k]
        if m is not None: dat(nhac, t, lay(go, not_[m]), .075 * (1.15 if k == 0 else .85))
        if k in (0, 4): dat(nhac, t, lay(tram, goc), .06)
        if k % 2: x = T(.05); dat(nhac, t, on(.05, 5000, 11000) * np.exp(-x * 90), .010)
        o += 1
    bien = np.interp(np.arange(N) / SR, *zip(*[(a, b) for i, v in enumerate(muc) for a, b in ((v['t'], muc[i - 1]['to'] if i else 0), (v['t'] + .35, v['to']))]), left=0)
    H = 441; to = np.sqrt((giong[:N // H * H].reshape(-1, H) ** 2).mean(1)); co = (to > .012).astype(np.float32); e = np.zeros_like(co); g = 0.0
    for i, c in enumerate(co): g += (c - g) * (.25 if c > g else .025); e[i] = g
    nhac *= 2.2 * bien * (1 - .5 * np.interp(np.arange(N), np.arange(len(e)) * H, e))
db = lambda x: 20 * np.log10(np.sqrt((x[np.abs(giong) > .02] ** 2).mean()) + 1e-9); print(f'giọng {db(giong):.1f} dB, nhạc khi có giọng {db(nhac):.1f} dB, {sum(v["ten"] != "nhac" for v in viec)} tiếng động')
y = giong + dong + nhac; y = np.tanh(y * 1.0) if np.abs(y).max() > .98 else y
with wave.open(sys.argv[3], 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
