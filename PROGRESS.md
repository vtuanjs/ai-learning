# Tiến độ

Mọi thứ thay đổi theo từng lần chạy nằm ở đây: tập nào đang ở bước nào, người dùng đã duyệt gì, giá thật, bài học khi làm. Skill, rule và `CLAUDE.md` chỉ ghi cách làm và quyết định chung, không sửa sau mỗi lần chạy.

## Các tập

| Tập | Đang ở đâu | Việc kế tiếp |
|---|---|---|
| 001 | Bước 4 · Chuyển động. Người dùng đã chọn bản giọng 1 (`voice/all.mp3`) | Dựng bản nháp cỡ nhỏ có tiếng, đưa người dùng xem và kể lại |
| N1–N6 | Đã duyệt là sẽ làm, chưa viết lời | Người dùng duyệt danh sách nguồn `docs/nguon-tap-nen.md` |

## Nhật ký tập 001

| Ngày | Chuyện gì |
|---|---|
| 30/12/2026 | Người dùng chốt lời nháp 1 |
| 31/12/2026 | Người dùng muốn mở đầu bằng lời giới thiệu bài học. Nháp 2 thêm phần 0; 878 từ |
| 31/12/2026 | Người dùng chốt nháp 2, duyệt 33 hình, đồng ý khoảng 4.760 credit cho hai bản giọng |
| 31/12/2026 | Tạo hai bản giọng, hết 4.760 credit. Flow ElevenLabs `2E4tEUBYJeCE60LCMGCn` |
| 31/12/2026 | Soát bằng máy: cả hai bản đọc đúng lời. Bản 1 dài 5:23, nghỉ giữa câu 0,44 giây. Bản 2 dài 5:14, nghỉ 0,40 giây |
| 31/12/2026 | Người dùng chọn bản 1 |
| 31/12/2026 | Chèn 65 giây lặng, cả tập dài 6:28. Dựng 29 cảnh chuyển động, làm bản nháp 960x540, chưa có nhạc và tiếng động |

## Credit ElevenLabs

Gói Creator, 121.207 credit mỗi kỳ. Hỏi giá lại trước mỗi lần tạo.

| Ngày | Việc | Credit | Còn lại sau đó |
|---|---|---|---|
| 31/12/2026 | Tập 001, hai bản, 4.761 ký tự kể cả tag | 4.760 | khoảng 91.930 |

Tính ra 0,5 credit mỗi ký tự cho một bản. Ghi chú ở kênh dev nói giá này đang giảm một nửa tới hết 31/12/2026.

## Bài học khi làm

Chỗ nào làm thật mà khác với skill thì ghi vào đây. Chỉ đưa vào skill khi người dùng bảo.

- Bước 2: 31 hình vẽ bằng 4 tiến trình song song mất khoảng 35 giây, vẽ lần lượt mất khoảng hai phút.
- Bước 3 đã chạy thật lần đầu ở tập 001. Từ lúc gọi tới lúc có file mất vài phút. Bước 4 tới 6 chưa chạy lần nào ở đây.
- Bước 3: chạy `tools/nghe.py` cho từng bản rồi `tools/chon-giong.mjs`, để người dùng so hai bản theo từng cảnh thay vì nghe trọn cả hai. `faster-whisper` đang mượn của kênh DeleteUntilDead: `/Volumes/Data/self/delete-until-dead/.venv/bin/python -B` (chỉ đọc, `-B` để không ghi gì vào đó).
- Bước 3: giọng đọc 163–168 từ mỗi phút, nhanh hơn mức 140 dùng để ước lượng trong `tools/loi.mjs`. Khoảng nghỉ giữa hai cảnh chỉ 0,2–0,6 giây, nên bước 4 phải tự chèn khoảng lặng, nhất là sau câu đố ở phần 4.
- Bước 3: `nghe.py` báo khác lời ở con số và ngày tháng thì thường là máy viết khác cách. Cắt riêng đoạn đó cho máy nghe lại rồi mới kết luận.
- Bước 4: `tools/nhip.py` chèn khoảng lặng rồi mới dựng hình theo giờ mới. Mỗi vật gắn vào mấy chữ trong lời (`S.luc('...')`), nên đổi khoảng lặng thì hình tự theo, không phải sửa số giây.
- Bước 4: vẽ một khung mất khoảng 45 ms ở cỡ nháp, 0,3 giây ở 1080p. Xem khung cuối mỗi cảnh trước (`--anh`), rồi vài khung ở đoạn đang cử động, xong mới dựng cả tập.
- Bước 3: hai bản có độ to khoảng -20,5 LUFS, đỉnh khoảng -0,5 dB. Lúc render phải nâng lên -14 LUFS và chặn đỉnh.
