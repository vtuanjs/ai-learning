# Hướng dẫn cho người dựng hình một tập AIMadeOfClay

Làm việc ở `/Volumes/Data/self/ai-learning`. Bạn dựng chuyển động 3D cho một tập, từ lời đã được soát ĐẠT ở `docs/loi/<tập>.md`. **Không đổi một chữ nào trong cột Lời** (đổi là phải thu lại giọng). Không commit. Không gọi dịch vụ tốn tiền. `/Volumes/Data/self/dev` và `/Volumes/Data/self/delete-until-dead` chỉ đọc.

File của bạn: `episodes/<tập>/index.html`, `hinh.json`, `nhip.json`, `hinh/`, `bia.html`. File tạm: `~/.cache/aimadeofclay/dem/<tập>/`. Có người khác đang dựng tập khác cùng lúc, nên `brand/*.js` là file chung: chỉ được **thêm** hàm mới ở cuối `brand/workshop.js` (thêm bằng một lệnh `cat >>`, tên hàm không trùng, kiểm tra trước bằng grep), không sửa hàm đang có, không đụng `brand/dien.js`, `canh.js`, `sculpt.js`, `mascots.js`, `tools/`. Cần sửa file chung thì báo người điều phối. Đồ chỉ dùng cho tập này thì đặt trong `index.html` của tập.

## Đọc trước, theo thứ tự

1. `.claude/rules/hinh-tieng.md`, `.claude/rules/trung-thuc.md`.
2. `docs/loi/<tập>.md`: lời, phần tả hình, nguồn, câu đố và đáp án.
3. `brand/dien.js` (bộ chuyển động: `canh`, `S.luc`, `S.dat`, `S.nam`, `S.vet`, `hien`, `quay`, `S.tieng`, `S.nhac`), `brand/workshop.js` (đồ đạc), `brand/canh.js` (nhãn, bảng phẳng), `brand/mascots.js` phần `vet`.
4. `episodes/001/index.html`: **mẫu chất lượng.** Đọc hết. Chép các hàm giúp việc ở đầu file (phieu, ve, roi, cuiLen, mui, bay, nhanDo, vien, go, khungCode, khungXuong…) rồi sửa cho tập của bạn. Xem ảnh thành phẩm: trích vài khung từ `episodes/001/out/video.mp4` bằng ffmpeg.
5. `docs/soat/001.md` phần "Video": lỗi hình mà người soát hay bắt.

## Cách làm

- Mỗi vật gắn vào mấy chữ trong lời bằng `S.luc('…')`, không gõ số giây. `canh(ten, 'mấy chữ đầu câu', …)` mở một cảnh. Hình chỉ phụ thuộc vào `t`; không `Math.random`, không đồng hồ.
- **Chưa có giọng thì dùng giờ tạm:** `python3 tools/gia.py <tập>` ghi `voice/gia.json`. Trang phải nhận `?gio=gia` như tập 001. Có giọng rồi thì trang tự dùng `voice/nhip.json`.
- Xem khung: `docs/dem/xep.sh node tools/dung.mjs <tập> --trang "index.html?gio=gia" --anh 12.5 14 …` (bỏ trống giây thì lấy cuối mỗi cảnh; `--that` là cỡ thật). **Mọi lệnh `dung.mjs`, `hinh.mjs` phải chạy qua `docs/dem/xep.sh`**: nó xếp hàng để cả máy chỉ vẽ hai việc một lúc. Chờ lâu là do hàng đợi, đừng chạy vòng qua nó. Bash tối đa 10 phút một lệnh; lệnh dài hơn thì chạy nền.
- **Mở từng ảnh ra xem bằng công cụ Read**, đừng đoán. Ghép nhiều khung thành một tấm (ffmpeg tile, mỗi ô ít nhất 640 px) cho đỡ tốn. Dựng xong cảnh nào xem cảnh đó, đừng viết cả tập rồi mới xem.
- Xong bố cục thì xem cả lúc đang chuyển động: mỗi cảnh vài khung ở đầu, giữa, cuối, và lúc thẻ đang bay.
- Đo chớp và đứng hình: `docs/dem/xep.sh node tools/dung.mjs <tập> --nhap --do --trang "index.html?gio=gia" --giong gia --ra do.mp4` cần file giọng, nên trước khi có giọng thì tạo `voice/gia.wav` im lặng đúng độ dài (ffmpeg anullsrc, mono 44100, xoá khi có giọng thật). Rồi `python3 $D/do.py <tập> do.mp4`: báo chớp (phải dưới 3 lần mỗi giây) và các đoạn đứng hình quá 3 giây.

## Luật hình

- **Luôn có việc xảy ra**: ngoài lúc người xem đọc hoặc đoán, không đứng yên quá 3 giây. Máy quay đổi góc, Vẹt phản ứng (nhin, nhay, toMat, gio), thẻ bay tới. Chủ kênh đã chê bản đầu buồn ngủ vì hình là bảng chữ đứng yên. Nhưng mỗi lúc chỉ một thứ thay đổi; không rung, không chớp, không giật.
- **Hình phải khớp với lời ở từng giây.** Tắt tiếng cũng không hiểu nhầm. Hình không được nói thêm điều lời và nguồn không nói. Lấy đi thứ gì thì mọi thứ còn lại phải còn nguyên.
- Màu mang nghĩa: xanh dương = đưa cho Vẹt, cam = Vẹt viết ra, xanh lá = tool, tím khói = bộ nhớ, đỏ gạch chỉ cho kết quả hỏng. Vẹt luôn là model, đúng một con (trừ khi lời nói tới con thứ hai). Tấm xanh là ngữ cảnh: thứ Vẹt không đọc được thì không nằm trên đó. Vẹt không tự cầm tool: nó viết phiếu cam, phiếu bay lên tường.
- Nhãn góc trái trên ở mọi cảnh: `REAL RUN …`, `BOOK EXAMPLE`, `DRAWING`, đổi đúng lúc lời chuyển sang chuyện khác. Trích nguyên văn thì để trong ngoặc kép và đúng từng chữ; cắt bớt thì ghi "shortened".
- Chữ cần đọc: ít nhất 28 px ở khung 1920x1080, đứng đủ lâu (khoảng một giây cho ba từ), và **chừa 15% dưới cùng** (y > 918) cho phụ đề CC. Không in phụ đề hay chép lại lời lên hình.
- Lỗi hay gặp: nhãn đè nhãn góc hoặc đè nhau, nhãn tràn mép, thẻ hàng trước che chữ thẻ hàng sau, mào Vẹt bị cắt, bong bóng đâm vào tường, chữ chìm trong vật, thẻ lơ lửng hoặc chìm vào bàn, mũi tên không chỉ vào đâu.
- Máy quay lướt nhanh qua hàng thẻ là bị chớp: đi chậm từ 1,8 giây, hoặc thêm `'hoa'`.
- Nhạc: mở đầu, chuyển phần, tổng kết. Tắt hẳn khi giải thích chỗ khó và lúc người xem đoán. Tiếng động chỉ từ việc xảy ra trên hình (tên các tiếng ở `tools/am.py`).
- Cảnh đầu có viên `Lesson <số>` và tên bài như cảnh 0a của tập 001. Câu hỏi cuối bài có dòng "Answer in the pinned comment".
- Mỗi lần nặn khối 3D mới tốn khoảng một giây lúc mở trang, nên dùng lại khối; thẻ cùng cỡ cùng màu tự dùng lại.

## Giai đoạn A: hình trước khi có giọng

Dựng cả tập trên giờ tạm, xem kỹ từng cảnh, rồi ghi `hinh.json`: `{"0a": "mấy chữ đầu của một DÒNG trong bảng lời", …}`, đúng thứ tự, hình đầu là câu đầu; mỗi cảnh ít nhất một hình, cảnh dài thì nhiều hơn, khoảng 20–40 hình một tập. Chụp: `docs/dem/xep.sh node tools/hinh.mjs <tập> gia`. Rồi `node tools/duyet.mjs <tập>` phải không lỗi. Mở lại các hình cuối cùng để chắc.

**Không đo chớp cả tập ở giai đoạn này** (mất gần mười phút, mà có giọng thật là phải đo lại). Chỗ nào nghi thì đo riêng vài giây bằng `--do --tu --den`.

**Báo lại dưới 200 từ:** đã dựng mấy cảnh, chỗ nào khác phần tả hình trong lời và vì sao, đo chớp ra bao nhiêu, còn chỗ nào bạn chưa ưng. Người điều phối sẽ cho người soát xem, thu giọng, rồi nhắn bạn làm tiếp giai đoạn B.

## Giai đoạn B: khớp với giọng thật

Người điều phối đã đặt `voice/nhip.json` và `voice/nhip.wav` (giọng thật đã chèn khoảng nghỉ). Chỗ người xem cần nghĩ hoặc đọc thì ghi vào `episodes/<tập>/nhip.json` (mẫu: `episodes/001/nhip.json`, cách dùng ở đầu `tools/nhip.py`; khoá là mấy chữ cuối câu, đúng cả dấu câu) rồi chạy lại `/Volumes/Data/self/delete-until-dead/.venv/bin/python -B tools/nhip.py <tập>`. Không đụng gì khác trong `voice/`.

1. Xoá `voice/gia.wav`. Chạy `docs/dem/xep.sh node tools/dung.mjs <tập> --canh`, xem khung ở từng cảnh theo giờ thật, sửa chỗ lệch: vật hiện quá sớm hoặc quá muộn, cảnh đứng quá 3 giây, chữ chưa kịp đọc.
2. Dựng thẳng bản nháp có nhạc và tiếng động, chạy nền: `PY=/Volumes/Data/self/delete-until-dead/.venv/bin/python docs/dem/xep.sh node tools/dung.mjs <tập> --nhap` → `out/nhap.mp4`. Không dựng riêng bản `--do` cả bài nữa: đo ngay trên bản nháp, `python3 $D/do.py <tập> nhap.mp4`.
3. Sửa tới khi chớp dưới 3 và không có đoạn đứng hình dài ngoài lúc đọc hoặc đoán; mỗi chỗ sửa thì dựng lại đúng đoạn đó bằng `--doi`, đừng dựng lại cả bài. Xem lại chính video: `node tools/nguoi-xem.mjs <tập> video nhap.mp4 nhip` ghép khung thành tấm, mở từng tấm.
4. Báo lại: độ dài, chớp, đứng hình, chỗ chưa ưng.

Người soát sẽ xem bản nháp. Nhận danh sách lỗi thì sửa bằng hình hoặc khoảng nghỉ, không đổi lời. Nhịp không đổi thì dùng `--doi` để dựng lại đúng đoạn đã sửa (lấy mốc bằng `--canh`).

## Giai đoạn C: bản thật và ảnh bìa

1. `PY=… docs/dem/xep.sh node tools/dung.mjs <tập> --that` chạy nền (khoảng 4 phút cho mỗi phút video) → `out/video.mp4`. Trong lúc chờ thì làm ảnh bìa.
2. `bia.html`: hai kiểu, mẫu `episodes/001/bia.html`; vẽ bằng `docs/dem/xep.sh node tools/dung.mjs <tập> --that --trang bia.html --anh 0.3 1.9`, thu về 1280x720 thành `upload/thumbnail.jpg` và `upload/thumbnail-2.jpg` (dưới 2 MB). Hình thật trong tập, nhiều nhất bốn chữ, đọc được khi thu còn 320 px, không để gì ở góc dưới bên phải.
3. Video xong: đo chớp trên chính `video.mp4`, đo độ to (ffmpeg ebur128, quanh -14 LUFS, đỉnh dưới -1 dBTP), kiểm tra 1920x1080, 30 hình mỗi giây, độ dài khớp `nhip.json`, xem lại các tấm khung. Chép sang `upload/video.mp4`.
