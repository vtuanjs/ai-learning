# Tập 001 · đăng lên YouTube

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 6:10) |
| Ảnh bìa | `thumbnail.jpg`. Ảnh thứ hai `thumbnail-2.jpg` để chạy "Thử nghiệm và so sánh" nếu kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và What Is an Agent |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu cuối video hứa đáp án nằm ở bình luận ghim, nên bình luận phải có ngay khi công khai.

## Tên

**What an AI Agent Really Is, Built Out of Clay**

Hai tên thay thế:

- We Took an AI Agent Apart, One Piece at a Time
- Model vs. Agent: What's the Difference?

## Mô tả

```
An AI agent is more than a model. We build one out of clay, watch a real one solve a problem, then take its parts away one at a time and see what breaks.

No coding needed. This is lesson 1 of a full course on AI agents.

0:00 What this lesson covers
0:18 The problem: one total, four currencies
0:41 The parrot, the desk and the tools
1:22 Watching a real run
2:22 Which part really matters?
2:50 Take away the history
3:15 Take away the results
3:58 Take away the tools
4:38 Take away its old notes
4:59 What these runs can't tell you
5:17 Building it once more
5:50 One question to take with you

ABOUT THE RUNS
The runs come from Experiment 1-1 in the book, made by its author on August 25, 2026 with the model Kimi K3. They use a fixed table of exchange rates, not today's market. The blank-results test was run seven times and the others once each, so they show what can happen, not how often.

Taking away old notes is not always harmless. In another run in the book, on September 1, DeepSeek V4 Flash worked without its earlier reasoning and reached $9,600,000.00 instead of $9,602,895.73. It had asked the converter for 2.1 euros, meaning 2.1 million, and the rounding error grew a million times.

SOURCES
Book: https://github.com/bojieli/ai-agent-book (chapter 1)
Results of the runs: https://github.com/bojieli/ai-agent-book/tree/2531d2b/chapter1/context/validation
ReAct, the paper: https://arxiv.org/abs/2210.03629

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: your assistant says "done, I sent the email." What would you check?

Look at the RESULT card: what the email tool sent back. The REQUEST only shows that the model asked. The ANSWER is only what the model says. If the result is missing, blank or an error, you don't know that the email went out.

Which loss did you guess would change nothing?
```

## Từ khoá

ai agent, what is an ai agent, ai agents explained, llm, language model, context window, tool calling, react agent, kimi k3, ai for beginners, clay animation
