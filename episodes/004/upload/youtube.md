# Tập 004 · đăng lên YouTube

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 6:42), khớp với video. Chạy lại `nhip.py` thì phải lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 6:42) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và What Is an Agent |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**Fixing One Bad Line in an AI Assistant's Instructions**

Hai tên thay thế:

- How Do You Know a Fix to an AI Really Worked?
- Five Ideas for Checking What an AI Changed

## Mô tả

```
A made-up airline has an AI assistant. It sends difficult passengers to a human, because of one kind-sounding line in its instructions. In this lesson we fix that line, pick up five ideas on the way, and check how much the fix really helped. Some of the ideas can also help you check what an AI changes for you.

No coding needed. This is lesson 4 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:16 One line that sounds kind
1:20 An empty shelf, and idea 1: contents first
1:50 Idea 2: a small cut
2:24 Idea 3: add, don't erase
2:50 Idea 4: a second desk
3:13 Guess: who does the locked door hurt?
3:43 Idea 5: two boxes
4:16 Did the fix work?
5:14 What this run can't tell you
5:41 Filling the shelf once more
6:12 One question to take with you

ABOUT THE RUN
The run is Experiment 9-3 in the book, made by its author on July 29, 2026 (UTC) with the model Doubao Seed 1.6 Flash. The airline and the ten passenger messages are made up. The model's answers are real. Each version of the instructions was tried once on each message, so it shows what can happen, not how often. Everything was in Chinese. What you see on screen is translated, and some of it is shortened.

The assistant, the writer of the fix and the reviewer were all the same model. The author told the writer almost exactly what the new lines should say. The reviewer checked the replies to passengers. Nobody at a second desk checked the fix itself.

The fix was made from the same five difficult passengers it was tested on. So "2 out of 5" tells us how many known failures were repaired, not how it would do with new passengers. "Allowed: a small trial" is what the author's program decided. No trial was recorded.

The reviewer's marks are open to question, and the book says so about one of them. Our own reading of the result file: on the change fee, the small cut and the version tuned by a person gave nearly the same reply (no refund on this ticket, but you can get some taxes back). The first even said a word about the fee. The reviewer turned it down, and marked the second as good. So part of the gap between 2 and 4 may come from the reviewer.

The locked door is an imagined fix. Nobody ran it. Linking the tool list, the saved records and the reviewer to ideas 1, 3 and 4 is our choice. The experiment does not name those three.

THE FIVE IDEAS, WITH THE BOOK'S NAMES
1. Contents first, details when needed: Progressive Disclosure
2. Small changes, easy to trace, easy to undo: Minimal Diff, Reversible
3. Add, don't erase: Append-only. The book adds: when records must be shortened or updated, you can make a new version, as long as you keep what is needed to trace the past.
4. A separate desk for the reviewer: Proposer-Reviewer
5. Test both boxes: Boundary Set + Retention Set

SOURCES
Book: https://github.com/bojieli/ai-agent-book
The five ideas, chapter 1: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter1.md
Experiment 9-3, chapter 9: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter9.md
Result file of the run: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter9/prompt-auto-optimization/validation/real_20260729T171101Z/evidence.json
Code of the experiment: https://github.com/bojieli/ai-agent-book/tree/2531d2b/chapter9/prompt-auto-optimization
How much a second review helps is still being studied. Two papers (we read only the summaries): https://arxiv.org/abs/2603.12123 and https://arxiv.org/abs/2610.01471

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: you ask an AI to fix one sentence in your CV. It sends back a whole new page, and says "done, much better." Which of the five ideas did it skip?

At least three:
The small cut. You asked for one sentence and the whole page changed, so you can't tell what is different.
The second desk. It praised its own work.
The second box. Nobody checked the things that must stay the same, like dates, job titles and places you worked.

A tip: ask it to show only the old sentence and the new one, and keep your old CV.

Which passengers did you think the locked door would hurt?
```

## Từ khoá

ai agent, ai agents explained, system prompt, prompt engineering, ai instructions, customer service ai, ai testing, regression testing, progressive disclosure, llm, language model, doubao, ai for beginners, clay animation
