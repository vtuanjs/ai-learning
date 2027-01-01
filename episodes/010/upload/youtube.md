# Tập 010 · đăng lên YouTube

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 7:02), khớp với video. Chạy lại `nhip.py` thì phải lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 7:02) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và Context |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**Why an AI Agent Can Lose Count of Its Own Work**

Hai tên thay thế:

- Why Do AI Agents Lose Count?
- AI Agents Can See Every Record and Still Miscount

## Mô tả

```
An AI agent can have every record of its work right in front of it, and still get the count wrong. In this lesson we watch a small real model do that, give it a little status board kept by ordinary code, and see which of five kinds of notes helped in a test.

No coding needed. This is lesson 10 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:21 Three phone calls
0:54 What is on the desk
1:15 Asking a real model
1:50 Why it can lose count
2:30 A small board, kept by code
3:14 Where the board goes
3:44 Guess: which note helped?
4:17 What the test showed
5:05 The to-do list
5:46 Three warnings
6:23 Setting the desk once more
6:39 One question to take with you

ABOUT THE PHONE TEST
Experiment 2-8 in the book, run by its author with the very small model Qwen3-0.6B, three times without the board and three with it. The calls, searches and board were written in advance. The refund case is made up, and Xfinity had no part in it. The replies are real, but the test stopped each one at about a hundred words. Three of the six were cut off before an answer.

The book says the model refused 2 times out of 3 without the board. We say only one. The test's code counts a refusal when it finds words like "limit" or "maximum". One reply has the word "limit", but it was cut off before it decided anything.

The author also measured where the model was looking in one run with the board. For each small piece of text, the board got 11.4, your question just before it 13.5, and the call records 3.2 (in hundred-thousandths). No run put the board anywhere else, so we can't tell if its place or its content did that.

ABOUT THE FIVE NOTES
Experiment 2-9, with the model Kimi K3. Five small cases for each note, once with it and once without:
Time of each record: 5 of 5 with, 3 of 5 without
Call count: 5 and 5
Facts about the computer: 5 and 5
Fuller error messages: 4 and 5 (the miss had the right answer, but skipped a step the test asked for)
To-do list: 0 and 1
All five together: 5 and 3 (both misses were about the time again)
The to-do score may say more about the wording of the job than about lists. The test wanted only the label in each file, and the model was not told that.

Both tests ran on July 29, 2026 (UTC). The screen says July 30, the date in Beijing.

ABOUT THE STUDIES
GPT-5 scored 86 out of 100 on short text (8K tokens) and 46 on long text (128K). In the 2025 study, scores rose by 1 to 2 points on the exam we show (BrowseComp). The count came with advice on spending, so we can't tell how much the count did alone.

NOT IN THE VIDEO
In the author's own study, keeping such facts ready cut the cost of a thousand questions from about $35.46 to $3.51 with Claude 4 Sonnet. We could not find that paper online, so we left it out.
Swap the board or add a new one? By the book's estimate, adding is cheaper when the board is short and a lot of saved text already sits on top of the old one. If nothing sits on it, swapping is cheaper.
For programmers: in the book's example, the board is a message with the role "user", placed after your question.

SOURCES
Book, chapter 2: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter2.md
Phone test: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/attention_visualization/runs/exp2-7-qwen3-0.6b-20260730-v2/comparison.json
Five notes: https://github.com/bojieli/ai-agent-book/tree/2531d2b/chapter2/system-hint/runs/exp2-8-kimi-k3-20260730-v1
GPT-5 (Oolong): https://arxiv.org/abs/2511.02817
Calls used and left: https://arxiv.org/abs/2511.17006
Models told their budget still often went over it: https://arxiv.org/abs/2602.11541

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: three calls were made, but the counter missed one, so the board says "two of three." What will the agent probably do next? And what could stop it?

It will probably call again, because the board says one call is left. That would be the fourth. The three records on the desk still show the right number, but the model may not count them again.

The surest way to stop it is the software. Before it dials, it counts the call records themselves, and refuses, whatever the board says.

Which of the five notes did you guess would raise the score?
```

## Từ khoá

ai agent, ai agents explained, context engineering, context window, agent status bar, ai counting, long context, tool calling, qwen, kimi k3, llm, language model, ai for beginners, clay animation
