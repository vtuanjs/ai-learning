# Tập 006 · đăng lên YouTube

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 7:22), khớp với video. Nhịp có đổi thì chạy lệnh ở cuối file để lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 7:22) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và Context |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**What Does an AI Model Actually Receive?**

Hai tên thay thế:

- Your Question Is a Tiny Part of What an AI Reads
- An AI Got the Time Wrong. What Was It Sent?

## Mô tả

```
Ask an AI a question, and it receives much more than your question. In this lesson we open up everything a very small model was sent before it got the time in Vancouver wrong by three hours. Then one sentence is added, and the same model tries again.

No coding needed. This is lesson 6 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:21 A wrong answer
0:57 What the model was sent
1:53 The model writes a request
2:41 The second call: everything again
3:23 Guess: where did the mistake begin?
3:38 The answer, and a second chance
4:18 One sentence added
5:03 The loop, and its limit
5:54 Where the picture is too simple
6:28 The stack once more
6:56 One question to take with you

ABOUT THE TWO RUNS
Both runs come from the files of Experiment 2-1 in the book. The author made them on July 29, 2026 (UTC), on a Mac, about a minute and a half apart, with the model Qwen3 0.6B. There is one run of each kind, so this shows what can happen, not how often.

The book reports only the second run. The first is in the author's result files, rejected after a check by hand: "The model passed America/New_York to get_current_time for Vancouver, so the final time was incorrect."

The added sentence, word for word: "When asking for Vancouver time, pass the IANA timezone America/Vancouver; do not substitute another city's timezone." So it tells the model exactly what to fill in, and it only helps with Vancouver. We compared the two files: everything else sent in the first call was the same, and so were the settings.

Why New York? We don't know. It is the first example on the time tool's card, but that is only a possible reason. The model's written thinking does not explain it.

"Less than five percent": the question is 68 of the 1,402 characters in the first call. The weather came from Open-Meteo, a public weather service. Some text on the cards is shortened.

The scene where two tags are swapped is a drawing. It did not happen in these runs. The limit of eight calls is from the book's example code.

THE FIVE CARDS, WITH THE NAMES PROGRAMMERS USE
System prompt: a message with the role "system"
Tool definitions: a list called "tools"
User message: the role "user"
Assistant message: the role "assistant"
Tool result: the role "tool"
Some companies use slightly different names.

SERVICES THAT KEEP THE OLD CONVERSATION
This part is about developers who build on OpenAI's service, not about people who chat in an app. We read the pages on December 31, 2026. The service can keep the old conversation, but the developer still sends the instructions and the tool list with each call. The old part still counts as text you pay for. If the text is long enough and starts the same way as before, that part often costs about a tenth of the normal price, or less. Prices change, so check the pages below.

SOURCES
Book: https://github.com/bojieli/ai-agent-book
Chapter 2, the version we used: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter2.md
Run 1, the wrong time: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/local_llm_serving/runs/exp2-1-qwen3-0.6b-20260730-v1/evidence.json
Why the author rejected run 1: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/local_llm_serving/runs/exp2-1-qwen3-0.6b-20260730-v1/manifest.json
Run 2, the right time: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/local_llm_serving/runs/exp2-1-qwen3-0.6b-20260730-v2/evidence.json
Code of the experiment: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/local_llm_serving/run_experiment.py
OpenAI, keeping a conversation: https://developers.openai.com/api/docs/guides/conversation-state
OpenAI, lower price for repeated text: https://developers.openai.com/api/docs/guides/prompt-caching

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: early in a long chat, you give your assistant a rule. An hour later, it breaks that rule. What would you check first?

Check if the card with your rule was still in the stack. When a chat gets very long, the software around the model may shorten old cards or leave them out. The model does not remember anything from the chat outside that stack.

If your rule was still there, then the model did not read it well. That happened in this lesson too: the result card said New York, and the model still answered "Vancouver".

In a chat app you usually can't see the stack. A simple test: write the rule again, and see if it helps.

Before the answer came, which card did you suspect?
```

## Từ khoá

ai agent, ai agents explained, system prompt, tool calling, function calling, context window, how llms work, llm, language model, qwen, small language model, local llm, ai for beginners, clay animation

---

## Ghi chú, không dán lên YouTube

- Còn phải điền: link các tập khác khi đã đăng. Giờ mới dẫn tập 001 và danh sách phát.
- Đã mở lại hai file `evidence.json` ngày 1/1/2027: câu trích, 1.402 và 2.239 ký tự, giờ của tool và các tuỳ chọn đều khớp với lời.
- Dòng "run 2 is the one reported in the book" người soát muốn bỏ khỏi hình 6e. Ý đó đã có trong mô tả ("The book reports only the second run").
- "In a chat app you usually can't see the stack…" trong bình luận ghim là lời khuyên của kênh, không có trong lời của tập.

### Lấy lại mốc mục lục

| Mục | Mấy chữ đầu của phần đó |
|---|---|
| What this lesson covers | `In this lesson, we look` |
| A wrong answer | `Here is the question` |
| What the model was sent | `This parrot is the model` |
| The model writes a request | `The parrot reads the stack` |
| The second call: everything again | `Now the first call is over` |
| Guess: where did the mistake begin? | `Here are all the cards again` |
| The answer, and a second chance | `It's the card the model wrote` |
| One sentence added | `About a minute and a half later` |
| The loop, and its limit | `So here is the loop` |
| Where the picture is too simple | `Of course, there are no real cards` |
| The stack once more | `Let's lay out the stack once more` |
| One question to take with you | `One question to take with you` |

Mốc ở phần Mô tả tính từ `voice/nhip.json` lúc 3 giờ 35 sáng 1/1/2027. Nhịp đổi thì chạy lệnh dưới đây ở thư mục gốc của repo. Lệnh tìm mấy chữ đầu của từng phần trong `voice/nhip.json` rồi in ra mục lục mới và độ dài, không ghi vào file nào. Chép mục lục đó đè lên mục lục trong Mô tả, và sửa độ dài ở đầu file. Mục nào ngắn hơn 10 giây thì lệnh báo.

```bash
python3 - 006 <<'E'
import json, re, sys
t = sys.argv[1]
gon = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
d = json.load(open(f"episodes/{t}/voice/nhip.json"))
chu = [(gon(c["chu"]), c["tu"]) for c in d["chu"]]
ds = re.findall(r"^\| (.+?) \| `(.+?)` \|$", open(f"episodes/{t}/upload/youtube.md").read(), re.M)
phut = lambda s: f"{int(s + .5) // 60}:{int(s + .5) % 60:02d}"
i, truoc = 0, None
for ten, dau in ds:
    can = [gon(w) for w in dau.split()]
    while i < len(chu) and [c[0] for c in chu[i:i + len(can)]] != can: i += 1
    if i >= len(chu): sys.exit(f"KHÔNG THẤY: {dau}")
    s = chu[i][1] if truoc is not None else 0
    print(phut(s), ten + ("   <- MỤC TRƯỚC NGẮN HƠN 10 GIÂY" if truoc is not None and s - truoc < 10 else ""))
    truoc = s
print("Độ dài:", phut(d["dai"]))
E
```
