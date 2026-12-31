# Tiến độ

Mọi thứ thay đổi theo từng lần chạy nằm ở đây: tập nào đang ở bước nào, người dùng đã duyệt gì, giá thật, bài học khi làm. Skill, rule và `CLAUDE.md` chỉ ghi cách làm và quyết định chung, không sửa sau mỗi lần chạy.

## Các tập

| Tập | Đang ở đâu | Việc kế tiếp |
|---|---|---|
| 001 | **Đã đăng** (31/12/2026). Tập đầy đủ: https://youtu.be/OOOfAyFdwXA, bình luận có đáp án đã ghim. Bản ngắn: https://youtube.com/shorts/pQ6_1g93QXk (video liên quan là tập đầy đủ), https://www.facebook.com/reel/1606853881205409 (link tập ở bình luận đầu), https://www.tiktok.com/@aimadeofclay/video/7725422072410737926. Hai video YouTube có phụ đề 9 thứ tiếng | Người dùng kể lại tập 001 bằng ba câu |
| N1–N6 | Đã duyệt là sẽ làm, chưa viết lời | Người dùng duyệt danh sách nguồn `docs/nguon-tap-nen.md` |

## Nhật ký tập 001

| Ngày | Chuyện gì |
|---|---|
| 30/12/2026 | Người dùng chốt lời nháp 1 |
| 31/12/2026 | Người dùng muốn mở đầu bằng lời giới thiệu bài học. Nháp 2 thêm phần 0; 878 từ |
| 31/12/2026 | Người dùng chốt nháp 2, duyệt 33 hình, đồng ý khoảng 4.760 credit cho hai bản giọng |
| 31/12/2026 | Tạo hai bản giọng, hết 4.760 credit. Flow ElevenLabs `2E4tEUBYJeCE60LCMGCn` |
| 31/12/2026 | Soát bằng máy: cả hai bản đọc đúng lời. Bản 1 dài 5:23, nghỉ giữa câu 0,44 giây. Bản 2 dài 5:14, nghỉ 0,40 giây |
| 31/12/2026 | Người dùng chọn bản 1 |
| 31/12/2026 | Chèn 65 giây lặng, cả tập dài 6:28. Dựng 29 cảnh chuyển động, làm bản nháp 960x540, chưa có nhạc và tiếng động. Đã đo: không có chỗ hình nhảy, `flash.py` báo an toàn (nhiều nhất 1,5 lần mỗi giây), giờ chữ lệch tiếng nhiều nhất 0,2 giây |
| 31/12/2026 | Người dùng xem mẫu nhịp mới: "ổn hơn rồi đó, làm lại video" |
| 31/12/2026 | Người dùng muốn có agent soát riêng, tự chạy khi viết xong lời, và chỉ chốt một lần trước khi thu âm |
| 31/12/2026 | Người soát được gọi qua skill, không dùng hook. Riêng tập 001, người dùng cho phép tự thu âm lại khi cần, không phải hỏi: "tôi sẽ xem kết quả cuối cùng là video" |
| 31/12/2026 | Người dùng duyệt video cuối, nhờ làm thêm bản ngắn để tự đăng TikTok, Facebook và YouTube. Bản ngắn cắt từ giọng đã thu, không tốn credit |

## Credit ElevenLabs

Gói Creator, 121.207 credit mỗi kỳ. Hỏi giá lại trước mỗi lần tạo.

| Ngày | Việc | Credit | Còn lại sau đó |
|---|---|---|---|
| 31/12/2026 | Tập 001, hai bản, 4.761 ký tự kể cả tag | 4.760 | khoảng 91.930 |
| 31/12/2026 | Tập 001 thu lại theo lời nháp 6, hai bản, 5.881 ký tự kể cả tag | 5.880 | khoảng 86.050 |

Tính ra 0,5 credit mỗi ký tự cho một bản. Ghi chú ở kênh dev nói giá này đang giảm một nửa tới hết 31/12/2026.

## Bài học khi làm

Chỗ nào làm thật mà khác với skill thì ghi vào đây. Chỉ đưa vào skill khi người dùng bảo.

- Bước 2: 31 hình vẽ bằng 4 tiến trình song song mất khoảng 35 giây, vẽ lần lượt mất khoảng hai phút.
- Người soát: một agent ở vòng ba kẹt 93 phút vì các yêu cầu gửi lên máy chủ không có trả lời, phần làm thật chỉ khoảng một phút, và người dùng phải tự dừng nó. Từ đó chia cho nhiều agent chạy song song và tự dừng agent nào im quá 10 phút.
- Bước 3 đã chạy thật lần đầu ở tập 001. Từ lúc gọi tới lúc có file mất vài phút. Bước 4 tới 6 chưa chạy lần nào ở đây.
- Bước 3: chạy `tools/nghe.py` cho từng bản rồi `tools/chon-giong.mjs`, để người dùng so hai bản theo từng cảnh thay vì nghe trọn cả hai. `faster-whisper` đang mượn của kênh DeleteUntilDead: `/Volumes/Data/self/delete-until-dead/.venv/bin/python -B` (chỉ đọc, `-B` để không ghi gì vào đó).
- Bước 3: giọng đọc 163–168 từ mỗi phút, nhanh hơn mức 140 dùng để ước lượng trong `tools/loi.mjs`. Khoảng nghỉ giữa hai cảnh chỉ 0,2–0,6 giây, nên bước 4 phải tự chèn khoảng lặng, nhất là sau câu đố ở phần 4.
- Bước 3: `nghe.py` báo khác lời ở con số và ngày tháng thì thường là máy viết khác cách. Cắt riêng đoạn đó cho máy nghe lại rồi mới kết luận.
- Bước 4: `tools/nhip.py` chèn khoảng lặng rồi mới dựng hình theo giờ mới. Mỗi vật gắn vào mấy chữ trong lời (`S.luc('...')`), nên đổi khoảng lặng thì hình tự theo, không phải sửa số giây.
- Bước 4: vẽ một khung mất khoảng 45 ms ở cỡ nháp, 0,3 giây ở 1080p. Xem khung cuối mỗi cảnh trước (`--anh`), rồi vài khung ở đoạn đang cử động, xong mới dựng cả tập.
- Bước 4: bản nháp 1 bị chê buồn ngủ. Đo cùng một đoạn lời, bản cũ và bản mẫu: 114 và 148 từ mỗi phút, hình đứng yên 67% và 27% thời lượng, đoạn đứng dài nhất 11,1 và 2,6 giây. Cách sửa trong mẫu: đọc nhanh hơn 10% (không tốn credit), rút khoảng nghỉ, máy quay đổi góc, Vẹt diễn, cho xem việc xảy ra thay vì bảng, thêm nhạc và tiếng động.
- Bước 4: vật sáng và vật tối lướt qua nhau nhanh thì `flash.py` lên sát mức 3. Cho chúng đi chậm lại là xuống 2.
- Bước 4: dựng bản nháp cả tập mất 7 phút 38. Đừng chạy `nghe.py` cùng lúc, máy chậm hẳn. `out/` và `voice/nhip.wav` không đưa vào git vì dựng lại được.
- Bước 5: bản nháp ra -15,6 LUFS, chưa tới -14; bản thật cần chỉnh độ to hai lượt.
- Bước 3: hai bản có độ to khoảng -20,5 LUFS, đỉnh khoảng -0,5 dB. Lúc render phải nâng lên -14 LUFS và chặn đỉnh.
- Bước 3, tập 001 thu lại: chọn `ban-3.mp3` vì đọc đúng từng chữ, còn `ban-4.mp3` bị lặp chữ ở 3:41 và 6:31. Bản thu mới đọc nhanh chậm khác nhau giữa các phần (146 tới 187 từ mỗi phút), nên tăng đều 10% làm vài phần lên hơn 200. `nhip.json` có thêm `_toi_da` để chặn ở 190.
- Bước 4: đo chớp sáng ngay ở bản nháp, đừng đợi tới 1080p. Bản nháp đầu có 7 chỗ quá 3 lần mỗi giây, đều do máy quay lướt qua thẻ. Dựng riêng từng đoạn vài giây với `--do --tu --den` thì đo lại một chỗ mất chừng nửa phút.
- Người soát video: lời đã ĐẠT vẫn chưa đủ, vì hình tự nói thêm những điều lời không nói. Lấy đi thứ gì trong thí nghiệm thì mọi thứ còn lại phải còn nguyên trên hình, và phải lấy đi đúng chỗ (hết tool thì thẻ danh sách tool cũng phải đi).
- Bước 5 đã chạy thật ở tập 001. Bản 1080p vẽ 16 lần mỗi khung thay vì 32: nhìn như nhau (SSIM 0,995) mà nhanh gần gấp đôi, cả bài khoảng 25 phút với 5 tiến trình. Bản nháp cả bài khoảng 8 phút.
- Sửa vài chỗ mà nhịp không đổi thì dùng `dung.mjs --doi`, chỉ dựng lại đoạn đã đổi. Lấy mốc cảnh bằng `--canh`, đừng đoán: đoán sai là chỗ nối bị giật.
- Dựng hình cần khoảng 5 GB bộ nhớ. Lúc máy ảo colima đang chạy (giữ 14 GB) thì máy hết bộ nhớ và việc dựng gần như đứng lại: 12 phút được 380 khung. Trước khi dựng, xem `sysctl vm.swapusage`. Colima là của người dùng, muốn tắt thì hỏi trước.
- Đo chớp phải chạy lại sau mỗi lần `--doi`: video bị nén lại, chỗ sát ngưỡng có thể vượt 3 lần mỗi giây dù hình không đổi. Thẻ trắng bay liên tiếp qua bảng tool nâu là nguyên nhân hay gặp.
- Sửa theo gợi ý của người soát cũng sinh lỗi mới, nên bản cuối luôn cần một agent mới xem lại.
- Bước 6 đã chạy thật ở tập 001, đăng bằng trình duyệt. Công cụ chỉ gửi được 10 MB mỗi lần: `video.mp4` thì người dùng tự kéo vào ô tải lên, bản ngắn thì nén lại còn 9,9 MB. Phụ đề YouTube phải thêm từng ngôn ngữ một. Thứ tự: tập đầy đủ ở chế độ không công khai, viết và ghim bình luận, công khai, rồi mới tới bản ngắn.
- Bản ngắn dọc (tập 001): chọn câu trong `ngan.json`, `tools/cat.py` cắt từ giọng đã thu, không tốn credit. Câu cắt ra dễ mất ngữ cảnh: "No answer" đứng một mình nghe như không ai trả lời AI, và bỏ câu "five rounds at most" thì người xem tưởng nó tự bỏ cuộc. Với mỗi câu, hỏi người chưa xem tập đầy đủ sẽ hiểu thành gì.
- Bản ngắn dọc: người tắt tiếng chỉ có chữ lớn trên hình, nên hình phải khớp với chữ ở từng giây. Chỗ nói về lượt chạy khác thì cho hẳn một cảnh khác. Thứ cần đọc nằm trong khoảng y 180–1450 của khung 1080x1920, vì nút của ứng dụng che phần còn lại.
- Bản ngắn dọc cần ba vòng soát mới ĐẠT, mỗi vòng gần ba phút. Đợi ĐẠT rồi mới dựng bản 1080p: hai lần dựng sớm đều phải bỏ.
