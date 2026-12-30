---
paths:
  - "src/**"
  - "tools/build.js"
  - "tools/check.js"
  - "index.html"
  - "course/**"
  - "REVIEW-FIXES.md"
---

# Sửa khoá học

- **Chỉ sửa `src/`.** `index.html` là bản build. `course/` là bản cũ, để yên. Định dạng ở `src/SCHEMA.md`.
- **Hai bản đi cùng nhau.** Sửa `src/en/` thì sửa luôn `src/vi/`, cùng cấu trúc, cùng số. Một con số thường nằm ở nhiều chỗ: thân bài, `chips`, `cv`, `gs.bd`, bảng, câu hỏi, thẻ nhớ, `upd/`, `test.json`. Tìm hết rồi mới sửa.
- **Giữ chữ rào đón của sách:** may, often, usually, can. Lỗi hay gặp nhất khi tóm tắt là làm rơi những chữ này, hoặc nói rộng hơn sách.
- **Bám đúng sách,** theo `AI-Agents-in-Depth-en.pdf`. Ngoại lệ là các kết quả tác giả đã bỏ hoặc thay: những bước đó theo `book-en/` ở commit `2531d2b`, danh sách ở cuối `REVIEW-FIXES.md`. **Đừng "sửa lại" chúng theo PDF.**
- **Kiến thức ngoài sách** chỉ nằm trong bước Cập nhật 2026, có link nguồn và ngày.
- Một lượt chạy, một model, vài ca thử thì viết đúng như vậy. Không biến thành quy luật.
- Sửa xong: `node tools/check.js` phải 0 lỗi, rồi `node tools/build.js`, rồi mở vài bước vừa sửa ra xem bằng mắt. `cv` ghi đè lên số của `chips`, nên số mới phải hợp với nhãn đang có.
- Ghi mỗi lần soát vào `REVIEW-FIXES.md`: bước nào, cũ là gì, mới là gì, theo nguồn nào.
