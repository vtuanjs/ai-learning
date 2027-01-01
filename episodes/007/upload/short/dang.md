# Bản ngắn của tập 007 · đăng TikTok, Facebook, YouTube Shorts

**Trạng thái 1/1/2027:** bản 1080p ĐẠT ở lượt soát cuối thứ hai (đã nói rõ bottom là chỗ AI đọc trước). Chưa đăng nơi nào.

| Đăng ở đâu | File |
|---|---|
| TikTok, Facebook Reels | `short.mp4` (cuối bài ghi "Full lesson on YouTube") |
| YouTube Shorts | `short-youtube.mp4` (cuối bài ghi "Full lesson on my channel", dựng bằng `ngan.html?kenh=yt`) |
| Ảnh bìa | `bia-short.jpg`. Nơi nào không cho tải ảnh lên thì chọn khung hình ở giây 1,2 (mẩu ghi đang rơi, chữ "Change one card, and the AI redoes every tag…"). Vẽ lại: `--trang 'ngan.html?bia=1' --doc --that --anh 1.2` |

Cả hai dài 60 giây (59,8), 1080x1920.

Tập đầy đủ: https://youtu.be/_v6kQM6qq4E, công chiếu 20:00 ngày 10/1/2027. Bản ngắn lên sau đó một ngày.

Phụ đề không in vào hình. Chữ lớn trên hình đã đủ cho người tắt tiếng theo dõi. File phụ đề 9 thứ tiếng ở `captions/`, do `phu-de.mjs 007 ghep` ghi, không phải sửa tay câu nào. Chạy lại lệnh đó thì chép lại các file `short.*.srt`.

**"bottom" và "top" là của chồng thẻ, không phải của đoạn chữ.** AI đọc từ dưới lên, nên "bottom" là phần đọc trước, tức đầu prompt. Sửa chữ đăng thì giữ câu nói rõ điều đó, nếu không người đọc sẽ làm ngược.

**Không ghi giá tiền** vào chữ đăng: giá thay đổi, còn bản ngắn nằm trên mạng lâu. Giá và ngày xem giá nằm ở mô tả tập đầy đủ.

## YouTube Shorts

- **Tên:** One Line With the Time Can Make an AI Redo Its Work
- **Mô tả:**

```
Each time an AI agent calls its model, the whole stack of text goes in again. Work the model already did on that text can be saved and reused, but only up to the first thing that changed. Put the time at the very bottom of the stack, the part the AI reads first, and everything above it has to be done again. That is what you pay for: reading it all again costs more and takes longer. So keep the bottom still, and put the clock on top. Each new time is a new card. The old clock card stays where it is, so its tag can be used again.

In this stack, the bottom is what the AI reads first. So in a real prompt, the time belongs near the end, not at the start.

This is a drawing, not a test result. The clay tags stand for the KV cache: real tags are long lists of numbers, made for every token, not for every card. Using them again in the next call is usually called prompt caching. Saved tags are only kept for a while, a very short text may not be saved at all, and with some services developers must turn saving on.

Is the shop still open at 2:06? Yes. But nothing checks whether an old tag is still right, so it has to go anyway.

The clock in a support agent's rules is an example from the open-source book "AI Agents in Depth" by Bojie Li (Apache License 2.0), adapted. The opening hours, the customer's question and the words on the tags are ours.
Book: https://github.com/bojieli/ai-agent-book
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic. #AI #AIagents
```

- Đăng xong, vào Studio, mục **Video liên quan**, chọn tập đầy đủ. Đây là đường link duy nhất bấm được từ Shorts.
- Phụ đề: tải `captions/en.srt` và các ngôn ngữ khác, chọn "Có thông tin thời gian".
- **Sử dụng AI:** chọn Có, vì giọng tổng hợp nghe như người thật.

## TikTok

```
An AI reads this stack from the bottom up. Change one card at the bottom, and it makes every tag from there up again. The tags are work the model already did. The service that runs it can save them and use them again in the next call, but only up to the first thing that changed. Making them again costs time and money. Still open at 2:06? Yes. But nothing checks whether an old tag is still right. So keep the bottom still, and put the clock on top. Each new time is a new card. The old clock card stays where it is, so its tag can be used again. In this stack, the bottom is what the AI reads first. So in a real prompt, the time belongs near the end, not at the start. A drawing, not a test: real tags are lists of numbers (the KV cache), kept only for a while. Some services need saving turned on. Clock example adapted from AI Agents in Depth by Bojie Li (Apache License 2.0), github.com/bojieli/ai-agent-book. The shop's hours, the question and the tag words are ours. Voice is synthetic. Full lesson on YouTube: AIMadeOfClay #ai #aiagents #llm #learnontiktok #claymation
```

- Bật phụ đề tự động của TikTok rồi đọc lại một lượt, sửa chỗ nghe nhầm.
- **Nhãn "AI-generated content":** bật, vì giọng tổng hợp nghe như người thật.

## Facebook Reels

```
A shop's AI agent needs to know what time it is. So a developer adds one line with the time, at the very bottom of the stack, the part the AI reads first.

Each time the agent calls its model, the whole stack goes in again. Work already done on it can be reused, but only up to the first thing that changed. The time changed, and it sits at the bottom. So everything above it is done again, and that costs time and money.

Still open at 2:06? Yes. But nothing checks whether an old tag is still right, so it has to go anyway.

The fix: keep the bottom still, and put the clock on top. Each new time is a new card. The old clock card stays where it is, so its tag can be used again. In this stack, the bottom is what the AI reads first. So in a real prompt, the time belongs near the end, not at the start.

A drawing, not a test result: the clay tags stand for long lists of numbers (the KV cache), which are kept only for a while. With some services, developers must turn saving on. The clock example is adapted from the open-source book "AI Agents in Depth" by Bojie Li, https://github.com/bojieli/ai-agent-book (Apache License 2.0). The opening hours, the customer's question and the words on the tags are ours. The voice is synthetic.
```

- **Bình luận đầu tiên:**

```
Full lesson (8 and a half minutes): https://youtu.be/_v6kQM6qq4E
```

- Phụ đề: Facebook nhận file có đuôi mã vùng. Đã có sẵn đủ 9 file `captions/short.*.srt`: en_US, vi_VN, es_LA, pt_BR, de_DE, fr_FR, ja_JP, ko_KR, id_ID.
- Bật nhãn AI.
