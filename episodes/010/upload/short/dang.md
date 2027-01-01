# Bản ngắn của tập 010 · đăng TikTok, Facebook, YouTube Shorts

**Trạng thái 1/1/2027:** người soát cho ĐẠT, đã sửa cả năm chỗ nên sửa và dựng bản 1080p. Bản 1080p cũng ĐẠT, đã sửa cả bốn chỗ nên sửa. Chưa đăng nơi nào. Chưa được phép đăng: hỏi người dùng riêng.

**KHÔNG đăng trước khi tập đầy đủ công khai** (20:00 ngày 16/1/2027).

| Đăng ở đâu | File |
|---|---|
| TikTok, Facebook Reels | `short.mp4` (cuối bài ghi "Full lesson on YouTube") |
| YouTube Shorts | `short-youtube.mp4` (cuối bài ghi "Full lesson on my channel", dựng bằng `ngan.html?kenh=yt`) |
| Ảnh bìa | `bia-short.jpg`. Nơi nào không cho tải ảnh lên thì chọn khung hình ở giây 1,5 (ba thẻ CALL đánh số, chữ "3 phone calls on record. A small AI got it wrong") |

Cả hai dài 59 giây, 1080x1920.

Tập đầy đủ: https://youtu.be/gkY8lNeqkdw, công chiếu 20:00 ngày 16/1/2027. Bản ngắn lên sau đó một ngày.

Phụ đề không in vào hình. Chữ lớn trên hình đã đủ cho người tắt tiếng theo dõi. File phụ đề 9 thứ tiếng ở `captions/`, mỗi file 20 câu. Chạy lại `phu-de.mjs 010 ghep` thì mất câu 1 ("We watch a real model…") và câu 15 ("We give it a small board…"), vì giọng bỏ chữ "First" và "Then" ở đầu câu: phải thêm lại bằng tay, rồi chép lại các file `short.*.srt`. Câu 18 (vi, ja, ko) và câu 20 (vi) cũng đã sửa tay theo người soát bản 1080p; `phu-de/*.json` đã sửa theo.

**Không gắn thẻ** #xfinity hay tài khoản của hãng. Vụ hoàn tiền là chuyện dựng cho bài thử, hãng không liên quan.

## YouTube Shorts

- **Tên:** 3 Calls on Record. A Small AI Wrote "Once."
- **Mô tả:**

```
Three numbered call records sat in front of a small AI model, and in one run it wrote that it had called once. Seeing every record is not the same as having counted them. So don't make the AI count: let ordinary code keep the count, and show it the number.

From a real test of the very small model Qwen3-0.6B, run by Bojie Li on July 30, 2026 (Beijing time). Three runs without the board, three with it. It shows what can happen, not how often. None of the six runs made a fourth call.

The calls, searches and board were written in advance, and the cards here are shortened. The refund case is made up, and Xfinity had no part in it. The model's words are real, but the test stopped each reply at about a hundred words. The run that wrote "once" was still thinking when it was cut off, so it never gave an answer.

"1 of 3" without the board is this channel's own reading of the replies. The book says 2 of 3: its test code looks for words like "limit", and one reply had that word but was cut off before it decided anything. With the board, all three said it, one of them while still thinking, before it was cut off.

Adapted from the open-source book "AI Agents in Depth" by Bojie Li (Apache License 2.0).
Book: https://github.com/bojieli/ai-agent-book
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic. #AI #AIagents
```

- Đăng xong, vào Studio, mục **Video liên quan**, chọn tập đầy đủ. Đây là đường link duy nhất bấm được từ Shorts.
- Phụ đề: tải `captions/en.srt` và các ngôn ngữ khác, chọn "Có thông tin thời gian".
- **Sử dụng AI:** chọn Có, vì giọng tổng hợp nghe như người thật.

## TikTok

```
3 phone calls on record. A small AI wrote "once." Seeing every record is not the same as counting them, so let plain code count, and show the AI the number. A real test of the very small model Qwen3-0.6B, run by Bojie Li: 3 runs without the board, 3 with it. It shows what can happen, not how often. The calls and the board were written in advance, the AI's words are real, and the test stopped the "once" run before it answered. With the board, all three runs said the limit was reached, one of them cut off while still thinking; without it, one of three did. That "one" is our own reading; the book says two. Made-up refund case; Xfinity had no part in it. Adapted from the book "AI Agents in Depth" by Bojie Li, Apache License 2.0: github.com/bojieli/ai-agent-book. Voice is synthetic. Full lesson on YouTube: AIMadeOfClay #ai #aiagents #llm #learnontiktok #claymation
```

- Bật phụ đề tự động của TikTok rồi đọc lại một lượt, sửa chỗ nghe nhầm.
- **Nhãn "AI-generated content":** bật, vì giọng tổng hợp nghe như người thật.

## Facebook Reels

```
A small AI model had one rule: never call the same company more than three times.

Three numbered call records were right in front of it. In one run, it wrote: "I used the phone_call function once."

Seeing everything is not the same as having counted it. So let ordinary code count, and put the number where the AI reads it: calls to Xfinity, 3 of 3, limit reached. With that board, all three runs said the limit was reached, though the test cut one of them off while it was still thinking. Without it, one of three did; the other two were cut off before they got there.

From a real test of the very small model Qwen3-0.6B, run by Bojie Li on July 30, 2026 (Beijing time). It shows what can happen, not how often, and none of the six runs made a fourth call. The calls, searches and board were written in advance; the model's words are real, stopped at about a hundred words each. "One of three" is our own reading of the replies; the book's keyword check says two of three. The refund case is made up, and Xfinity had no part in it. Adapted from the open-source book "AI Agents in Depth" by Bojie Li (Apache License 2.0): github.com/bojieli/ai-agent-book. The voice is synthetic.
```

- **Bình luận đầu tiên:**

```
Full lesson (7 minutes): https://youtu.be/gkY8lNeqkdw
```

- Phụ đề: Facebook nhận file có đuôi mã vùng: en_US, vi_VN, es_LA, pt_BR, de_DE, fr_FR, ja_JP, ko_KR, id_ID.
- Bật nhãn AI.
