# CLAUDE.md

Repo này có hai phần dùng chung một nguồn kiến thức:

1. **Khoá học** "AI Agents in Depth", song ngữ Việt và Anh, một file `index.html` build từ `src/`.
2. **Kênh YouTube AIMadeOfClay** (`@AIMadeOfClay`): dạy lại toàn bộ khoá học bằng hoạt hình đất sét 3D, lời tiếng Anh.

Nguồn gốc là sách của Bojie Li, repo `bojieli/ai-agent-book`, giấy phép Apache 2.0, cố định ở commit `2531d2b` (10/12/2026).

## Làm việc với người dùng

- Trả lời bằng tiếng Việt, gọi là "bạn". Lời video, chữ trên hình và chữ trên kênh bằng tiếng Anh.
- Chỉ commit hoặc push khi được yêu cầu.
- **Người dùng là người xem đầu tiên,** vì muốn hiểu AI sâu hơn. Một tập đạt khi họ kể lại được ý chính, không phải khi hình đẹp.
- Thứ tự một tập: **lời → bạn chốt → hình tĩnh → bạn duyệt → giọng → bạn chọn → chuyển động → render.** Chưa duyệt bước trước thì chưa làm bước sau. "Duyệt" là câu người dùng nói trong chat.
- Hỏi trước, mỗi lần một lần: tiêu credit ElevenLabs, tải lên, hẹn giờ, trả lời bình luận.
- `/Volumes/Data/self/dev` và `/Volumes/Data/self/delete-until-dead` là hai kênh khác của người dùng: chỉ đọc để tham khảo.

## Đã chốt về kênh

| Việc | Quyết định |
|---|---|
| Kiểu kênh | Kiến thức, chậm và yên, dễ hiểu mà vẫn thú vị. Không cắt giật như DeleteUntilDead |
| Mở đầu | Giới thiệu nội dung bài học trước, dưới 45 giây, rồi mới vào ví dụ. Không mở bằng câu hỏi |
| Linh vật | Con vẹt đất sét. Vẹt luôn là model, không mang nghĩa khác |
| Giọng | Nam, ElevenLabs, Voice ID `mnUw1todjSVbYbPUcJkX` |
| Phụ đề | Chỉ qua CC của YouTube, không bao giờ in vào hình |
| Hình | 3D bằng bộ dựng của skill `explainer-video`, vẽ bằng code |
| Quy mô | 72 tập theo khoá học và 6 tập nền N1–N6 |

## Lệnh

```bash
node tools/check.js                 # soát cấu trúc khoá học, số liệu và nhãn hai bản Anh, Việt
node tools/build.js                 # src/ -> index.html
node tools/loi.mjs 001              # soát lời một tập: độ dài, câu dài, nguồn
node tools/loi.mjs phu [mùa]        # bước nào của khoá học chưa có tập nào nói tới
node tools/ve.mjs 001 [tên hình…]   # vẽ hình tĩnh của một tập; `style` thay số tập để vẽ ba hình phong cách; --nhanh để xem thử
node tools/duyet.mjs 001            # trang duyệt: hình đứng cạnh lời, episodes/001/duyet.html
<python> -B tools/nghe.py episodes/001/voice/ban-1.mp3   # soát bản giọng với lời, ghi giờ từng chữ; cần faster-whisper
node tools/chon-giong.mjs 001       # trang so các bản giọng theo từng cảnh, episodes/001/voice/chon.html
<python> -B tools/nhip.py 001       # chèn khoảng lặng vào giọng đã chọn, ghi voice/nhip.wav và giờ từng chữ; cần numpy
node tools/dung.mjs 001 --anh 12.5  # xem vài khung chuyển động; --nhap dựng bản nháp có tiếng, --that dựng bản 1080p
node brand/build.mjs vet            # vẽ lại ảnh đại diện, logo, ảnh bìa
```

Vẽ 3D cần bộ dựng ở `~/.cache/doorlessai/explainer-video` (đổi chỗ bằng `EXPLAINER_ROOT`) và Google Chrome.

## Bản đồ

| Đường dẫn | Có gì |
|---|---|
| `src/` | Nguồn của khoá học: `en/`, `vi/`, `upd/` (Cập nhật 2026), `test.json`, `sheet.json`. Định dạng ở `src/SCHEMA.md` |
| `index.html` | Bản build. Không sửa tay |
| `course/` | Bản khoá học cũ, còn các con số đã bị tác giả bỏ. Không sửa, không lấy số từ đây |
| `REVIEW-FIXES.md` | Nhật ký mọi lần soát nội dung |
| `PROGRESS.md` | Tiến độ từng tập, credit đã tiêu, bài học khi làm |
| `docs/video-plan.md` | Kế hoạch, danh sách 78 tập, chi phí, rủi ro |
| `docs/loi/<số tập>.md` | Lời từng tập, có bản Việt và nguồn từng câu. `001.md` là mẫu |
| `docs/nguon-tap-nen.md` | Nguồn cho 6 tập nền |
| `docs/style/` | Ba hình phong cách |
| `brand/channel.md` | Chữ trên kênh YouTube, trạng thái kênh, màu, giọng. Bản dịch mô tả ở `channel-i18n.md` |
| `brand/sculpt.js`, `mascots.js`, `workshop.js`, `canh.js`, `dien.js` | Bộ nặn đất sét, con vẹt, đồ đạc trong xưởng, phòng chụp kèm nhãn và bảng phẳng, bộ chuyển động. Dùng chung cho mọi tập |
| `episodes/<số tập>/` | `hinh.html` dựng cảnh, `hinh.json` ghi mỗi hình bắt đầu ở câu nào, `hinh/`, `voice/`, `nhip.json` ghi chỗ để yên lâu, `index.html` dựng chuyển động, `out/` là video. `001/` là mẫu |

## Tiến độ

Tập nào đang ở bước nào, đã duyệt gì, đã tiêu bao nhiêu credit: **`PROGRESS.md`**. Đọc trước khi làm, cập nhật mỗi khi một tập qua bước mới. Không ghi tiến độ vào file này, vào skill hay vào rule.

## Rule và skill

- Rule tự nạp khi mở file liên quan: `khoa-hoc.md` (sửa khoá học), `trung-thuc.md` (số liệu và nguồn), `hinh-tieng.md` (hình và âm thanh).
- **Làm bất cứ việc gì với một tập** thì gọi skill `lam-tap` trước. **Viết hoặc sửa lời** thì gọi `viet-loi`.
- Skill `explainer-video` chỉ dùng cho bộ dựng 3D. Nhịp nhanh, mẫu có sẵn, phụ đề in hình và phần quảng cáo dịch vụ trong đó không áp dụng ở đây.
