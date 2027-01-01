# Tập 007 · đăng lên YouTube

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 8:34), khớp với video. Nhịp có đổi thì chạy lệnh ở cuối file để lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 8:34) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và Context |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**Why Does One Timestamp Cost So Much?**

Hai tên thay thế:

- How One Line of Text Can Make an AI Agent Cost More
- KV Cache and Prompt Caching, Built Out of Clay

## Mô tả

```
One small line of text, the time, can make an AI agent slower and more expensive. In this lesson we see how a model reads, which part of that work can be saved, and why changing one line can mean doing everything after it again.

No coding needed. This is lesson 7 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:24 A shop, and a card with the time
1:04 How the parrot reads
1:51 Saving the tags
2:20 The next call
2:40 The clock changes
3:42 A real test
4:12 Guess: a shuffled toolbox
4:31 The answer
4:46 A number that can't tell us much
5:33 The bill for reading
6:10 Three habits
6:34 Why labels matter
6:58 Many chats, one shared bottom
7:18 What the clay hides
7:46 The stack once more
8:09 One question to take with you

ABOUT THE REAL TEST
Experiment 2-3 in the book, run by its author on July 18, 2026 with the model Kimi K2.6. The author tried six versions, one run each. We show three. Each needed three calls to do the same small job.
Tokens reused, and in how many of the three calls:
Version one, nothing changes: 768 of 7,567, in 2 calls
Version two, tools shuffled: 256 of 7,568, in 1 call
The version with a clock: 768 of 7,639, in 3 calls

So why did the clock version get the same total as version one? It started right after version one ended, so its first call may have used tags that version one left behind. The files give only totals, so we can't be sure. This does not show that a clock is harmless. A clean test would wait until the tray is empty, and run each version many times.

Version two and the clock version also put the job card on top. In version one, it stayed below the results. So version two differs from version one in two ways, not one. But the clock version moved the job card too, and it still reused tags in all 3 calls. So the moved card alone probably didn't cause the drop.
That the tool list sits at the very bottom comes from the format published with the model. We can't check that the service uses exactly the same one.

THE BILL, AND OTHER PRICES
Only for reading, compared with the normal price. We checked these pages on January 1, 2027.
Claude: saving costs 1.25 times the normal price if kept for 5 minutes, 2 times for 1 hour. Reuse costs 0.1 times. On Opus and Sonnet 5.5 and 5.6 it is 0.05, and on Fable and Mythos 5.1 and 5.2 it is 0.025. Developers who call Claude directly must turn saving on.
OpenAI, GPT-5.6 and later: saving costs 1.25 times for 30 minutes, 2.5 times for 12 hours. Reuse costs 0.1 times, or 0.05 on five newer models.
Google, Gemini 4: reuse costs 0.05 times. Saving costs nothing extra until January 12, 2027, then 1.25 times.

Our sum, for the same stack sent ten times, less than five minutes apart:
Bottom never changes: 1.25 + 9 x 0.1 = 2.15 stacks
Clock at the very bottom: 10 x 1.25 = 12.5 stacks
Nothing saved: 10 stacks

THE WORDS PROGRAMMERS USE
The bottom of the stack: the start of the prompt
Tags in the tray: the KV cache
Using them again in the next call: prompt caching
Joining the cards into one strip: the chat template

NOT IN THE VIDEO
Notes tied to the cards below: on Claude Fable 5.2, Mythos 5.1 and 5.2, Opus 5.6 and Sonnet 5.6, a change gives an error. On Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5, it may.
DeepSeek, Kimi and GLM have their own rules for sending the model's notes back. Check their pages.
The book's author also studies how to correct saved tags instead of making them all again. That is still research.
The clock in a support agent's rules is the book's example. The opening hours and the words on the tags are ours.

SOURCES
Book, chapter 2: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter2.md
Version one: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/kv-cache/result_correct_20260718_kimi_k2_6.json
Version two: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/kv-cache/result_shuffled_tools_20260718_kimi_k2_6.json
With a clock: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/kv-cache/result_dynamic_system_20260718_kimi_k2_6.json
Kimi K2.6 format: https://huggingface.co/moonshotai/Kimi-K2.6/blob/main/chat_template.jinja
Claude prices: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
OpenAI prices: https://developers.openai.com/api/docs/guides/prompt-caching
Google prices: https://aistudio.google.com/docs/caching
Notes tied to the cards below: https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks
Finding what changed: https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: the agent also needs the customer's store credit, a number that changes during the chat. Where do you put that card? And when the number changes, what happens to the old one?

Put it on top, as a new card, and write when the number was true. Leave the old card alone. Then every card below keeps its tag, and the newest card tells the model which number to use.

Another good answer: give the agent a tool that looks up the credit, so it can ask when it needs to.

If you change the number on the old card, everything stacked on top of that card has to be read again.

Before the answer came, did you guess a little lower, or a lot lower?
```

## Từ khoá

ai agent, ai agents explained, kv cache, prompt caching, context engineering, attention explained, tokens, llm cost, how llms work, kimi k2.6, llm, language model, ai for beginners, clay animation

---

## Ghi chú, không dán lên YouTube

- Còn phải điền: link các tập khác khi đã đăng. Giờ mới dẫn tập 001 và danh sách phát.
- Mở lại ba trang giá ngay trước khi đăng. Đăng sau ngày 12/1/2027 thì sửa dòng Gemini 4 thành "Saving costs 1.25 times".
- Đã mở lại nguồn ngày 1/1/2027: token vào, token dùng lại và số lần có dùng lại (2, 1, 3) của ba bản, chỗ đặt thẻ việc trong code, và các mức giá đều khớp với lời.
- Lời nói "On many Claude models" dùng lại tốn một phần mười. Opus và Sonnet 5.5, 5.6, Fable và Mythos 5.1, 5.2 còn rẻ hơn; mô tả đã ghi các mức đó.

### Lấy lại mốc mục lục

| Mục | Mấy chữ đầu của phần đó |
|---|---|
| What this lesson covers | `In this lesson, we look` |
| A shop, and a card with the time | `A shop has an` |
| How the parrot reads | `The parrot reads from` |
| Saving the tags | `Making tags takes work` |
| The next call | `The tray can also` |
| The clock changes | `Back to our shop` |
| A real test | `Now a real test` |
| Guess: a shuffled toolbox | `Version two has the` |
| The answer | `Two hundred fifty-six` |
| A number that can't tell us much | `Another version had a` |
| The bill for reading | `Now the bill for` |
| Three habits | `Three habits` |
| Why labels matter | `Labels matter for more` |
| Many chats, one shared bottom | `In a large system` |
| What the clay hides | `Now, what the clay` |
| The stack once more | `Once more, from an` |
| One question to take with you | `One question to take with you` |

Mốc ở phần Mô tả tính từ `voice/nhip.json`. Chạy lại lệnh dưới đây ở thư mục gốc của repo mỗi khi nhịp đổi. Lệnh tìm mấy chữ đầu của từng phần rồi in ra mục lục mới và độ dài, không ghi vào file nào. Mục nào ngắn hơn 10 giây thì lệnh báo.

```bash
python3 - 007 <<'E'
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
