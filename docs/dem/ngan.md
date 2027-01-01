# Làm bản ngắn dọc của một tập

Đăng TikTok, Facebook Reels, YouTube Shorts. Khuôn: `episodes/002/` (`ngan.json`, `ngan.html`, `upload/short/dang.md`) và `episodes/001/`. Đọc các gạch đầu dòng "Bản ngắn dọc" trong `PROGRESS.md` trước: đó là lỗi đã trả giá.

## Luật

- Cắt từ giọng đã thu (`voice/nhip.wav`) bằng `tools/cat.py`. **Không thu thêm, không tốn credit.** 40–55 giây, 1080x1920.
- Một chuyện duy nhất, hiểu được khi chưa xem tập nào và khi tắt tiếng: chữ lớn trên hình kể đủ chuyện. Ưu tiên chuyện thật có kết quả lạ. Tập không có lượt chạy thật thì chọn một ví dụ dễ thấy nhất.
- Kết quả lạ hiện trong 2 giây đầu, rồi mới kể vì sao.
- Với mỗi câu cắt ra, hỏi: người lạ nghe riêng câu này có hiểu sai không? Giữ chữ rào đón. Từ chỉ trỏ ("that", "this run", "too") phải có thứ nó chỉ vào, trong lời hoặc trên hình. Điều kiện làm nên con số phải còn trong lời hoặc trên hình.
- Số và câu trích đúng nguồn ở `docs/loi/<tập>.md`. Nhãn `REAL RUN` / `BOOK EXAMPLE` / `DRAWING` đúng từng lúc. Một lượt chạy thì ghi "one run: what can happen, not how often".
- Câu kết trên hình: "Full lesson on YouTube"; có `?kenh=yt` thì "Full lesson on my channel".
- Thứ cần đọc nằm trong y 180–1450 của khung 1080x1920, tránh cột nút bên phải phía dưới. Không in phụ đề. Không đứng yên quá 3 giây. Chớp dưới 3 lần mỗi giây.
- Chỉ sửa `episodes/<tập>/ngan.json`, `ngan.html`, `voice/ngan.*`, `out/ngan-nhap.mp4`, `upload/short/`. Không đụng `index.html`, `out/video.mp4`, phần còn lại của `upload/`, `brand/`, `tools/`. Mọi lệnh vẽ, dựng chạy qua `xep.sh`.

## Hai người soát bắt được gì ở bản ngắn 002

- Dòng tiêu đề mở đầu đọc riêng, không có tiếng, không được có hai nghĩa. "This AI guessed about half the prices" bị hiểu thành "đoán trúng một nửa"; dùng đúng câu của giọng.
- Câu rào đón "one run…" để trong lời (câu đã thu) hoặc đứng đủ lâu để đọc. Đọc thầm khoảng 3 chữ tiếng Anh mỗi giây: cộng hết chữ trên một cảnh rồi so với độ dài cảnh.
- "that site", "too", "went back": vế trước đã bị cắt nên nghe cụt. Bỏ câu, hoặc cho hình có thứ nó chỉ vào.
- Hình không được kể thêm chuyện nguồn không nói: 16 ô trống văng ra từ hộp trông như hộp giữ số giá đó. Số lần một việc xảy ra trên hình đúng bằng nguồn.
- Nhãn "word for word" phải dán sát đúng câu trích, không sát câu tóm lại.
- Chữ đăng giữ đủ điều kiện và chỗ chưa rõ mà mô tả tập đầy đủ đã ghi.
- Chữ "AI" và chủ đề phải có trên hình trong 3 giây đầu, không đợi tới cảnh thứ hai.
- Chữ đăng ở cả ba nơi, kể cả TikTok, đều ghi: tên sách, by Bojie Li, Apache License 2.0, github.com/bojieli/ai-agent-book.
- Nhãn ở đáy khung phải nằm trên y 1400, nhãn bên phải nằm trong x 930.
- "One real run of <model> by Bojie Li" đọc thành tác giả sách làm ra model. Viết "one real run of <model>, run by Bojie Li".

## Giao

1. `ngan.json`, `ngan.html`, bản nháp nhỏ `out/ngan-nhap.mp4`. **Chưa dựng 1080p:** đợi người soát cho ĐẠT.
2. `upload/short/dang.md` theo mẫu 002. Tập chưa công khai thì chỗ link ghi `LINK TẬP ĐẦY ĐỦ`.
3. Tự mở khung hình ra xem và đo chớp.

## Sau khi người soát cho ĐẠT

Trong `episodes/<tập>/upload/short/`, như tập 002:

- `short.mp4` và `short-youtube.mp4` (bản sau thêm `?kenh=yt`), 1080x1920. Hai bản chỉ khác đoạn cuối, nên dựng một bản rồi vá đoạn cuối cho bản kia.
- Bản nén dưới 9,9 MB của từng file ở thư mục tạm, vì công cụ tải lên của trình duyệt chỉ nhận 10 MB.
- `bia-short.jpg` 1080x1920, chữ đọc được ở cỡ nhỏ.
- `captions/`: `node tools/phu-de.mjs <tập> ghep` cho 9 thứ tiếng, rồi chép thành `short.en_US.srt`, `vi_VN`, `es_LA`, `pt_BR`, `de_DE`, `fr_FR`, `ja_JP`, `ko_KR`, `id_ID` cho Facebook. Đọc lại câu nào bị cắt giữa chừng: câu cuối đoạn kết bằng dấu phẩy thì đổi thành dấu chấm, câu dịch còn thừa phần đã cắt thì bỏ phần đó. Phụ đề tập dài trong `upload/captions/` không được đổi.
- Cập nhật `dang.md`. Đo lại: độ dài, LUFS, chớp, phụ đề không quá cuối video.
