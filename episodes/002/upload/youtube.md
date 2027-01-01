# Tập 002 · đăng lên YouTube

**Đã đăng 1/1/2027:** https://youtu.be/La-w28Z9VPI

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 5:55), khớp với video. Chạy lại `nhip.py` thì phải lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 5:55) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và What Is an Agent |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**Where an AI Agent Ends and the World Begins**

Hai tên thay thế:

- An AI Agent Got Stuck. Where Would You Look First?
- Agent vs. Environment: Where Do You Draw the Line?

## Mô tả

```
When an AI agent gets stuck, it is easy to blame the model. In this lesson we find the line between an agent and the world outside, watch a real agent get stuck, and see why it helps to check first what can come in and what its tools can do.

No coding needed. This is lesson 2 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA

0:00 What this lesson covers
0:25 Building the door
0:57 Watching a real run
1:38 Guess: where is the problem?
1:48 What went wrong, and what the report left out
2:28 What can come in, what the tools can do
3:20 Who should check what goes out
4:08 Three places to keep a lesson
4:38 Can the parrot become the whole agent?
4:59 What this run can't tell you
5:14 Drawing it once more
5:32 One question to take with you

ABOUT THE RUN
The run is the Bitcoin task in Experiment 1-3 of the book, made by its author on July 31, 2026 (UTC) with the model Qwen3.7-Plus. It is one run with one model, so it shows what can happen, not how often. The request and the report were in Chinese. What you see on screen is translated, and some of it is shortened.

"About half of the prices were guesses" is this channel's own count, not the book's. We read the model's notes in the result file. They name a source for 15 of the 31 days, and the model filled in the other 16 itself. The book only says that where the price list came from "remains unclear".

Even those 15 are a mix. One is a futures price (July 10), three are for a token that follows Bitcoin (July 13 to 15), and none is noted as coming from CoinGecko, the site the user asked for. The 20-day average in the report covers July 13 to August 1. Seven of those 20 prices were filled in by the model.

The trading advice is part of the run. It is not financial advice.

The tool that brings in prices is our own idea. We have not tested it. The author of the book worked on Pine AI, one of the two example agents.

NOT IN THE VIDEO
Should an agent have its own identity, so that others can tell it apart from a person? NIST, the US standards agency, asked for comments in February 2026. By its summary, almost everyone said yes, but there was no agreement on exactly how. In October 2026 it published ten proposed principles. We plan to come back to this in a later lesson.
The paper: https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd
The comments: https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html
The principles: https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems

The same chapter of the book also covers Deep Research, Manus, OpenClaw, Browser Use and Doubao. For programmers, it has Experiment 1-2, where Kimi K3 decides what to search for and a program on the user's side runs the loop.

SOURCES
Book: https://github.com/bojieli/ai-agent-book
Chapter 1, the version we used: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter1.md
Result file of the run: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter1/search-codegen/validation/runs/real_20260731T170529Z/evidence.json
The author's experiment log, which says the box had no way out to the internet: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter1/EXPERIMENT_LEDGER.md

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: an agent calls your phone company, and the person there says "done, your bill will be lower." What still has to come in through the door before the agent can know it really happened?

The next bill. The call only brought back a promise. The agent can pass that promise on to you, but to know that the price really went down, it has to see the new bill.

When the box gave no reply three times, what did you guess: the parrot, the code, or the box?
```

## Từ khoá

ai agent, ai agents explained, how ai agents work, agent environment, agent harness, llm, language model, tool calling, code sandbox, qwen, ai for beginners, clay animation
