"""Nghe lại một bản giọng: đọc có đúng lời đã duyệt không, và mỗi chữ rơi vào giây nào.

  <python có faster-whisper> -B tools/nghe.py episodes/001/voice/ban-1.mp3

Vào:  file giọng, và loi.txt nằm cùng thư mục.
Ra:   <tên bản>.json cạnh file giọng: giờ từng chữ của lời. In ra chỗ máy nghe khác lời.
Nhận dạng chạy trên máy này, không gửi file đi đâu. Máy nghe nhầm được, nên chỗ khác lời là chỗ cần nghe lại, chưa phải lỗi.
"""
import difflib, json, os, pathlib, re, subprocess, sys

os.environ.setdefault('HF_HUB_OFFLINE', '1')
import numpy as np
from faster_whisper import WhisperModel

file = pathlib.Path(sys.argv[1])
doan = (file.parent / 'loi.txt').read_text().strip().split('\n\n')
loi = [(k, w) for k, d in enumerate(doan) for w in d.split()]
tron = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
gio = lambda s: f'{int(s // 60)}:{s % 60:04.1f}'

tho = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(file), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
tieng = np.frombuffer(tho, np.float32)
dai = len(tieng) / 16000
cau, _ = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('LUONG', 4))).transcribe(
    tieng, language='en', word_timestamps=True, beam_size=5, condition_on_previous_text=False)
nghe = [(w.word.strip(), w.start, w.end) for s in cau for w in s.words if tron(w.word)]

moc, khac = [None] * len(loi), []
for viec, a, b, c, d in difflib.SequenceMatcher(None, [tron(w) for _, w in loi], [tron(h[0]) for h in nghe], False).get_opcodes():
    if viec == 'equal':
        for i in range(b - a): moc[a + i] = [nghe[c + i][1], nghe[c + i][2]]
    else:
        khac.append((nghe[min(c, len(nghe) - 1)][1], ' '.join(w for _, w in loi[a:b]) or '(không có)', ' '.join(h[0] for h in nghe[c:d]) or '(không nghe thấy)'))

# Chữ máy không nhận ra thì chia đều khoảng giờ giữa hai chữ đã biết.
biet, i = [m is not None for m in moc], 0
while i < len(moc):
    if moc[i]: i += 1; continue
    j = i
    while j < len(moc) and not moc[j]: j += 1
    a = moc[i - 1][1] if i else 0
    b = max(moc[j][0] if j < len(moc) else dai, a)
    co = np.cumsum([0] + [len(tron(w)) + 1 for _, w in loi[i:j]]); co = co / co[-1]
    for k in range(i, j): moc[k] = [a + (b - a) * co[k - i], a + (b - a) * co[k - i + 1]]
    i = j

file.with_suffix('.json').write_text(json.dumps({'dai': round(dai, 2), 'chu': [
    {'doan': k, 'chu': w, 'tu': round(float(t[0]), 2), 'den': round(float(t[1]), 2), **({} if ro else {'doan_mo': True})}
    for (k, w), t, ro in zip(loi, moc, biet)]}, ensure_ascii=False) + '\n')

print(f'{file.name}: {gio(dai)}, {len(loi)} chữ, máy nghe khớp {sum(biet) / len(biet):.1%}, {len(loi) / dai * 60:.0f} từ mỗi phút kể cả khoảng nghỉ')
for k, d in enumerate(doan):
    cua = [t for (n, _), t in zip(loi, moc) if n == k]
    truoc = next((t[1] for (n, _), t in zip(reversed(loi), reversed(moc)) if n == k - 1), 0)
    print(f'  {gio(cua[0][0])}  {cua[-1][1] - cua[0][0]:5.1f} giây, {len(cua) / (cua[-1][1] - cua[0][0]) * 60:.0f} từ/phút, nghỉ trước {cua[0][0] - truoc:.1f}s  {" ".join(d.split()[:6])}…')
print(f'{len(khac)} chỗ khác lời:')
for t, a, b in khac: print(f'  {gio(t)}  lời: {a}  |  nghe: {b}')
