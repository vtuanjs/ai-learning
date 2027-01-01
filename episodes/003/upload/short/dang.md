# Bản ngắn của tập 003 · đăng TikTok, Facebook, YouTube Shorts

**Trạng thái 1/1/2027:** người soát cho ĐẠT, đã sửa cả tám chỗ nên sửa và dựng bản 1080p. Chưa đăng nơi nào. Chưa được phép đăng: hỏi người dùng riêng.

**KHÔNG đăng trước 20:00 ngày 2/1/2027 (giờ Việt Nam).** Tập đầy đủ hẹn công khai lúc đó; đăng sớm hơn thì link dẫn tới video chưa xem được. Trước khi đăng, mở link xem đã công khai chưa.

| Đăng ở đâu | File |
|---|---|
| TikTok, Facebook Reels | `short.mp4` (cuối bài ghi "Full lesson on YouTube") |
| YouTube Shorts | `short-youtube.mp4` (cuối bài ghi "Full lesson on my channel", dựng bằng `ngan.html?kenh=yt`) |
| Ảnh bìa | `bia-short.jpg`. Nơi nào không cho tải ảnh lên thì chọn khung hình ở giây 2 (hai cột 52.8% và 66.5%, chữ "A higher exam score, without changing the AI model") |

Cả hai dài 53 giây, 1080x1920.

Tập đầy đủ: https://youtu.be/fOVCMfsuwKc (công khai lúc 20:00 ngày 2/1/2027)

Phụ đề không in vào hình. Chữ lớn trên hình đã đủ cho người tắt tiếng theo dõi. File phụ đề 9 thứ tiếng ở `captions/`, mỗi file 14 câu. Chạy lại `phu-de.mjs 003 ghep` thì mất câu 1 và câu 6, vì giọng cắt giữa câu (bỏ chữ "Then" và "And"): phải thêm lại bằng tay, đổi dấu hai chấm ở câu 2 thành dấu chấm, rồi chép lại các file `short.*.srt`.

**Không viết** "chỉ nhờ nhắc chạy thử mà điểm tăng": đó là một trong nhiều chỗ sửa, LangChain không công bố riêng chỗ này thêm được bao nhiêu điểm.

## YouTube Shorts

- **Tên:** A Higher Exam Score, Without Changing the AI Model
- **Mô tả:**

```
A team kept the same AI model and changed only the software around it. Its exam score went from 52.8 to 66.5 percent. One of the fixes: when the model says it is done, the software stops it and reminds it to run tests.

Real result published by LangChain on February 17, 2026: model GPT-5.2-Codex, the 89 jobs of Terminal Bench 2.0. The company tested its own agent, and improved it on the same jobs it was scored on. There were several fixes, not only this one. They also set how hard the model thinks: hardest for planning and for checking. The company does not say how many times each job was run. The cards and the computer screen are our own drawing of what happened.

LangChain: https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering
Adapted from the open-source book "AI Agents in Depth" by Bojie Li (Apache License 2.0).
Book: https://github.com/bojieli/ai-agent-book
License: https://www.apache.org/licenses/LICENSE-2.0
Not affiliated with the author, LangChain or OpenAI.

The voice is synthetic. #AI #AIagents
```

- Đăng xong, vào Studio, mục **Video liên quan**, chọn tập đầy đủ. Đây là đường link duy nhất bấm được từ Shorts.
- Phụ đề: tải `captions/en.srt` và các ngôn ngữ khác, chọn "Có thông tin thời gian".
- **Sử dụng AI:** chọn Có, vì giọng tổng hợp nghe như người thật.

## TikTok

```
Same AI model, higher exam score: 52.8 to 66.5 percent. They changed only the software around it. One of several fixes: when the model says "done", the software stops it and reminds it to run tests. Published by LangChain, Feb 17, 2026: its own agent (GPT-5.2-Codex), improved and scored on the same 89 jobs of one public exam. LangChain does not say how many times each job was run. Adapted from AI Agents in Depth by Bojie Li (Apache License 2.0), github.com/bojieli/ai-agent-book. Voice is synthetic. Full lesson on YouTube: AIMadeOfClay #ai #aiagents #llm #learnontiktok #claymation
```

- Bật phụ đề tự động của TikTok rồi đọc lại một lượt, sửa chỗ nghe nhầm.
- **Nhãn "AI-generated content":** bật, vì giọng tổng hợp nghe như người thật.

## Facebook Reels

```
A team wanted its AI agent to score higher on a hard exam. They did not change the AI model.

They looked at how it failed. The most common way: it reread its own work, decided it looked fine, and stopped.

So they changed the software around it. Now, when the model says it is done, the software stops it and reminds it to run tests. That was one of several fixes. After several rounds of fixes, the score went from 52.8 to 66.5 percent.

Reading your own work is not testing it.

Published by LangChain on February 17, 2026: its own agent with the model GPT-5.2-Codex, improved and scored on the same 89 jobs of Terminal Bench 2.0. LangChain does not say how many times each job was run. The cards and the computer screen are our own drawing of what happened. Adapted from the open-source book "AI Agents in Depth" by Bojie Li (Apache License 2.0), https://github.com/bojieli/ai-agent-book. The voice is synthetic.
```

- **Bình luận đầu tiên:**

```
Full lesson (9 minutes): https://youtu.be/fOVCMfsuwKc
```

- Phụ đề: Facebook nhận file có đuôi mã vùng, như `captions/short.en_US.srt`. Các tiếng khác đổi tên theo cùng kiểu: vi_VN, es_LA, pt_BR, de_DE, fr_FR, ja_JP, ko_KR, id_ID.
- Bật nhãn AI.
