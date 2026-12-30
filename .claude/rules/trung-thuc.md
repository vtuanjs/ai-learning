---
paths:
  - "docs/**"
  - "episodes/**"
  - "brand/channel.md"
---

# Trung thực

Kênh dạy kiến thức, nên một con số sai làm hỏng cả chuỗi.

## Nguồn

- Mỗi câu trong lời có nguồn, hoặc ghi `–` nếu là câu dẫn hay hình dung của mình.
- **Mở nguồn ra đọc rồi mới viết.** Mới đọc phần tóm tắt thì ghi là mới đọc tóm tắt, và chưa dùng số của bài đó.
- Lấy số từ khoá học thì đối chiếu lại với `book-en/` ở commit `2531d2b` và `EXPERIMENT_LEDGER.md` của chương. Có `evidence.json` thì đọc từng lệnh gọi, vì ở đó thường có chuyện hay hơn phần tóm tắt.
- Trước khi viết mỗi tập, tìm lại chủ đề đó trên web. Con số dễ cũ thì hiện ngày ngay trên hình.

## Nhãn góc màn hình

| Nhãn | Dùng khi |
|---|---|
| `REAL RUN` | Lượt chạy thật, có file kết quả. Kèm tên model và ngày |
| `BOOK EXAMPLE` | Ví dụ minh hoạ của sách |
| `DRAWING` | Hình ví von, không phải dữ liệu |

- Câu model nói được diễn lại thì phải nói là tóm lại ("in short"). Trích nguyên văn thì hiện nguyên văn trên bảng phẳng.
- Nói rõ điều kiện làm nên con số. Ví dụ ở tập 001: tỷ giá là bảng cố định trong code, không phải giá thị trường.
- Một lượt chạy cho thấy chuyện gì **có thể** xảy ra, không cho biết xảy ra bao nhiêu lần. Nói câu đó ra.
- Mỗi tập nói một lần chỗ hình ví von không còn đúng.
- Chỗ giới nghiên cứu còn cãi nhau thì nói là còn cãi nhau.

## Bản quyền

- Mô tả mỗi tập ghi: Bojie Li, tên sách, link, Apache License 2.0, "adapted".
- Hình trong bài báo thì vẽ lại, không chụp. Không dùng logo của hãng khác. Tên model chỉ để nói đang thử cái gì.
- Không dùng dữ liệu, sơ đồ, log hay tên khách hàng của công ty.
- Giọng là giọng tổng hợp: mô tả kênh đã ghi, và bật nhãn nội dung AI khi nền tảng yêu cầu.
