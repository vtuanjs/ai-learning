---
name: viet-loi
description: Viết hoặc sửa lời (kịch bản) cho một tập của kênh AIMadeOfClay, tiếng Anh kèm bản Việt và nguồn từng câu, lưu ở docs/loi/<số tập>.md. Dùng mỗi khi viết lời tập mới, sửa câu, đổi câu mở, câu đố, câu kết, hoặc khi người dùng nói "viết tập 002", "viết lời N1", "sửa đoạn 5b", "khó hiểu", "dài quá", "chán", "chưa rõ", kể cả khi họ không nhắc tới skill.
argument-hint: "[số tập, ví dụ 002 hoặc N1]"
---

# Viết lời một tập

Tập cần viết: $ARGUMENTS

Mục tiêu: xem xong, người dùng kể lại được bằng ba câu. Người xem không cần biết code. Mẫu là `docs/loi/001.md`; chép khung file, đừng chép cách kể.

## 1. Gom kiến thức

1. Tìm tập trong `docs/video-plan.md` để biết nó phủ bài nào và hình dung nào trong xưởng.
2. Đọc `src/en/<bài>.json`, các bước Cập nhật 2026 của bài đó trong `src/upd/`, và chương tương ứng trong `book-en/` ở commit `2531d2b`:
   `https://raw.githubusercontent.com/bojieli/ai-agent-book/2531d2b/book-en/chapter<số>.md`
3. Có thí nghiệm thì tìm file kết quả thật trong thư mục `chapter<số>/` của repo đó, và đọc từng lệnh gọi. Tập nền thì theo `docs/nguon-tap-nen.md`.
4. Tìm lại chủ đề trên web: có gì mới hơn, có ai phản bác không?

## 2. Tìm một câu chính

Viết ra trước khi viết lời:

- **Người xem hay nghĩ …, thật ra …**
- **Ví dụ thật dùng cho cả bài.** Ưu tiên một lượt chạy thật có kết quả lạ.
- **Hình dung trong xưởng,** và chỗ hình dung đó không còn đúng.

Không viết được câu đầu tiên thì tập này mới chỉ là danh sách ý. Đọc thêm nguồn rồi thử lại.

## 3. Bảy bước của một tập

1. **Giới thiệu bài học,** rồi vào ví dụ. Không mở bằng câu hỏi. Dưới 45 giây: bài này nói về gì, đi qua mấy chặng, xem xong làm được gì. Chưa dùng từ nào chưa giải thích, không chào dài, không mời đăng ký. Mẫu là phần 0 của tập 001.
2. **Hình dung.** Đặt ví dụ đó vào căn xưởng.
3. **Đoán trước.** Đưa ra cách nghĩ đầu tiên, cho người xem đoán, để yên vài giây.
4. **Nó hoạt động thế nào.** Từng phần một, hết phần nào chốt một câu phần đó.
5. **Xem chạy thật,** nếu có dữ liệu.
6. **Giới hạn và cái giá.** Khi nào không nên dùng, năm 2026 có gì đổi.
7. **Vẽ lại từ đầu,** rồi một câu hỏi tự kiểm tra và một câu dẫn sang tập sau.

Đổi thứ tự được khi câu chuyện cần: tập 001 cho xem chạy thật trước rồi mới đoán. Lời giới thiệu luôn đứng đầu, còn ví dụ đi sau nó thì mỗi tập một kiểu.

## 4. Viết câu

- Câu nói, không phải câu viết. Phần lớn dưới 15 từ, dài nhất 22. Mỗi câu một ý.
- Từ kỹ thuật chỉ xuất hiện sau khi hình đã cho thấy nó là gì. Mỗi tập nhiều nhất ba, bốn từ mới.
- Nối bằng "but" hoặc "so". Chỗ nào chỉ đặt được "and then" thì xem lại thứ tự.
- Nói ra điều lạ rồi dừng, để người xem nghĩ. Không "amazing", không "you won't believe".
- Hài nhẹ một, hai chỗ, và chỉ khi câu đùa giúp hiểu bài. Bỏ đi mà không mất gì thì bỏ hẳn.
- Số viết bằng chữ trong cột Lời, để giọng đọc đúng. Số dạng chữ số nằm trên bảng phẳng.
- Giữ chữ rào đón của nguồn: may, often, in this run.
- Bản Việt là để người dùng soát ý, nên dịch cho tự nhiên, không dịch từng chữ.

## 5. Khung file

Giữ đúng dạng này, vì `tools/loi.mjs` đọc nó:

- Đầu file: số nháp, ngày, trạng thái, người xem nắm được gì, độ dài.
- Mỗi cảnh: `## số · tên`, một dòng nhãn góc màn hình và tả hình, rồi bảng `| Lời | Bản Việt | Nguồn |`. Cảnh con viết `**5a. Tên.**`.
- `## Chỗ cần bạn để ý`: nhiều nhất ba điểm người dùng nên quyết.
- `## Phủ kiến thức`: bảng `| Bước của bài 1-1 | Ở phần |`, mỗi dòng bắt đầu bằng số bước. Bước nào dời sang tập khác thì nói rõ ở dưới bảng.
- `## Nguồn`: `- **S1:** …`, có link. `S` là sách, `E` là lượt chạy thật, `P` là lượt chạy phụ, `C` là code, `R` là bài báo.

## 6. Tự soát

1. `node tools/loi.mjs <số tập>` phải 0 lỗi. Xem từng chỗ nó nhắc.
2. Mở lại nguồn, đối chiếu từng con số và từng câu "nó đã làm X".
3. Đọc như người chưa biết gì: chỗ nào phải nhớ hai thứ cùng lúc? Chỗ nào dùng một từ chưa giải thích?
4. Che cột Lời, chỉ đọc phần tả hình: có theo được câu chuyện không?
5. Bỏ từng câu một: câu nào bỏ đi mà không ai thiếu gì thì cắt.

## 7. Giao người soát

**Viết xong hay sửa xong lời là làm ngay phần này, trong cùng lượt, không đợi ai nhắc.** Tự soát ở phần 6 không thay được, vì người viết không còn thấy chỗ khó hiểu của mình.

1. Gọi agent `nguoi-soat`, mỗi vòng một agent mới. Chỉ nói: soát tập nào, và soát lời. Đừng kể mình nghĩ chỗ nào yếu.
2. Ghi từng lỗi và cách xử lý vào `docs/soat/<số tập>.md`, ghi kết luận bằng `node tools/soat.mjs <số tập> dat` hoặc `chua`.
3. CHƯA ĐẠT thì sửa hết lỗi PHẢI SỬA rồi quay lại bước 1. Không đồng ý với một lỗi thì ghi lý do, đừng lờ đi. Sau ba vòng vẫn chưa đạt thì hỏi người dùng.
4. ĐẠT rồi mới sang bước hình. Không dừng chờ người dùng ở đây: họ chốt một lần trước khi thu âm.

Người soát hoặc người dùng chê "khó hiểu" thì sửa hình dung hoặc thứ tự trước, đừng chỉ đổi chữ. Sửa xong tăng số nháp ở đầu file và cập nhật `PROGRESS.md`. Không sửa skill này khi đang viết một tập.
