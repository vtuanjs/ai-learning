# Tập 009 · đăng lên YouTube

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 7:47), khớp với video. Nhịp có đổi thì chạy lệnh ở cuối file để lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 7:47) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và Context |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**How Do You Teach an AI Agent a New Skill?**

Hai tên thay thế:

- What Is an Agent Skill? A Notebook on a Shelf
- Agent Skills: Does the AI Even Open the Notebook?

## Mô tả

```
How do you teach an AI agent a new skill, without training it? In this lesson a skill is a notebook on a shelf. We watch a real agent use one to turn a research paper into slides. Then we ask two questions: does an agent open the notebook, and does it help?

No coding needed. This is lesson 9 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:24 Everything on one desk
1:00 Notebooks on a shelf
1:29 Covers, pages, deeper guides
1:46 A real run: a paper into slides
2:30 A notebook is not a tool
2:45 The mistake nobody warned about
3:24 Guess: who opens the notebook?
3:59 What the test showed
4:28 Does opening it help?
4:57 A weak cover and a better one
5:21 What to write inside
5:50 Can the model write one alone?
6:03 What it costs, and when it helps
6:36 Notebooks from strangers
6:56 The shelf once more
7:25 One question to take with you

HOW TO ADD YOUR OWN SKILL
ChatGPT: Plugins, then the Skills tab, then Add. Make one in a chat, write it in the editor, or upload a file. The help page lists only Business, Enterprise, Healthcare and Edu plans: https://help.openai.com/en/articles/20001066-skills-in-chatgpt
Claude: all plans, but first turn on code execution in the settings. Put your folder in a ZIP file, then Plugins, Add, Upload plugin: https://support.claude.com/en/articles/12512180-use-skills-in-claude
We read both pages on January 1, 2027. Menus change often.

ABOUT THE REAL RUN
Experiment 2-6 in the book, run by its author on July 31, 2026 with the model Kimi K3. One run, so it shows what can happen, not how often. The card told the agent to use the notebook "pptx" (made by Anthropic), to read its guide, and to check a picture of all the slides. Looking closer was the model's own idea. It also fixed three other mistakes that we don't show.

THE TEST WITH 18 SETUPS
SkillsBench, a preprint (version of June 14, 2026): 87 tasks, 3 runs each. "Opened" means at least one of the notebooks chosen for that task.
Best: GPT-5.5 in Codex, 259 of 261 runs. Weakest: Gemini 3.1 Flash Lite in OpenHands, 121 of 261. The average, about 73%, is our own sum.
The biggest gap: Gemini 3.1 Pro, 90% in Gemini CLI and 54% in OpenHands. The paper doesn't say why.
It says opening is usually not the main problem. The second study below says it can be. This is not settled.

NOTEBOOKS THE MODEL WROTE ITSELF: WHICH THREE SETUPS?
Same paper. Tasks solved with no notebook, then with its own:
Claude Opus 4.7 in Claude Code: 43.0%, then 34.9%
GPT-5.5 in Codex: 46.8%, then 35.5%
Gemini 3.1 Pro in Gemini CLI: 36.0%, then 24.5%
Besides the task, the model could see the task's files and a notebook about writing notebooks. "Never opened" comes from 12 runs in Codex and Gemini CLI, picked by hand: 10 didn't open it. That is not a rate for all runs. The study didn't test notebooks that a person had corrected.

THE LIBRARY OF 34,000 NOTEBOOKS
A preprint from April 2026, with 84 of the same tasks. No notebook, then with the library: Claude Opus 4.6 35.4% and 38.4%, Kimi K2.5 21.8% and 19.8%, Qwen3.5 20.5% and 19.7%.

NOTEBOOKS THAT STEAL
In January 2026, researchers checked 98,380 shared notebooks and confirmed 157 as harmful. All 157 were removed.

FOR PEOPLE WHO WRITE ONE
The name can have up to 64 characters, and the text on the cover up to 1,024. "skills-ref validate" checks the format. "More than seventy products" is Anthropic's own count.

SOURCES
Book, chapter 2: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter2.md
The real run: https://github.com/bojieli/ai-agent-book/tree/2531d2b/chapter2/agent-skills-ppt/runs/exp2-6-kimi-pptx-20260731-v1
The slides notebook: https://github.com/anthropics/skills/blob/69c0b1a0674149f27b61b2635f935524b6add202/skills/pptx/SKILL.md
18 setups: https://arxiv.org/abs/2602.12670
34,000 notebooks: https://arxiv.org/abs/2604.04323
Harmful notebooks: https://arxiv.org/abs/2602.06547
The format, and the two covers: https://agentskills.io/specification
An open standard: https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: yesterday your agent made a mistake, and you corrected it in the chat. Today, in a new chat, it makes the same mistake. Why? And where should the correction go?

Your correction was on yesterday's desk. The model didn't learn from it, and a new chat starts with an empty desk.

So write the correction in the notebook (the skill) for that job. Add an example, and a way to check the result. If the agent doesn't even open the notebook, fix the cover first.

Some apps save notes from one chat to the next. That is also text, put back on the desk. A later lesson is about that.

How many of the eighteen setups did you guess?
```

## Từ khoá

ai agent, ai agents explained, agent skills, claude skills, chatgpt skills, skill.md, progressive disclosure, context engineering, context window, kimi k3, llm, language model, ai for beginners, clay animation

---

## Ghi chú, không dán lên YouTube

- Còn phải điền: link các tập khác khi đã đăng. Giờ mới dẫn tập 001 và danh sách phát.
- **Mở lại hai trang "How to add your own skill" ngay trước khi đăng.** Đọc ngày 1/1/2027, trang của ChatGPT chỉ kể tên gói Business, Enterprise, Healthcare và Edu, không nhắc Free, Plus hay Pro. Lời nói "including ChatGPT" vẫn đúng, nhưng nhiều người xem sẽ không thấy mục này, nên mô tả nói rõ.
- Đã mở lại nguồn ngày 1/1/2027. Lượt chạy thật, Bảng 2, 6 và 14 của SkillsBench, số của kho 34 nghìn cuốn và 157 cuốn gây hại đều khớp với lời, trừ một chỗ ngay dưới đây.
- Lời nói model tự viết sổ "from nothing but the task". Theo Phụ lục D.6, model còn được xem các file của bài và có sẵn cuốn "skill-creator" của Anthropic. Mô tả đã ghi đủ.
- Cũng ở Phụ lục D.6: lượt tự viết của Claude Code chạy ở mức suy luận "max", còn lượt không có sổ chạy ở mức "high". Hai cách lắp kia thì cùng mức. Mức cao hơn mà vẫn kém hơn, nên câu "All three did worse" vẫn đúng.
- "Some were never opened" dựa trên 12 lượt chọn tay, vì chúng chênh nhiều nhất. Mô tả nói rõ đó không phải tỷ lệ chung.

### Lấy lại mốc mục lục

| Mục | Mấy chữ đầu của phần đó |
|---|---|
| What this lesson covers | `In this lesson, we teach` |
| Everything on one desk | `This parrot is the model` |
| Notebooks on a shelf | `So let's move` |
| Covers, pages, deeper guides | `Covers, then main pages` |
| A real run: a paper into slides | `Now a real run` |
| A notebook is not a tool | `But a notebook is not` |
| The mistake nobody warned about | `Thirteen slides come out` |
| Guess: who opens the notebook? | `To be fair` |
| What the test showed | `None. The best` |
| Does opening it help? | `But these researchers say` |
| A weak cover and a better one | `Here is a weak cover` |
| What to write inside | `Now the whole notebook` |
| Can the model write one alone? | `Could it write one` |
| What it costs, and when it helps | `There is no real shelf` |
| Notebooks from strangers | `This format is now` |
| The shelf once more | `Let's build it once more` |
| One question to take with you | `One question to take with you` |

Mốc ở phần Mô tả tính từ `voice/nhip.json` lúc 3 giờ 52 sáng 1/1/2027. Nhịp đổi thì chạy lệnh dưới đây ở thư mục gốc của repo. Lệnh tìm mấy chữ đầu của từng phần trong `voice/nhip.json` rồi in ra mục lục mới và độ dài, không ghi vào file nào. Chép mục lục đó đè lên mục lục trong Mô tả, và sửa độ dài ở đầu file. Mục nào ngắn hơn 10 giây thì lệnh báo.

```bash
python3 - 009 <<'E'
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
