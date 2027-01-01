# Tập 003 · đăng lên YouTube

**Đã tải lên, hẹn giờ công khai 20:00 ngày 2/1/2027 (giờ Việt Nam):** https://youtu.be/fOVCMfsuwKc

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 8:56), khớp với video. Chạy lại `nhip.py` thì phải lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 8:56) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và What Is an Agent |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**Same AI Model, Better Score: What Changed?**

Hai tên thay thế:

- Making an AI Agent Better Without Changing the Model
- What Is an AI Agent Harness? Built Out of Clay

## Mô tả

```
A better AI agent doesn't always need a smarter model. In this lesson we keep the model the same and change only the software around it. Two agents write the same sentence, but only one can prove it. A real team raises its score on a hard exam. Then we see five jobs this software should do, and when more of it does not help.

No coding needed. This is lesson 3 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:25 Two agents, one answer
1:23 A hard exam, and a guess
2:14 Fixing the workshop, not the parrot
3:29 What this work is called
3:41 Five jobs for the workshop
5:11 Is bigger always better?
5:36 Start small
6:28 When someone tries to trick the parrot
7:11 How people watch a real agent
7:29 Does the model still matter?
8:11 Building it once more
8:32 One question to take with you

ABOUT THE NUMBERS
52.8 to 66.5 percent: LangChain, February 17, 2026, model GPT-5.2-Codex, the 89 jobs of Terminal Bench 2.0. The company tested its own agent, and improved it on the same jobs it was scored on. It does not say how many times each job was run.

No clear difference: METR, February 13, 2026, model Claude Opus 4.5. METR calls it an unpolished note with less review.

Newer model or different harness, often more than ten points: a June 2026 survey of public ranking scores, not a controlled test.

Watching Claude Code: Anthropic, February 2026, on its own product.

About four months behind: Epoch AI, May 29, 2026. It compares only the best downloadable models. A stricter count gives six months, and Epoch says the true gap may be larger. Two later estimates count in other ways. On cybersecurity tasks the gap was 6 to 7 months (that is skill, not how safe a model is). Models that fit on a laptop took about 11 months on average to catch up.

The refund story follows the book. The amounts and the trick message are ours. Undo in Claude Code covers edits made with its own editing tools, not files changed by a command.

NOT IN THE VIDEO
Start small: to collect memories from a million chat messages, one design uses a whole team of agents. The book suggests one capable agent first, and more parts only when something keeps failing.
Pictures: in Experiment 1-4 (August 21, 2026, UTC), Kimi K3 rewrote requests before an image model drew them. For a poster with a slogan, the rewrite asked for no text in the picture. Two services that got the request directly kept the slogan. An extra step can lose part of what you asked for.
Choosing a model: check the rules of the service you use, since some work may not be allowed. For jobs with many steps, the author starts with a reasoning model. If the job has pictures, sound or video, test on those.
Tools for building agents, as listed in the book: Codex Harness, Claude Agent SDK, LangChain/LangGraph, n8n, Dify, CrewAI, OpenClaw, DeepSeek Harness, Pi. The list changes fast.

SOURCES
Book, chapter 1: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter1.md
Experiment 1-4: https://github.com/bojieli/ai-agent-book/tree/2531d2b/chapter1/image-gen-workflow
LangChain: https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering
METR: https://metr.org/notes/2026-02-13-measuring-time-horizon-using-claude-code-and-codex/
Survey: https://arxiv.org/abs/2606.20683
Anthropic: https://www.anthropic.com/research/measuring-agent-autonomy
Epoch AI: https://epoch.ai/data-insights/open-closed-eci-gap
Cybersecurity: https://epoch.ai/data-insights/open-closed-cyber-eci-gap
Laptops: https://epoch.ai/data-insights/laptop-open-models-eci-gap
Undo: https://code.claude.com/docs/en/checkpointing

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: your agent writes a report, and ends with "I checked everything, it is all correct." What would you add to the workshop, so you don't have to take its word for it?

A check that stands outside the parrot, and runs before the report goes out. For example, software opens each source to see if the quoted line is really there, works out the numbers again, compares the report with what you asked for, and puts the results on the desk. Where a machine can't check, call a person.

Is a reminder card enough? In the chapter "Fixing the workshop, not the parrot", the card was useful because the computer then ran the tests and sent back the results. A report has no tests waiting to be run, so you have to add that step yourself. Without it, "I checked everything" is only a sentence, just like "your refund has been issued."

Out of time, stuck, or "it looks fine": which one did you guess was the most common?
```

## Từ khoá

ai agent, ai agents explained, agent harness, harness engineering, context engineering, prompt engineering, langchain, terminal bench, claude code, workflow vs agent, ai guardrails, llm, ai for beginners, clay animation
