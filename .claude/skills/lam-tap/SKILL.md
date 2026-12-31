---
name: lam-tap
description: Quy trình làm một tập video cho kênh YouTube AIMadeOfClay, từ lời, hình tĩnh, giọng ElevenLabs, chuyển động, render tới bộ đăng YouTube. Dùng khi người dùng gõ /lam-tap, nói "làm tập 002", "làm tiếp đi", "duyệt lời rồi", "duyệt hình", "tạo giọng", "dựng chuyển động", "render", "sửa cảnh 3", "làm thumbnail", "chuẩn bị đăng", hoặc nhắc tới một tập trong docs/video-plan.md, kể cả khi họ không nhắc tới skill.
argument-hint: "[số tập, bỏ trống thì làm tiếp tập đang dở]"
---

# Làm một tập

Tập cần làm: $ARGUMENTS

Mỗi tập có thể kéo qua nhiều session, nên thứ gì cần nhớ phải nằm trong file. Quyết định chung ở `CLAUDE.md`, luật hình và số liệu ở `.claude/rules/`, tiến độ ở `PROGRESS.md`. File này chỉ nói cách làm.

**Không sửa file này khi đang làm một tập.** Trạng thái, giá thật và chỗ làm thấy khác với hướng dẫn thì ghi vào `PROGRESS.md`. Chỉ sửa skill khi người dùng bảo.

## Đang ở bước nào

Đọc `PROGRESS.md`, rồi nhìn file:

| Thấy gì | Làm gì |
|---|---|
| Chưa có `docs/loi/<tập>.md` | Bước 1 |
| Có lời, người soát chưa cho ĐẠT (`node tools/soat.mjs`) | Sửa rồi soát lại |
| Lời đã ĐẠT, chưa đủ `episodes/<tập>/hinh/` | Bước 2 |
| Đủ hình, người dùng chưa chốt | Soát hình, rồi chờ chốt |
| Đã chốt, chưa có `voice/all.mp3` | Bước 3 |
| Có giọng, chưa có `index.html` | Bước 4 |
| Có `index.html`, chưa có `upload/video.mp4` | Bước 5 |
| Có video | Bước 6 |

Mở đầu bằng một câu cho người dùng biết đang ở bước nào. **Chỉ dừng chờ người dùng một chỗ: trước khi thu âm,** chốt lời, hình và số credit cùng lúc. Chỗ khác thì agent `nguoi-soat` soát, đạt là làm tiếp. Đổi một câu sau khi đã có giọng là phải làm lại giọng, mốc giờ và render.

## Bước 1 · Lời

Gọi skill `viet-loi`. Người soát cho ĐẠT thì sang bước 2 luôn.

## Bước 2 · Hình tĩnh

1. Mỗi cảnh trong lời có ít nhất một hình 1920x1080, đúng lúc hình nói rõ ý nhất. Tên hình theo số cảnh: `1a`, `1b`, `5a1`. Cảnh dựng trong `episodes/<tập>/hinh.html`, mẫu là `episodes/001/hinh.html`.
2. Vẹt ở `brand/mascots.js`, đồ đạc ở `brand/workshop.js`, chụp và vẽ chữ bằng `brand/canh.js` (`chup`, `nhan`, `bang`, `ten`, `chieu`). Số liệu lấy thẳng từ file kết quả của lượt chạy, không lấy từ trí nhớ.
3. `node tools/ve.mjs <tập> --nhanh` để xem bố cục trước (ghi vào thư mục tạm), sửa xong mới bỏ `--nhanh`. Chia tên hình cho 3–4 tiến trình chạy song song cho nhanh.
4. Mở từng hình ra xem. Lỗi hay gặp: nhãn tràn mép, thẻ che đồ nghề, đầu vẹt bị cắt, bong bóng đè lên tường, thẻ mờ chìm vào nền.
5. Ghi `hinh.json`: mỗi hình bắt đầu ở câu nào. `node tools/duyet.mjs <tập>` báo lỗi nếu thiếu hình, sai câu hoặc sai thứ tự, rồi tạo trang duyệt. Bước 4 dùng lại file này để đặt mốc giờ.
6. Gọi một agent `nguoi-soat` mới soát hình, sửa tới khi ĐẠT.
7. Đưa người dùng chốt: lời, trang duyệt, người soát đã tìm ra gì, chỗ nào khác với phần tả trong lời, kèm **giá tạo giọng** (bước 3.2) để khỏi phải dừng thêm lần nữa.

## Bước 3 · Giọng

Qua MCP `elevencreative`. Chỉ làm khi lời và hình đã ĐẠT, và người dùng đã chốt cả số credit.

- **Voice ID:** `mnUw1todjSVbYbPUcJkX`, model `eleven_v4`, giữ `voice_settings` mặc định. Người dùng đã chọn giọng này. Không tự đổi sang giọng khác, kể cả khi công cụ báo lỗi.

1. **Bản gửi.** `node tools/loi.mjs <tập> gui` ghi `episodes/<tập>/voice/loi.txt`. Chép thành `loi-gui.txt` rồi gắn tag cảm xúc, mỗi cảnh một tag và thêm ở chỗ đổi giọng: `[calmly]`, `[curious]`, `[warmly]`, `[amused]`, `[slowly]`. Không tag nào mạnh hơn. `node tools/loi.mjs <tập> tag` phải báo khớp lời đã duyệt.
2. **Báo giá.** `creative_generate_speech` với `estimate_only: true`, và xem credit còn lại bằng `account_get_usage`. Tag cũng tính tiền. Giá các lần trước ở `PROGRESS.md`. Nói rõ mấy bản, bao nhiêu credit, rồi chờ đồng ý.
3. **Tạo** đúng số bản đã đồng ý (`generations_count`, mặc định của công cụ là 2). Dùng lại `flow_id` của bước báo giá. **Không gọi lại khi chờ lâu,** vì mỗi lần gọi là trừ credit thêm.
4. **Chờ** bằng `creative_get_flow_run_status`, đúng nhịp nó báo. Tải về ngay `voice/ban-1.mp3`, `ban-2.mp3`, vì link có hạn. Không ghi link vào file.
5. Tự chọn bản theo số đo (đọc đúng lời, nhịp đều), chép thành `voice/all.mp3`, ghi lý do vào `PROGRESS.md`. Người dùng muốn đổi thì có `tools/chon-giong.mjs`.
6. Đọc sai một câu thì hỏi rồi chỉ tạo lại câu đó.

**Chưa nối được MCP** (không thấy công cụ `elevencreative`): người dùng tự chạy hai lệnh trong một terminal riêng, tại thư mục dự án, rồi mở lại Claude Code:

```bash
claude mcp add --transport http elevencreative https://api.elevenlabs.io/v1/mcp-creative
claude mcp login elevencreative
```

Đường dự phòng: người dùng dán `loi-gui.txt` lên web ElevenLabs với đúng giọng trên, rồi đưa file mp3. Không xin, không đọc, không ghi API key vào đâu cả.

## Bước 4 · Chuyển động

1. Dò giờ từng chữ của `all.mp3` bằng `faster-whisper` trong một venv riêng, đối chiếu với lời. Mẫu: `/Volumes/Data/self/delete-until-dead/studio/voice.py`.
2. Dựng `episodes/<tập>/index.html` từ các cảnh ở bước 2. Hình phụ thuộc duy nhất vào thời gian `t`, không dùng `Math.random` hay đồng hồ thật. Vật hiện ra đúng lúc chữ được đọc.
3. Dựng nháp cỡ nhỏ trước, gọi một agent `nguoi-soat` mới xem và **kể lại ý chính bằng ba câu**. Chỗ nào kể vấp thì sửa chỗ đó: lỗi là ở video, không phải ở người xem. ĐẠT thì sang bước 5.

## Bước 5 · Render

- 1920x1080, 30 hình mỗi giây, H.264, tiếng AAC, độ to quanh -14 LUFS. Chạy nền.
- Xem lại chính file video: tấm ghép hình của cả tập, vài đoạn đang chuyển động, độ dài, độ to.
- Chạy `flash.py` của DeleteUntilDead để chắc không có đoạn chớp nguy hiểm.
- Kiểm tra không có phụ đề nào in trong hình.

## Bước 6 · Bộ đăng

Trong `episodes/<tập>/upload/`:

- `video.mp4`, `thumbnail.jpg`: 1280x720, hình thật trong tập, nhiều nhất bốn chữ, đọc được ở cỡ nhỏ.
- `youtube.md`: tên dưới 60 ký tự và hai tên thay thế, mô tả có mục lục, nguồn, giấy phép của sách, câu nói giọng là tổng hợp, và một bình luận ghim có đáp án câu tự kiểm tra.
- `captions/<ngôn ngữ>.srt`: Anh, Việt, Tây Ban Nha, Bồ Đào Nha, Đức, Pháp, Nhật, Hàn, Indonesia. Bản Anh đúng từng chữ với lời. Bản Việt lấy từ cột Bản Việt.

**Tải lên, hẹn giờ và trả lời bình luận:** mỗi video, mỗi câu trả lời cần một lần đồng ý riêng. Tải lên ở chế độ riêng tư. Công khai ngay thì để người dùng tự bấm. Khoá YouTube của DeleteUntilDead thuộc kênh khác: không mở, không chép, không dùng.

## Xong mỗi bước

Cập nhật `PROGRESS.md`: bảng các tập, nhật ký của tập, credit đã tiêu và bài học nếu có. Xong một tập thì chạy `node tools/loi.mjs phu <mùa>` xem mùa đó còn sót bước nào.
