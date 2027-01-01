#!/usr/bin/env python3
# don.py <tập>: video đã xong thì bỏ các ghi chú "chưa có", "ước lượng" trong youtube.md, và kiểm bộ đăng đủ file
import json, re, subprocess, sys, os
t = sys.argv[1]; R = f"/Volumes/Data/self/ai-learning/episodes/{t}"; p = f"{R}/upload/youtube.md"; s = open(p).read()
d = json.load(open(f"{R}/voice/nhip.json"))["dai"]; phut = f"{int(d + .5) // 60}:{int(d + .5) % 60:02d}"; bang = re.search(r"^\| .+? \| `.+?` \|$", s, re.M) and "python3 - " in s
L = s.split("\n"); L[2] = f"Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài {phut})" + (", khớp với video. Nhịp có đổi thì chạy lệnh ở cuối file để lấy lại mốc." if bang else ", khớp với video. Chạy lại `nhip.py` thì phải lấy lại mốc.")
o = []
for l in L:
    if l.startswith("| Video |"): l = f"| Video | `video.mp4` (1080p, {phut}) |"
    if l.startswith("- **Mốc mục lục và độ dài đang là ước lượng"): continue
    if l.startswith("- Còn phải điền"): l = "- Còn phải điền: link các tập khác khi đã đăng. Giờ mới dẫn tập 001 và danh sách phát."
    if l.startswith("Mốc ở phần Mô tả tính từ `voice/gia.json`"): l = "Mốc ở phần Mô tả tính từ `voice/nhip.json`. Chạy lại lệnh dưới đây ở thư mục gốc của repo mỗi khi nhịp đổi. Lệnh tìm mấy chữ đầu của từng phần rồi in ra mục lục mới và độ dài, không ghi vào file nào. Mục nào ngắn hơn 10 giây thì lệnh báo."
    o.append(l)
open(p, "w").write("\n".join(o))
du = lambda f: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout or 0)
v = f"{R}/upload/video.mp4"; print(t, "video", round(du(v), 2), "nhịp", round(d, 2), "| srt", len(os.listdir(f"{R}/upload/captions")), "| bìa", [f"{os.path.getsize(f'{R}/upload/{b}') // 1000} KB" for b in ("thumbnail.jpg", "thumbnail-2.jpg")], "| giống out:", os.path.getsize(v) == os.path.getsize(f"{R}/out/video.mp4"))
print("  còn sót:", re.findall(r".*(?:ước lượng|chưa thu|lúc chưa có).*", "\n".join(o)))
