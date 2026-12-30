# Nguồn cho 6 tập nền

Ngày 30/12/2026. Trạng thái: **chờ bạn duyệt danh sách nguồn**. Chưa viết lời tập nào.

Sáu tập này nằm ngoài cuốn sách nên cần nguồn riêng. Với các bài trên arXiv, tôi mới đọc phần tóm tắt. Khi viết tập nào, tôi đọc kỹ bài của tập đó rồi mới dùng số.

**Phần chạy thật:** dùng [Qwen3-0.6B](https://huggingface.co/Qwen/Qwen3-0.6B), một model nhỏ, tải về máy và chạy miễn phí. Đây cũng là model cuốn sách dùng để vẽ attention. Các lượt chạy này chưa làm.

## N1 · What Is a Token?

- **Trả lời:** model không đọc chữ cái hay từ, nó đọc các mẩu chữ có số thứ tự.
- **Nguồn chính:** [Sennrich và cộng sự, 2015](https://arxiv.org/abs/1508.07909), bài đưa cách cắt BPE vào dịch máy. Công cụ thật: [tiktoken của OpenAI](https://github.com/openai/tiktoken).
- **Chuyện đáng kể:** cùng một nội dung, có ngôn ngữ tốn nhiều token hơn hẳn, có khi [gấp 15 lần](https://arxiv.org/abs/2305.15425) (nghiên cứu năm 2023).
- **Chạy thật:** cắt cùng một câu bằng tiếng Anh và tiếng Việt rồi đếm.
- **Mới năm 2026:** đã có model bỏ bước cắt token và đọc thẳng byte, [tới cỡ 70 tỷ tham số](https://arxiv.org/abs/2603.15953). Tôi chưa thấy bằng chứng model hàng đầu nào chuyển hẳn sang cách này.

## N2 · How Does AI Pick the Next Word?

- **Trả lời:** model cho điểm mọi token có thể đứng tiếp theo, rồi một bước riêng bốc ra một token.
- **Nguồn chính:** [Holtzman và cộng sự, 2019](https://arxiv.org/abs/1904.09751): luôn chọn cái có điểm cao nhất thì câu văn nhạt và lặp lại.
- **Chỗ hay bị hiểu sai:** đặt "nhiệt độ" bằng 0 vẫn có thể ra kết quả khác nhau giữa hai lần gọi. Nguồn: [Thinking Machines Lab, 2025](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/).
- **Chạy thật:** in mười token có điểm cao nhất cho một câu dở dang.

## N3 · How Can a Word Be a Place on a Map?

- **Trả lời:** mỗi từ thành một dãy số. Từ hay xuất hiện trong ngữ cảnh giống nhau thì đứng gần nhau.
- **Nguồn chính:** [Mikolov và cộng sự, 2013](https://arxiv.org/abs/1301.3781), bài word2vec.
- **Chỗ hay bị kể quá:** phép tính "king − man + woman = queen". [Nissim và cộng sự, 2019](https://arxiv.org/abs/1905.09866) chỉ ra công cụ thường dùng không cho phép trả về chính các từ đã đưa vào. Tập này phải nói rõ điều đó.
- **Chạy thật:** đặt khoảng 30 từ lên bản đồ hai chiều, và nói rằng bản đồ phẳng làm mất phần lớn thông tin.

## N4 · What Does Attention Do?

- **Trả lời:** khi đọc một từ, model quyết định cần lấy thông tin từ những từ nào phía trước, và lấy bao nhiêu.
- **Nguồn chính:** [Vaswani và cộng sự, 2017](https://arxiv.org/abs/1706.03762), và Thí nghiệm 2-2 của sách.
- **Chỗ còn tranh luận:** nhìn vào attention có biết vì sao model trả lời vậy không? [Một bài nói không](https://arxiv.org/abs/1902.10186), [một bài phản biện](https://arxiv.org/abs/1908.04626). Tập này không được nói attention là lời giải thích.
- **Chạy thật:** sách đã có số. Ở câu ngắn, lớp 27 của Qwen3-0.6B dồn 83,2% trọng số vào token đầu tiên.
- **Mới:** một số model thay phần lớn lớp attention bằng cách tính rẻ hơn, ví dụ [Kimi Linear](https://arxiv.org/abs/2510.26692) (10/2025).

## N5 · How Does a Model Learn From Mistakes?

- **Trả lời:** đoán token tiếp theo, đo sai bao nhiêu, rồi chỉnh mỗi tham số một chút theo hướng bớt sai.
- **Nguồn chính:** [Rumelhart, Hinton và Williams, 1986](https://doi.org/10.1038/323533a0), bài phổ biến lan truyền ngược. Bản code nhỏ để đối chiếu: [micrograd](https://github.com/karpathy/micrograd).
- **Về quy mô:** [bài Chinchilla, 2022](https://arxiv.org/abs/2203.15556): model lớn gấp đôi thì dữ liệu cũng nên gấp đôi, với ngân sách tính toán cho trước.
- **Chạy thật:** huấn luyện một model tí hon ngay trên máy, ghi lại câu nó viết lúc đầu, lúc giữa và lúc cuối.

## N6 · Why Does AI Make Things Up?

- **Trả lời:** model được luyện để viết tiếp cho hợp lý, và nhiều bài chấm điểm thưởng cho việc đoán hơn là nói "tôi không biết".
- **Nguồn chính:** [Kalai và cộng sự, 2025](https://arxiv.org/abs/2509.04664), nhóm tác giả có người của OpenAI. Đây là một lập luận có phân tích, chưa phải kết luận chung của cả ngành.
- **Nhìn vào bên trong:** [Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model): ở model Claude họ xem xét, từ chối là mặc định, và khi model nhầm rằng mình biết một cái tên thì phần từ chối bị tắt. Họ cũng nói cách soi này chỉ thấy được một phần nhỏ.
- **Chạy thật đã có:** hai lượt trong tập 001. Bị cấm ước đoán thì model từ chối, bỏ câu cấm thì nó đưa ra con số.
- **Chưa tìm được:** nghiên cứu năm 2026 kiểm chứng độc lập lập luận của Kalai. Tôi tìm lại khi viết tập này.
