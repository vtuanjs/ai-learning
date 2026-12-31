# Channel page

Trạng thái (30/12/2026, bản 5): **kênh đã tạo và đã điền xong phần làm được khi chưa có video.** https://www.youtube.com/@AIMadeOfClay, mã kênh `UCGiRVjM8kjCXhu-Wxe8hcbg`.

- Đã có trên YouTube: ảnh đại diện, ảnh bìa, hình mờ (hiện suốt video), mô tả tiếng Anh và 9 bản dịch (`channel-i18n.md`), từ khoá, quốc gia Việt Nam, không dành cho trẻ em, 12 danh sách phát (công khai, còn trống, xếp cũ nhất trước). Ba nhóm tính năng đều đã bật.
- Thẻ Trang chủ: tập 001 là video giới thiệu cho người chưa đăng ký (đặt ngày 31/12/2026). Chưa đặt video cho người đã đăng ký, chờ có tập 002.

Phần tiếng Anh bên dưới là bản gốc của chữ trên kênh. Sửa ở đây thì sửa cả trên YouTube Studio.

## Tên kênh

**AIMadeOfClay**, địa chỉ `@AIMadeOfClay` (bạn chốt ngày 30/12/2026).

Đã đăng ký được trên YouTube. Chưa kiểm tra nhãn hiệu.

Trang Facebook: **AI Made of Clay**, https://www.facebook.com/AIMadeOfClay, tạo ngày 31/12/2026. Facebook không nhận tên viết liền "AIMadeOfClay". Hạng mục Digital creator, ảnh bìa là `facebook-cover.jpg`, không để email hay số điện thoại.

TikTok: **AI Made Of Clay**, https://www.tiktok.com/@aimadeofclay. Tiểu sử: "How does AI really work? We build it out of clay. Full lessons on YouTube." Tên hiển thị đổi lại được từ ngày 07/01/2027.

## Linh vật: Vẹt

Bạn chọn ngày 30/12/2026. Người ta hay nói AI chỉ là con vẹt nhắc lại. Con này có xưởng, có mặt bàn, có đồ nghề, và cả chuỗi video xem nó làm được tới đâu.

- **Vẹt là model.** Không dùng Vẹt cho nghĩa khác.
- Tập 001 giải thích câu "con vẹt" ngay lúc giới thiệu, vì nhiều người chưa nghe câu đó.
- Ba dáng cánh có sẵn trong `mascots.js`: cầm cờ lê, khép cánh, chỉ sang bên.
- Ba con không được chọn vẫn nằm trong `mascots.js`, có thể dùng làm nhân vật phụ.

## Description

How does AI really work? We build it out of clay, one idea at a time.

The parrot is the model. Its workshop is everything it can see and use. Each episode takes one real question about AI, lets you guess, then shows how it works and where it stops working.

Together, the episodes make a full course on AI agents. No coding needed.

The voice is synthetic. Adapted from the open-source book "AI Agents in Depth" by Bojie Li (Apache License 2.0). Not affiliated with the author or the companies whose models appear here.

## Default video description

Đã điền ở Cài đặt → Chế độ mặc định cho video tải lên. Mỗi tập viết phần riêng (mục lục, nguồn) lên trên. Nếu tải lên bằng công cụ thay vì trên web thì tự chép đoạn này vào `youtube.md`, vì phần mặc định có thể không được thêm.

```
Adapted from the open-source book "AI Agents in Depth" by Bojie Li, licensed under the Apache License 2.0.
Book: https://github.com/bojieli/ai-agent-book
License: https://www.apache.org/licenses/LICENSE-2.0

The voice is synthetic.
```

## Images

| Where | File | Idea |
|---|---|---|
| Picture | `avatar.png`, 1024 x 1024 | Mặt Vẹt trên nền xanh |
| Banner | `banner.jpg`, 2560 x 1440 | Vẹt, tên kênh nặn bằng đất và câu giới thiệu, nằm gọn trong vùng an toàn của điện thoại. Đồ nghề hai bên chỉ hiện trên máy tính |
| Watermark | `avatar.png` | Hiện suốt video |
| Anywhere else | `logo.png`, `logo-dark.png` | Nền trong suốt, cho nền sáng và nền tối |

Ảnh 3D vẽ bằng bộ dựng của skill `explainer-video`:

```
node brand/build.mjs vet
```

Banner tagline: **How AI really works, one idea at a time.**

## Look

| Thành phần | Màu | Nghĩa, giống nhau ở mọi tập |
|---|---|---|
| Kem | `#EBDFC6` | Tường xưởng |
| Gỗ | `#C89B6C` | Mặt bàn |
| Giấy | `#FFFBF0` | Thẻ và bảng phẳng |
| Mực | `#2A2433` | Chữ |
| Vàng Vẹt | `#F39A17` | Model |
| Xanh dương | `#4C86E8` | Ngữ cảnh |
| Xanh lá | `#3FA66A` | Tool |
| Tím khói | `#8E6B8A` | Bộ nhớ và đồ đạc của xưởng |
| Đỏ gạch | `#C8452F` | Chỉ dùng cho kết quả hỏng |

Fonts: Baloo 2 (tiêu đề), Inter (chữ trên hình), JetBrains Mono (code). Cả ba có giấy phép OFL và đã dùng ở kênh dev.

Khác kênh dev để không lẫn: tường kem thay cho tường tím, con vẹt thay cho server, khung ngang thay cho khung dọc, không có người kể chuyện trên hình.

## Voice

**ElevenLabs, Voice ID `mnUw1todjSVbYbPUcJkX`** (bạn chọn ngày 30/12/2026), giọng nam. Dùng cho mọi tập. Cách tạo giọng nằm trong skill `lam-tap`, bước 3.

- Cách đọc: ấm, bình tĩnh, tò mò, nghỉ sau mỗi câu. Như đang giải thích cho một người bạn ngồi cùng bàn.
- Tag dùng được: `[calmly]`, `[curious]`, `[warmly]`, `[amused]`, `[slowly]`. Không dùng tag mạnh hơn.
- Gói miễn phí của ElevenLabs không cho dùng thương mại, từ Starter trở lên thì được (DeleteUntilDead kiểm tra ngày 26/12/2026).
- Đây là giọng tổng hợp bạn tự tạo bằng Voice Design, tên "AI" trong tài khoản ElevenLabs (đã tra ngày 30/12/2026). Không nhái người thật.

## Channel keywords

how ai works, ai explained, ai agents, llm explained, context engineering, rag, mcp, tool calling, coding agents, multi agent systems, reinforcement learning, ai evaluation, clay animation

## Playlists

- **AI Agents: The Full Course** (72 tập, theo thứ tự)
- **How a Model Works** (6 tập nền)
- Mười danh sách nhỏ theo mùa: What Is an Agent, Context, Memory and Knowledge, Tools, Coding Agents, The World Does Not Wait, Evaluation, Training, Agents That Learn, Many Agents

## Home tab

- Người chưa đăng ký: tập 001.
- Người đã đăng ký: tập mới nhất.

## Chỉ bạn làm được

- Email liên hệ: dùng địa chỉ riêng cho kênh, không dùng email cá nhân hay công ty, vì nó hiện công khai.
- Link sang trang khác.
- Đăng nhập công cụ YouTube một lần cho kênh này. Khoá của DeleteUntilDead không dùng chung được.
