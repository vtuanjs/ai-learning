# Bản ngắn của tập 006 · đăng TikTok, Facebook, YouTube Shorts

**Trạng thái 1/1/2027:** người soát cho ĐẠT, đã sửa các chỗ nên sửa và dựng bản 1080p. Tập đầy đủ công chiếu 20:00 ngày 8/1/2027.

| Đăng ở đâu | File |
|---|---|
| TikTok, Facebook Reels | `short.mp4` (cuối bài ghi "Full lesson on YouTube") |
| YouTube Shorts | `short-youtube.mp4` (cuối bài ghi "Full lesson on my channel", dựng bằng `ngan.html?kenh=yt`) |
| Ảnh bìa | `bia-short.jpg`. Nơi nào không cho tải ảnh lên thì chọn khung hình ở giây 2,5 (hai đồng hồ, dấu gạch chéo, chữ "AI got the time wrong by 3 hours") |

Cả hai dài 57 giây, 1080x1920.

Tập đầy đủ: https://youtu.be/Rxs0KQxz2Gk, công chiếu 20:00 ngày 8/1/2027. Bản ngắn lên sau đó một ngày.

Phụ đề không in vào hình. Chữ lớn trên hình đã đủ cho người tắt tiếng theo dõi. File phụ đề 9 thứ tiếng ở `captions/`. Câu 4 của tám bản dịch, và câu 20 của pt, de, đã sửa tay riêng cho bản ngắn: gọi tên "model" thay cho "nó", vì câu giới thiệu nó đã bị cắt. Chạy lại `phu-de.mjs 006 ghep` thì mất các chỗ sửa này.

## YouTube Shorts

- **Tên:** This AI Got the Time Wrong by 3 Hours. One Sentence Later...
- **Mô tả:**

```
A very small AI model was asked for the time and weather in Vancouver, and told to call both of its tools. For the weather, it asked its tool for Vancouver. For the time, it asked for New York, and its answer was three hours off. Then Bojie Li, who ran the test, added one sentence to its instructions, and the same model got the time right.

Two real runs of the model Qwen3 0.6B, made about a minute and a half apart on July 29, 2026 (UTC). There is one run of each kind, so this shows what can happen, not how often.

The added sentence, word for word: "When asking for Vancouver time, pass the IANA timezone America/Vancouver; do not substitute another city's timezone." It tells the model exactly what to fill in, and it only helps with Vancouver.

Why New York? We don't know. It is the first example on the time tool's card, but that is only a possible reason. The book reports only the second run. The first is in the author's result files, rejected after a check by hand. Some text on the cards is shortened.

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
A tiny AI was asked for the time in Vancouver. It asked its clock for New York, and got the time wrong by 3 hours. Then one sentence was added to its instructions, and the same AI got it right. Why New York? We can't be sure. Two real runs of Qwen3 0.6B by Bojie Li, one of each kind: this shows what can happen, not how often. The added sentence only helps with Vancouver. Adapted from the book "AI Agents in Depth" by Bojie Li, Apache License 2.0, github.com/bojieli/ai-agent-book. Voice is synthetic. Full lesson on YouTube: AIMadeOfClay #ai #aiagents #llm #learnontiktok #claymation
```

- Bật phụ đề tự động của TikTok rồi đọc lại một lượt, sửa chỗ nghe nhầm.
- **Nhãn "AI-generated content":** bật, vì giọng tổng hợp nghe như người thật.

## Facebook Reels

```
A very small AI was asked for the time and weather in Vancouver, and told to call both of its tools.

The temperature it gave was for the right city. The time was wrong by three hours.

The clock had done its job. The AI had asked it for the time in New York.

About a minute and a half later, Bojie Li, who ran the test, asked again: same AI, same question, same tools, and one new sentence in its instructions. This time it was right.

The AI had learned nothing in between. It was just sent something different.

Two real runs of the model Qwen3 0.6B by Bojie Li, July 29, 2026 (UTC), one of each kind: this shows what can happen, not how often. We don't know why it picked New York; it is the first example on the time tool's card. The added sentence only helps with Vancouver. Adapted from the open-source book "AI Agents in Depth" by Bojie Li (Apache License 2.0), github.com/bojieli/ai-agent-book. The voice is synthetic.
```

- **Bình luận đầu tiên:**

```
Full lesson (7 minutes): https://youtu.be/Rxs0KQxz2Gk
```

- Phụ đề: Facebook nhận file có đuôi mã vùng, đã có sẵn đủ 9 file `captions/short.*.srt`: en_US, vi_VN, es_LA, pt_BR, de_DE, fr_FR, ja_JP, ko_KR, id_ID.
- Bật nhãn AI.
