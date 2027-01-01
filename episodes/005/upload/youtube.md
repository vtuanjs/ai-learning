# Tập 005 · đăng lên YouTube

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 6:59), khớp với video. Nhịp có đổi thì chạy lệnh ở cuối file để lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 6:59) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và Context |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**Why Smart AI Models Can Fail at Real Work**

Hai tên thay thế:

- Same AI Model, Three Desks, Very Different Results
- What Is Context Engineering? A Clay Workshop Explains

## Mô tả

```
A smart model fixes a price in an online shop. The next morning, the wrong price is back. In this lesson we find out what was missing from its desk, sort the missing pages into three kinds, and look at a real test where only the desk changed.

No coding needed. This is lesson 5 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:19 First day, empty desk
0:52 A good repair
1:35 Guess: what happened overnight?
2:11 Three kinds of pages
3:07 A real test: three desks
3:57 Searching for the pages on its own
4:19 Pages that nobody wrote
5:07 The desk during the work
5:36 Two warnings
6:14 Back to the first desk
6:38 One question to take with you

ABOUT THE TEST
The test is called τ-Knowledge. Researchers at Sierra and Princeton published it on March 4, 2026, as a preprint (not yet reviewed by other scientists). We did not run it. The bank is made up: 97 tasks and 698 documents. The customer is played by an AI too: a second GPT-5.2, set to "low" reasoning.

GPT-5.2, set to "high" reasoning, tried each task four times. This is how often it finished a task:
No documents: 1.0%
All 698 documents: 11.9%
Only the right pages, about 19 documents per task: 32.7%
Searching on its own: 25.5% (the best of four ways to search)

These scores use the grading of March 2026. In July 2026 the researchers fixed mistakes in the grading, so scores from before and after can't be compared. Old runs that were graded again went up, by as much as about 9 points. We found no new scores for these three desks. With a change of that size the order would stay the same, but that is our own reasoning.

The two oldest of the seven models, GPT-4.1 and GPT-4o, finished 20.6% and 15.7% with the right pages. That is less than GPT-5.2 searching on its own. So the right pages can't make up for every gap between models.

THE NEWER MODELS
The second table comes from Sierra's public leaderboard: entries of August 4, 2026, read on December 31, 2026. It uses the newer grading, and every model had to search. Points above GPT-5.2, and how hard each model was set to think:
GPT-5.2: high
GPT-5.6 Sol: +14.7, extra high
Grok 4.5: +15.7, high
Claude Opus 5: +16.5, max
Qwen 3.8 Max: +22.9, extra high
Part of the gap may come from those settings. These are the four best of the newer models on that date. Not every newer model beat GPT-5.2.

THE STORY
The shop, the prices and the times are ours. The book only gives the idea: a settings file made by a program, so a repair in the copy is lost the next time the program runs.
"A person can go back to a colleague and ask" follows a point by Jiayi Weng (WhynotTV Podcast #4), as summed up in the book.

FOR THE CURIOUS
The row of cards has a formula, from the ReAct paper: c_t = (o_1, a_1, ..., o_t-1, a_t-1, o_t). The o's are what came in, the a's are what the model did, in order.

SOURCES
Book: https://github.com/bojieli/ai-agent-book
Chapter 2, the version we used: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter2.md
The test: https://arxiv.org/abs/2603.04370
Sierra's article about it: https://sierra.ai/blog/tau-knowledge
The grading change (version 1.0.1): https://github.com/sierra-research/tau2-bench/blob/main/CHANGELOG.md
Leaderboard files: https://github.com/sierra-research/tau2-bench/tree/main/web/leaderboard/public/submissions
Linux, how changes are discussed: https://docs.kernel.org/process/2.Process.html
ReAct: https://arxiv.org/abs/2210.03629

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: your assistant writes a polite email, and offers a discount your company ended last month. Is the problem the model, or the desk? How would you find out?

Change the desk first, because that is the cheapest test. Give it a page that says "this discount ended last month", and ask for the same email again, a few times.

If it now gets it right, the problem was the desk. Write that rule down in a place your assistant always reads.
If the page is right in front of it and it still offers the discount, then look at the model, or at how you asked.

What is one thing everybody at your work knows, but nobody has written down?
```

## Từ khoá

ai agent, ai agents explained, context engineering, context window, llm, language model, ai at work, why ai fails, coding agent, tau-bench, gpt-5.2, ai for beginners, clay animation

---

## Ghi chú, không dán lên YouTube

- Còn phải điền: link các tập khác khi đã đăng. Giờ mới dẫn tập 001 và danh sách phát.
- Đã mở lại nguồn ngày 1/1/2027. Số của ba mặt bàn và bảy model khớp với bài báo. Bốn mức chênh và mức suy luận khớp với các file `submission.json`.
- Từ sau tháng 8/2026, bảng xếp hạng có thêm lượt mới, cao nhất là Cortex 0.1 (73,2, nộp 20/10/2026, là cả một hệ thống chứ không phải một model). Lời nói "By August" nên vẫn đúng.

### Lấy lại mốc mục lục

| Mục | Mấy chữ đầu của phần đó |
|---|---|
| What this lesson covers | `In this lesson, we find` |
| First day, empty desk | `Imagine a very good engineer` |
| A good repair | `Here is an invented story` |
| Guess: what happened overnight? | `So what happened` |
| Three kinds of pages | `A model with a desk` |
| A real test: three desks | `How much does the desk matter` |
| Searching for the pages on its own | `There was a fourth test` |
| Pages that nobody wrote | `But where do the right pages` |
| The desk during the work | `The desk also fills up` |
| Two warnings | `Two warnings` |
| Back to the first desk | `Back to the first desk` |
| One question to take with you | `One question to take with you` |

Mốc ở phần Mô tả tính từ `voice/nhip.json` lúc 3 giờ 35 sáng 1/1/2027. Nhịp đổi thì chạy lệnh dưới đây ở thư mục gốc của repo. Lệnh tìm mấy chữ đầu của từng phần trong `voice/nhip.json` rồi in ra mục lục mới và độ dài, không ghi vào file nào. Chép mục lục đó đè lên mục lục trong Mô tả, và sửa độ dài ở đầu file. Mục nào ngắn hơn 10 giây thì lệnh báo.

```bash
python3 - 005 <<'E'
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
