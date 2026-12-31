# Kế hoạch chuỗi video YouTube về AI

Bản 4, sửa ngày 30/12/2026. Tiến độ từng tập ở `PROGRESS.md`.

**Bạn đã chốt:** tên kênh AIMadeOfClay, linh vật là Vẹt, giọng nam ElevenLabs (Voice ID `mnUw1todjSVbYbPUcJkX`), phụ đề chỉ qua CC của YouTube, hình 3D làm bằng skill `explainer-video`, làm thêm 6 tập nền, sửa số cũ trong khoá học.

**Đang chờ bạn:** [lời tập 001](loi/001.md) và [nguồn cho 6 tập nền](nguon-tap-nen.md).

## Tóm tắt

- **Mục đích:** giúp người xem hiểu sâu, và người xem đầu tiên là bạn. Một tập chỉ đạt khi bạn xem xong kể lại được.
- **Phong cách:** một căn xưởng bằng đất sét, chậm và yên. Mỗi đồ vật mang đúng một nghĩa suốt cả chuỗi.
- **Quy mô:** 72 tập, mỗi tập 4–10 phút, tổng khoảng 9 giờ. Mỗi bài của khoá học thành một tập, riêng bài 1-1 dài nên tách đôi.
- **Thêm 6 tập nền** về cách model hoạt động, vì cuốn sách không dạy phần này từ đầu.
- **Lời tiếng Anh, giọng nam.** Phụ đề CC tiếng Anh, tiếng Việt và 7 thứ tiếng khác, không in vào hình.

## Đổi gì so với bản 1

| Bản 1 | Bản 2 | Vì sao |
|---|---|---|
| Cắt hình theo nhịp nhạc, tiếng trống khi có lỗi | Máy quay chậm, mỗi lúc chỉ một thứ thay đổi | Bạn không cần kiểu giật; hình thừa còn làm khó nhớ |
| Lời khoảng 60% thời lượng | Khoảng 75%, phần còn lại là khoảng lặng để nghĩ | Cần đủ lời để giải thích |
| 53 tập, có tập gộp ba bài | 72 tập, mỗi tập một bài | Tập gộp nhồi tới 20 ý. Giờ nhiều nhất 14 ý |
| Mở bằng lỗi gây sốc | Mở bằng lời giới thiệu bài học, rồi một ví dụ thật | Kênh kiến thức |

## Phong cách: căn xưởng đất sét

![Căn xưởng](style/1-xuong.jpg)

Tôi lấy từ kênh dev ba thứ làm nó dễ hiểu: thế giới đất sét, mỗi đồ vật một nghĩa, và bắt người xem đoán trước khi cho kết quả. Bỏ nhịp dồn của video dọc 90 giây.

**Một căn xưởng cho cả chuỗi.** Khái niệm trừu tượng nào cũng có một chỗ trong xưởng, nên xem càng nhiều càng quen:

| Trong xưởng | Nghĩa |
|---|---|
| Con vẹt đất sét vàng | Model |
| Mặt bàn trải tấm xanh, và các thẻ trên đó | Ngữ cảnh. Ngoài những gì đã học, Vẹt chỉ có thứ đang nằm trên bàn. Thẻ đầu xanh dương là thứ được đưa cho Vẹt, thẻ đầu cam là thứ Vẹt viết ra |
| Đồ nghề xanh lá trên tường | Tool |
| Tủ ngăn kéo | Bộ nhớ dài hạn |
| Thư viện cạnh xưởng | Kho tri thức để tra cứu |
| Cả căn xưởng: khoá, chuông, nội quy | Harness, tức mọi thứ bao quanh model |
| Phòng thi | Đánh giá |
| Bàn nặn | Huấn luyện. **Ngữ cảnh đổi mặt bàn, huấn luyện đổi chính cục đất** |
| Con phố nhiều xưởng | Nhiều Agent |

![Huấn luyện](style/3-huan-luyen.jpg)

**3D để hiểu, bảng phẳng để chính xác.** Số liệu, code và bảng so sánh luôn nằm trên bảng phẳng đứng yên. Hình dưới dùng số thật của Thí nghiệm 1-1:

![Bảng phẳng](style/2-bang-phang.jpg)

Vẽ lại ba hình: `node tools/ve.mjs style`. Đồ đạc trong xưởng nằm ở `brand/workshop.js`, dùng chung cho mọi tập.

**Luật hình và tiếng:**

- Không cắt nhanh, không rung, không chớp, không meme. Người xem đang đọc thì hình đứng yên.
- Góc màn hình luôn ghi `REAL RUN`, `BOOK EXAMPLE` hoặc `DRAWING`, để biết cái nào là lượt chạy thật.
- Nhạc nền êm ở đoạn mở, chuyển phần và tóm tắt. **Tắt nhạc khi giải thích chỗ khó.**
- Tiếng động chỉ đến từ việc xảy ra trong xưởng: giấy đặt xuống bàn, ngăn kéo mở, chuông cửa.
- Giọng nam ấm, chậm, có nghỉ sau mỗi câu.

**Phụ đề:** chỉ dùng CC của YouTube, không in vào video. Tôi làm file phụ đề khớp với giọng đọc cho: Anh, Việt, Tây Ban Nha, Bồ Đào Nha, Đức, Pháp, Nhật, Hàn, Indonesia.

## Thú vị mà không cần giật

Sự tò mò giữ người xem, thay cho nhịp cắt. Mỗi tập đi theo bảy bước:

1. **Giới thiệu bài học.** Bài nói về gì, đi qua mấy chặng, xem xong làm được gì, dưới 45 giây. Rồi vào một ví dụ thật và lạ.
2. **Hình dung.** Đặt chuyện đó vào căn xưởng.
3. **Cách nghĩ đầu tiên, và chỗ nó sai.** Người xem được đoán trước khi thấy kết quả.
4. **Cách nó hoạt động thật.** Từng phần một, hết phần nào chốt một câu phần đó.
5. **Xem nó chạy thật,** nếu có dữ liệu.
6. **Giới hạn và cái giá.** Khi nào không nên dùng, năm 2026 có gì đổi.
7. **Vẽ lại từ đầu trong một phút,** rồi một câu hỏi tự kiểm tra lấy từ 100 câu trắc nghiệm của khoá học.

Hài nhẹ một, hai chỗ mỗi tập, và chỉ khi câu đùa giúp hiểu bài.

**Căn cứ:** trong [bảng tổng hợp của Mayer](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf), bỏ chi tiết thừa giúp học tốt hơn ở 18 trên 19 thí nghiệm, làm nổi điểm chính giúp ở 26 trên 28. Một [phân tích gộp 58 nghiên cứu](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning) thấy chi tiết hấp dẫn mà lạc đề làm điểm thấp đi. Phần lớn đo trong lớp học hoặc phòng thí nghiệm, không phải trên YouTube, và tôi không tìm được nghiên cứu nào đo riêng kiểu cắt nhanh.

## Bạn là người xem đầu tiên

Mỗi tập có một lần thử trước khi tốn tiền tạo giọng:

1. Bạn xem bản nháp giọng máy, có phụ đề tiếng Việt.
2. Bạn kể lại ý chính bằng ba câu, tiếng Việt cũng được.
3. Chỗ nào bạn kể vấp hoặc phải xem lại, tôi viết lại chỗ đó. Lỗi là ở video.

## Kiến thức có cũ không?

**Có, một phần.** Cái cũ nhất là file PDF trong repo: tác giả đã dịch lại bản tiếng Anh ngày 29/11/2026 và bỏ hoặc thay một số kết quả vì chạy lại không ra. Khoá học đã được sửa theo bản mới ngày 30/12/2026, danh sách ở cuối `REVIEW-FIXES.md`.

49 bước "Cập nhật 2026" trong khoá học thì còn khá mới. Tôi đối chiếu với web ngày 30/12/2026:

| Chủ đề | Tình trạng | Khoá học | Việc cần làm |
|---|---|---|---|
| Chuẩn MCP | Chưa thấy bản nào mới hơn [28/7/2026](https://modelcontextprotocol.io/specification/2026-07-28/changelog) | Đã có | Giữ |
| Bài thi viết code | OpenAI [bỏ SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) (2/2026), rồi [rút lời khuyên dùng SWE-bench Pro](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) (7/2026) vì ước khoảng 30% câu hỏng | Đã có ở bài 7-9 | Nhắc thêm ở tập 036 |
| Một hay nhiều Agent | Cùng ngân sách token, một Agent ngang hoặc hơn trong bài suy luận nhiều bước | Đã có | Giữ |
| AI dùng máy tính | [OSWorld 2.0](https://arxiv.org/abs/2606.29537) (6/2026): 108 việc dài, hệ thống tốt nhất trong bài báo chỉ làm xong 20,6% | Chưa có con số này | Thêm vào tập 031 |
| Tìm code bằng từ khoá hay embedding | [Nghiên cứu 11/2026](https://arxiv.org/abs/2611.20455): lợi thế của embedding một phần do cách đo, nên kết hợp cả hai | Có tranh luận, thiếu bài này | Thêm vào tập 024 |
| Chống prompt injection | [Nghiên cứu 6/2026](https://arxiv.org/abs/2606.26479): nhiều cách phòng thủ mới chỉ được thử với kiểu tấn công cố định | Có phần lớn, thiếu bài này | Thêm vào tập 024 |
| Nén ngữ cảnh | [Nghiên cứu 11/2026](https://arxiv.org/abs/2611.38421): nén xong, Agent có thể quên mình đang làm dở việc gì | Chưa có | Thêm vào tập 011 |
| Học từ model giỏi hơn | Đang tranh luận, nhiều bài mới. Tôi mới thấy tên bài, chưa đọc | Có phần gốc | Đọc kỹ khi làm tập 056 |

Bốn bài nghiên cứu có link ở trên tôi mới đọc phần tóm tắt. **Chưa kiểm tra trên web:** bộ nhớ, giọng nói, robot, Agent tự tiến hoá và phần lớn chương huấn luyện.

**Cách giữ cho mới:** lời viết theo bản sách mới, cố định ở commit `2531d2b` (10/12/2026). Trước khi viết mỗi tập, tôi tìm lại chủ đề đó trên web. Con số nào dễ cũ thì ghi ngày ngay trên hình. Giữ nguyên chữ rào đón của sách (may, often, usually).

**Bản quyền:** sách và code dùng giấy phép Apache 2.0, cho phép làm nội dung phái sinh và kiếm tiền. Mô tả mỗi tập ghi tác giả Bojie Li, link, giấy phép và "đã chuyển thể". Hình của các bài báo thì vẽ lại.

## Bảo đảm "đầy đủ"

Khoá học có 706 bước kiến thức, gồm 49 bước cập nhật. Mỗi kịch bản ghi rõ nó phủ bước nào, và lệnh `node tools/loi.mjs phu` liệt kê bước còn sót. Mùa nào còn sót thì chưa xong. Bảng dưới đã kiểm: đủ 71 bài, đúng thứ tự khoá học.

## 72 tập

Tên là tên tạm. Số phút ước theo 45 giây mỗi bước kiến thức.

| Tập | Tên tạm | Bài | Hình dung trong xưởng | Phút |
|---|---|---|---|---|
| | **Mùa 1 · Agent là gì · Căn xưởng** | | | |
| 001 | What Is an AI Agent, Really? | 1-1 (nửa đầu) | Lấy đi từng thứ trong xưởng, xem Vẹt hỏng việc thế nào | 8 |
| 002 | Where Does the Agent End? | 1-1 (nửa sau) | Trong cửa là xưởng, ngoài cửa là thế giới | 4 |
| 003 | Same Parrot, Better Workshop | 1-2 | Giữ nguyên con vẹt, chỉ sửa căn xưởng: 52,8% lên 66,5% | 10 |
| 004 | Five Ideas You Will Meet Again | 1-3 | Năm món đồ sẽ gặp lại suốt chuỗi | 5 |
| | **Mùa 2 · Ngữ cảnh · Mặt bàn** | | | |
| 005 | Why Smart Models Fail at Real Work | 2-1 | Người giỏi ngày đầu đi làm, bàn trống trơn | 7 |
| 006 | What Does the Model Actually Receive? | 2-2 | Mỗi lượt, cả chồng thẻ được đặt lại từ đầu | 8 |
| 007 | Why Does One Timestamp Cost So Much? | 2-3 | Đổi thẻ dưới đáy thì phải đọc lại cả chồng | 10 |
| 008 | How Do You Write Rules an AI Can Follow? | 2-4 | Tấm thẻ RULES, xoá từng dòng xem hỏng gì | 9 |
| 009 | How Do You Teach an Agent a Skill? | 2-5 | Kệ sổ tay: đọc bìa trước, cần mới mở | 8 |
| 010 | Why Do Agents Lose Count? | 2-6 | Bảng phấn nhỏ: "đã gọi 3 lần" | 8 |
| 011 | The Desk Is Full. Now What? | 2-7 | Dọn bàn: giữ gì, tóm tắt gì, bỏ gì | 10 |
| | **Mùa 3 · Bộ nhớ và tri thức · Tủ hồ sơ, thư viện** | | | |
| 012 | What Should an AI Remember About You? | 3-1 | Ngăn kéo "about you" | 10 |
| 013 | How Does AI Look Things Up? | 3-2 | Thư viện cạnh xưởng, hai người thủ thư | 10 |
| 014 | When Is Search Not Enough? | 3-3 | Sắp lại kệ sách thành cây và bản đồ | 9 |
| | **Mùa 4 · Tool · Tường treo đồ nghề** | | | |
| 015 | What Can an Agent Do With Tools? | 4-1 | Năm khu trên bức tường | 6 |
| 016 | What Makes a Good Tool? | 4-2 | Tay cầm vừa tay, nhãn nói đúng việc | 10 |
| 017 | What Is MCP? | 4-3 | Một kiểu ổ cắm chung cho mọi đồ nghề | 10 |
| 018 | What If There Are Too Many Tools? | 4-4 | Tường treo kín, đổi thành một quyển mục lục | 8 |
| 019 | How Much Should a Tool Say? | 4-5 | Giấy kết quả tràn khỏi bàn | 8 |
| 020 | What Stops an AI From Deleting Your File? | 4-6 | Công tắc an toàn, hộp kính | 9 |
| 021 | When Should an AI Ask for Help? | 4-7 | Chuông gọi người, giao việc sang xưởng khác | 8 |
| | **Mùa 5 · Agent viết code · Bàn thợ** | | | |
| 022 | Why Is Coding the Core Skill? | 5-1a | Thiếu đồ nghề thì tự làm ra đồ nghề | 9 |
| 023 | The Agent Crashed Halfway. Now What? | 5-1b | Sổ giao ca để người sau làm tiếp | 9 |
| 024 | How Does an Agent Find and Fix Code? | 5-1c | Kính lúp và con dao nhỏ sửa đúng một dòng | 10 |
| 025 | When Should AI Write Code Instead of Thinking? | 5-2a | Tính nhẩm so với bấm máy | 8 |
| 026 | How Can AI Make Slides It Cannot See? | 5-2b | Con vẹt thứ hai đứng nhìn hộ | 8 |
| 027 | Can an Agent Build Its Own Buttons? | 5-2c | Vẹt nặn ra bảng nút cho bạn bấm | 8 |
| | **Mùa 6 · Thế giới không chờ · Cửa sổ, chuông cửa** | | | |
| 028 | What If the World Does Not Wait? | 6-1 | Mở cửa sổ: ngoài kia vẫn đang chạy | 6 |
| 029 | How Do You Interrupt an Agent? | 6-2 | Có người gõ cửa giữa lúc đang làm | 9 |
| 030 | Why Does Talking to AI Feel Slow? | 6-3 | Điện thoại, đồng hồ đếm từng chặng chờ | 10 |
| 031 | How Does AI Use a Computer? | 6-4 | Màn hình và con trỏ chuột | 9 |
| 032 | How Does a Robot Pick Something Up? | 6-5 | Cánh tay máy bên ngoài xưởng | 9 |
| | **Mùa 7 · Đo Agent · Phòng thi** | | | |
| 033 | How Do You Test an Agent? | 7-1 | Một ca thi từ đầu tới cuối | 6 |
| 034 | Can It Do It Once, or Every Time? | 7-2 | 99,0% hay 7,8%, tuỳ câu hỏi | 6 |
| 035 | What Makes a Test Fair? | 7-3 | Phòng thi dọn lại y như cũ sau mỗi lượt | 7 |
| 036 | Can You Trust a Benchmark? | 7-4 | Soi từng tờ đề, có tờ in sai | 8 |
| 037 | Can an AI Grade Another AI? | 7-5 | Giám khảo vẹt và phiếu chấm | 8 |
| 038 | Is the Bigger Model Worth It? | 7-6 | Đồng hồ và hoá đơn đặt cạnh điểm số | 8 |
| 039 | 73% or 70%: Is It Really Better? | 7-7 | Tung đồng xu một trăm lần | 4 |
| 040 | How Do You See What an Agent Did? | 7-8 | Cuộn giấy ghi lại từng bước | 5 |
| 041 | How Did 25% Become 100%? | 7-9 | Vẹt nhìn qua tấm kính mờ, rồi lau kính | 6 |
| 042 | Which Change Actually Helped? | 7-10 | Mỗi lần chỉ đổi một món đồ | 6 |
| 043 | Can You Practice in a Fake World? | 7-11 | Sa bàn thu nhỏ để tập | 6 |
| | **Mùa 8 · Huấn luyện · Bàn nặn** | | | |
| 044 | What Are the Four Ways to Shape a Model? | 8-1 | Bốn bàn nặn nối nhau | 8 |
| 045 | Why Did It Need 10,000 Games? | 8-2 | Mê cung: mò từng ô so với hiểu câu chữ | 7 |
| 046 | Can You Train a Language Model for $34? | 8-3 | Nặn một con vẹt tí hon từ cục đất trơn | 4 |
| 047 | Teaching a Model Something It Never Saw | 8-4 | Thêm đất mới mà đất cũ không rơi | 5 |
| 048 | How Does a Model Learn Good Habits? | 8-5 | Nặn theo mẫu | 6 |
| 049 | Where Do Good Examples Come From? | 8-6 | Xưởng làm khuôn mẫu | 4 |
| 050 | Should You Train It at All? | 8-7 | Thử dọn bàn trước khi nặn lại | 7 |
| 051 | Why Did Memorizing Stop Working? | 8-8 | Đổi luật chơi, con vẹt học thuộc lòng đứng hình | 7 |
| 052 | 16 Tries, One Small Step | 8-9 | Mười sáu con vẹt làm cùng một đề | 7 |
| 053 | Who Plays the World? | 8-10 | Một con vẹt đóng vai thế giới cho con khác tập | 5 |
| 054 | Which Step Earned the Reward? | 8-11 | Ngôi sao thưởng nên dán vào bước nào | 6 |
| 055 | What If AI Only Learns to Please the Grader? | 8-12 | Giám khảo gật đầu, việc chưa xong | 8 |
| 056 | Can a Model Learn From a Better Model? | 8-13 | Trò cầm tay lái, thầy ghi chú bên cạnh | 4 |
| 057 | It Said Done. It Never Ran the Tests | 8-14 | Từ một lỗi thật tới một bài học | 6 |
| 058 | Eleven Mistakes in Training | 8-15 | Kệ những con vẹt nặn hỏng | 4 |
| | **Mùa 9 · Agent tự tiến hoá · Sổ tay của Vẹt** | | | |
| 059 | How Does an Agent Know It Did Well? | 9-1 | Ba lớp kiểm tra cuối ngày | 6 |
| 060 | Where Should a Lesson Be Kept? | 9-2a | Ghi thẻ, ghi sổ, làm đồ nghề hay nặn lại | 8 |
| 061 | The Second Time Needs No AI | 9-2b | Làm lần đầu, đóng thành máy cho lần sau | 10 |
| 062 | What If an Agent Learns the Wrong Lesson? | 9-3 | Trang sổ sai, chép sang trang sau | 10 |
| | **Mùa 10 · Nhiều Agent · Con phố nhiều xưởng** | | | |
| 063 | Should Agents Share One Desk? | 10-1 | Chung một bàn hay mỗi người một bàn | 5 |
| 064 | Are Two AIs Better Than One? | 10-2 | Người thứ hai có mang tin mới không | 7 |
| 065 | Can One Agent Play Many Roles? | 10-3 | Một con vẹt, nhiều chiếc mũ | 5 |
| 066 | How Do Agents Share Their Work? | 10-4a | Tủ chung giữa các xưởng | 9 |
| 067 | Who Decides the Work Is Done? | 10-4b | Người làm và người kiểm là hai người | 8 |
| 068 | How Do Four Agents Translate a Book? | 10-4c | 203.277 so với 1.317.808 token | 8 |
| 069 | Can Agents Work Without a Boss? | 10-4d | Bảng tin giữa phố, ai hợp thì nhận | 8 |
| 070 | Why Do Teams of Agents Fail? | 10-5 | 18 trên 30 con vẹt chọn cùng một tên | 8 |
| 071 | What Happens When 25 AIs Share a Town? | 10-6 | Cả thị trấn đất sét | 8 |
| 072 | What Can Agents Still Not Do? | A | Nhìn lại căn xưởng, hai góc còn tối | 7 |

### Thêm 6 tập nền, xem trước tập 001

Khoảng 8 phút mỗi tập. Khoá học có nhắc các ý này nhưng đi nhanh. Phần này cần nguồn riêng, danh sách ở [nguon-tap-nen.md](nguon-tap-nen.md).

| Tập | Tên tạm | Hình dung |
|---|---|---|
| N1 | What Is a Token? | Câu chữ cắt thành từng mẩu đất |
| N2 | How Does AI Pick the Next Word? | Các ô chữ cao thấp khác nhau, rồi bốc một ô |
| N3 | How Can a Word Be a Place on a Map? | Từ gần nghĩa đứng gần nhau trên bàn |
| N4 | What Does Attention Do? | Sợi chỉ nối các thẻ có liên quan |
| N5 | How Does a Model Learn From Mistakes? | Mỗi lần sai, nặn lại một chút |
| N6 | Why Does AI Make Things Up? | Bàn trống mà vẫn phải trả lời |

Tạo ảnh, tạo video và học máy cổ điển vẫn nằm ngoài chuỗi này.

## Tập thử: 001, "What Is an AI Agent, Really?"

Dữ liệu thật có sẵn, không tốn tiền API. Dài khoảng 7 phút rưỡi. Lời, hình từng cảnh và nguồn từng câu ở [loi/001.md](loi/001.md).

## Các bước

Theo cách bạn đang làm ở kênh dev: chốt lời trước, rồi hình, rồi mới tạo giọng. Từng bước chi tiết nằm trong skill `lam-tap`, cách viết lời nằm trong skill `viet-loi`.

| Bước | Tôi làm | Bạn làm |
|---|---|---|
| **0. Duyệt** (xong) | | Tên, linh vật, giọng, tập nền |
| **1. Kênh** | `brand/`: ảnh đại diện, logo, ảnh bìa, chữ dán vào YouTube | Tạo kênh, xác minh số điện thoại |
| **2. Lời tập 001** | Kịch bản Anh kèm bản Việt, nguồn từng câu | Chốt lời |
| **3. Hình tập 001** | Hình tĩnh từng cảnh | Duyệt hình |
| **4. Bản nháp** | Dựng chuyển động, giọng máy, phụ đề Việt | Xem và kể lại ba câu |
| **5. Bản thật** | Giọng ElevenLabs, nhạc, phụ đề, ảnh bìa, một video dọc | Chọn bản đọc, duyệt |
| **6. Hết Mùa 1** | Ba tập còn lại, sửa quy trình theo góp ý | Duyệt theo lô |
| **7. Đăng và làm tiếp** | Tải lên riêng tư, hẹn giờ, rồi làm từng mùa | Đồng ý cho từng video |

**Nhịp đăng đề xuất:** 2 tập mỗi tuần. 78 tập là 39 tuần. Bắt đầu đăng khi đã có sẵn 4 tập.

Lời, cảnh và phụ đề của một tập mất tôi khoảng 5 phút để viết ra. Dựng hình thì chưa đo: ở kênh dev, video 2 phút mất một, hai phút. Phần lâu nhất sẽ là các lần bạn duyệt.

## Chi phí

- **Giọng đọc:** ước khoảng 330.000 ký tự cho 72 tập, thêm khoảng 30.000 cho 6 tập nền. Theo ba tập của DeleteUntilDead, mỗi ký tự tốn 0,5–0,9 credit, tức khoảng 180.000–325.000 credit nếu mỗi tập chỉ thu một lần. Chia cho 9 tháng là 20.000–36.000 credit mỗi tháng, có tháng vượt gói Starter 30.000. Tôi báo giá từng tập trước khi tiêu.
- **API model:** 0 đồng với các tập có lượt chạy sẵn. Tập nào cần chạy mới, tôi báo giá trước.
- **YouTube API:** miễn phí.

## Rủi ro

| Rủi ro | Cách xử lý |
|---|---|
| Video chậm nên người lạ bỏ đi sớm | Lời giới thiệu ngắn, dưới 45 giây, và ví dụ ngay sau đó phải hay. Đọc biểu đồ giữ chân sau Mùa 1 rồi chỉnh |
| Hình ví von làm hiểu sai | Mỗi tập nói rõ chỗ ví von không còn đúng. Số liệu luôn nằm trên bảng phẳng |
| 72 tập cùng một căn xưởng nên nhàm | Mỗi mùa mở một khu mới, mỗi tập có một món đồ riêng |
| YouTube không cho kiếm tiền với nội dung làm hàng loạt (làm rõ tháng 7/2026) | Dữ liệu thật, hình riêng từng tập, bạn duyệt từng tập |
| Kiến thức cũ đi trong 9 tháng đăng | Tìm lại trên web trước khi viết từng tập, ghi ngày lên hình |

## Cần bạn chốt

1. **Lời tập 001:** `docs/loi/001.md`.
2. **Phong cách:** ba hình mới trong trang này đã đúng ý bạn chưa?
3. **Nguồn 6 tập nền:** `docs/nguon-tap-nen.md`. Không gấp, tập 001 làm trước.
