---
paths:
  - "brand/**"
  - "docs/style/**"
  - "episodes/**"
---

# Hình và tiếng

Người dùng đã từ chối kiểu cắt giật, và cũng đã chê bản nháp đầu là buồn ngủ vì nói chậm và hình không sống động. Khi lời khuyên chung về "giữ chân người xem" cãi lại file này thì theo file này.

## Căn xưởng

Mỗi đồ vật mang đúng một nghĩa ở mọi tập. Bảng đầy đủ ở `docs/video-plan.md`, đồ đạc và màu ở `brand/workshop.js`.

- Vẹt là model. **Tấm trải xanh** là mặt bàn, tức ngữ cảnh: thứ gì nằm trên đó thì model thấy.
- Thẻ đầu **xanh dương** là thứ được đưa cho model (nội quy, câu hỏi, kết quả). Thẻ đầu **cam** là thứ model viết ra (yêu cầu, câu trả lời). Đồ nghề **xanh lá** là tool. Tủ **tím khói** là bộ nhớ.
- **Đỏ gạch** chỉ dùng cho kết quả hỏng. Model từ chối một cách trung thực thì không phải hỏng.
- Cần đồ mới thì nặn trong `brand/workshop.js` để tập sau dùng lại, không đặt trong file của tập. Thêm tham số thì giữ mặc định cũ.

## Hình

- Mỗi lúc chỉ một thứ thay đổi. Không rung, không chớp, không meme.
- **Trên hình luôn có việc xảy ra.** Ngoài lúc người xem đang đọc hoặc đang nghĩ, không để hình đứng yên quá 3 giây: máy quay đổi góc, Vẹt phản ứng, thẻ bay tới. Cho xem việc xảy ra thay vì hiện một bảng chữ.
- Hình không được chớp quá 3 lần một giây (`flash.py` đo). Máy quay lướt nhanh qua các hàng thẻ có sọc là dễ bị nhất: khi trên bàn có nhiều thẻ thì đi chậm từ 1,8 giây trở lên, hoặc hoà mờ sang góc mới (`quay(...)` thêm `'hoa'`). Đừng đổi góc máy đúng lúc thẻ đang bay hay chổi đang quét.
- **3D để hiểu, bảng phẳng để chính xác.** Số, code và bảng so sánh nằm trên bảng phẳng đứng yên.
- Vật hiện ra đúng lúc lời nhắc tới nó. Hình không cần nói lại điều lời vừa nói bằng chữ.
- Chữ phải đọc thì ít nhất 28 px ở khung 1080p. Phông Baloo 2, Inter, JetBrains Mono.
- **Không in phụ đề vào hình.** Chừa khoảng 15% dưới cùng, vì CC của YouTube thường hiện ở đó.
- Khung 16:9. Không chép hình của kênh dev: tường kem thay tường tím, không có người kể chuyện trên hình.

## Tiếng

- Giọng đi trước. Nhạc thấp hơn giọng ít nhất 10 dB, và **tắt hẳn khi giải thích chỗ khó.**
- Tiếng động chỉ đến từ việc xảy ra trong xưởng: giấy đặt xuống, ngăn kéo mở, chuông cửa.
- Đọc nhanh hơn bản thu khoảng 10%, giữ nguyên cao độ. Giữa hai cảnh nghỉ khoảng 0,35 giây. Sau câu đố để 2,5–3 giây cho người xem đoán. Chỉ nghỉ quá 1 giây ở chỗ cần nghĩ.

## Trước khi nói là xong

- **Mở từng ảnh ra xem.** Lỗi đã gặp: chữ chìm trong vật, mặt bàn có sọc vì trùng mặt sàn, mào vẹt bị cắt ở mép, thẻ che chân.
- Claude không nghe được. Đo độ to và mức chênh giọng với nhạc, rồi nhờ người dùng nghe.
