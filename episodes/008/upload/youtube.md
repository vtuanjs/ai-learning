# Tập 008 · đăng lên YouTube

Cập nhật ngày 1/1/2027, đã có `video.mp4` và hai ảnh bìa. Mốc mục lục lấy từ `voice/nhip.json` (dài 8:22), khớp với video. Nhịp có đổi thì chạy lệnh ở cuối file để lấy lại mốc.

## File

| Ô trên YouTube Studio | File |
|---|---|
| Video | `video.mp4` (1080p, 8:22) |
| Ảnh bìa | `thumbnail.jpg`. Nếu có ảnh thứ hai `thumbnail-2.jpg` thì chạy "Thử nghiệm và so sánh" khi kênh đã có tính năng này |
| Phụ đề | `captions/`: en, vi, es, pt, de, fr, ja, ko, id. Chọn "Có thời gian" khi tải lên. Tiếng Anh là ngôn ngữ của video |
| Danh sách phát | AI Agents: The Full Course, và Context |
| Dành cho trẻ em | Không |
| Nội dung bị chỉnh sửa / dùng AI | Chọn **Có**. Hình hoạt hình không cần khai, nhưng ô này trong Studio ghi là tính cả âm thanh chân thực tạo bằng AI, và giọng tổng hợp ở đây nghe như người thật. YouTube nói việc khai không làm giảm lượt hiển thị hay khả năng kiếm tiền |

Tải lên ở chế độ **riêng tư** và xem lại một lượt. Video riêng tư không cho bình luận, nên đổi sang **không công khai** (unlisted), viết và ghim bình luận, rồi mới công khai. Câu đố cuối video ghi "Answer in the pinned comment", nên bình luận phải có ngay khi công khai.

## Tên

**How Do You Write Rules an AI Can Follow?**

Hai tên thay thế:

- Six Versions of One AI's Rules. Which Did Worse?
- Writing Rules for an AI, and When You Need a Lock

## Mô tả

```
How do you write rules that an AI can follow? In this lesson we watch a real test with six versions of the same rules, turn vague rules into clear ones, and see why serious actions need a lock outside the model.

No coding needed. This is lesson 8 of a full course on AI agents. Lesson 1 builds the workshop: https://youtu.be/OOOfAyFdwXA
The lessons are in the playlist "AI Agents: The Full Course".

0:00 What this lesson covers
0:19 Mia wants a cheap seat
0:59 Six versions of the rules, and a guess
1:51 The scores
2:04 What happened to Mia's ticket
2:40 First lesson: test more than once
3:08 Write for a new colleague
3:33 Rules you can check
3:49 Each rule at its step
4:16 Decide the unclear cases
5:01 Show a few examples
5:28 Notes for the tools
5:49 A web page gives orders
6:20 What helps, and how much
6:54 A lock outside the model
7:39 The card once more
7:58 One question to take with you

THE TEST WITH SIX VERSIONS
Experiment 2-4 in the book, run by its author on July 30, 2026 (China time) with the model Kimi K3, which also played the customers. Ten jobs, one try each. Jobs done right: original 7, boasting 6 (the book calls it "Trump style"), slang and emojis 9, mixed-up rules 8, blank tool notes 9, and slang, mixed-up rules and blank notes together 8. Gaps this small can be luck, so this is not a ranking.

The airline, flights and prices are made up. They come from τ-bench, a public set of test jobs. Its makers now say this version is outdated. One job failed in all six versions. Its answer key has a known mistake: it names two passengers who are not on the ticket.

Mia's ticket is our own reading of the six chats. The book gives only the scores. In version 1 the parrot first said $297, and the booking tool corrected it to $287.

OUR ADVICE, NOT THE BOOK'S
"Check every airport in the city" is our line, and we have not tested it. "Cut the rules you don't need" is also ours. We take it from the essay study below, which does not say it itself.

THE TEST WITH THREE TRICKS
Experiment 2-5, same date and model, in Chinese, with made-up office data: 3 tricks, 4 levels of protection, 5 tries each. None of the 60 tries worked, even with only the basic safety rules. So it can't show which protection helps, and it doesn't prove the model is safe. In all 20 tries with a web page, the model also warned the user about the hidden order (our own reading).

THE STUDIES (both preprints)
July 2026: five models wrote short essays. An essay counted only if it followed every rule. With 10 rules, 59 to 94% did. With 80 rules, 0 to 2% did.
October 2025: researchers got past 12 defenses. Some of these were built against other attacks, not prompt injection.

NOT IN THE VIDEO
The book has a third way to charge: payment up front for difficult tasks.
It also suggests headings (Markdown) and labelled tags (XML) to organize long rules. In the essay study, no layout was a clear winner.
One tool in the airline test had a wrong note: it finds flights with one stop, but its note says direct flights. We don't know if that mattered.

SOURCES
Book: https://github.com/bojieli/ai-agent-book
Chapter 2, the version we used: https://github.com/bojieli/ai-agent-book/blob/2531d2b/book-en/chapter2.md
Six versions, results: https://github.com/bojieli/ai-agent-book/tree/2531d2b/chapter2/prompt-engineering/runs/exp2-4-kimi-k3-20260730-v7
Three tricks, results: https://github.com/bojieli/ai-agent-book/tree/2531d2b/chapter2/prompt-injection/validation/runs/exp2-5-kimi-k3-20260730-v1
The author's log, which removes the old numbers: https://github.com/bojieli/ai-agent-book/blob/2531d2b/chapter2/EXPERIMENT_LEDGER.md
Known mistakes in the test jobs: https://github.com/sierra-research/tau-bench/issues/65 and https://github.com/sierra-research/tau-bench/issues/39
Essays with many rules: https://arxiv.org/abs/2607.19257
Twelve defenses: https://arxiv.org/abs/2510.09023
Deciding the steps first: https://arxiv.org/abs/2506.08837

Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0. Script, pictures and animation are new. Not affiliated with the author or the companies whose models appear here.
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Bình luận ghim

```
The question at the end: a shop gives its AI this rule: "Give good customers a nice discount." What would a new colleague have to ask you, before they could follow it?

At least four things:
Who is a good customer? How much did they buy, and since when?
How much is nice? What percent, and what is the most money you can take off?
When is there no discount? For example, when the item is already on sale.
Who do I ask when I'm not sure?

Each answer is a line for the rules. For the biggest discount allowed, also put a lock in the shop's software, not only a line on the card.

How many of the five changed versions did you guess would do worse than the original?
```

## Từ khoá

ai agent, ai agents explained, system prompt, prompt engineering, how to write a system prompt, few-shot examples, prompt injection, ai safety, llm, language model, kimi k3, tau-bench, ai for beginners, clay animation

---

## Ghi chú, không dán lên YouTube

- Còn phải điền: link các tập khác khi đã đăng. Giờ mới dẫn tập 001 và danh sách phát.
- Đã mở lại nguồn ngày 1/1/2027: điểm sáu bản, sáu cuộc trò chuyện với Mia, 60 lượt lừa và câu trả lời cuối của 20 lượt trang web đều khớp với lời.
- Lời nói Mia lấy ghế rẻ nhất "it showed her, for $287". Trong lượt chạy, con vẹt cho xem $297, tới lúc đặt thì công cụ tính lại thành $287. Mô tả đã nói rõ.
- "July 30" là giờ Trung Quốc. Theo giờ UTC, thí nghiệm 2-5 xong lúc 22:47 ngày 29/7/2026.

### Lấy lại mốc mục lục

| Mục | Mấy chữ đầu của phần đó |
|---|---|
| What this lesson covers | `In this lesson, we learn` |
| Mia wants a cheap seat | `Meet Mia` |
| Six versions of the rules, and a guess | `This test comes from` |
| The scores | `Just one` |
| What happened to Mia's ticket | `The direct flights all left` |
| First lesson: test more than once | `Run the test again` |
| Write for a new colleague | `So how do you write` |
| Rules you can check | `Next, write things` |
| Each rule at its step | `If the job has clear steps` |
| Decide the unclear cases | `One trap is a rule` |
| Show a few examples | `Some things are hard` |
| Notes for the tools | `Tools need clear notes` |
| A web page gives orders | `Now your card is clear` |
| What helps, and how much | `What helps` |
| A lock outside the model | `Real attackers can change` |
| The card once more | `Let's write the card` |
| One question to take with you | `One question to take with you` |

Mốc ở phần Mô tả tính từ `voice/nhip.json` lúc 3 giờ 35 sáng 1/1/2027. Nhịp đổi thì chạy lệnh dưới đây ở thư mục gốc của repo. Lệnh tìm mấy chữ đầu của từng phần trong `voice/nhip.json` rồi in ra mục lục mới và độ dài, không ghi vào file nào. Chép mục lục đó đè lên mục lục trong Mô tả, và sửa độ dài ở đầu file. Mục nào ngắn hơn 10 giây thì lệnh báo.

```bash
python3 - 008 <<'E'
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
