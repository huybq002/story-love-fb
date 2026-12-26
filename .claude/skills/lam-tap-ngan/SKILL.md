---
name: lam-tap-ngan
description: Làm một tập video ngắn dọc mới (hoặc sửa tập đã có) về cặp rái cá Bo và Mít, từ ý tưởng, kịch bản, dựng hình, giọng đọc tới file mp4. Dùng khi người dùng nói "làm tập 23", "tạo tập mới", "cho tôi ý tưởng", "viết kịch bản tập ngắn", "sửa tập 22", "dựng lại". Không dùng cho phim dài 16:9 nhiều tập (dùng lam-phim-dai) hoặc cho việc viết tiêu đề, mô tả đăng YouTube (dùng dang-youtube).
---

# Làm tập ngắn

Quy trình đầy đủ nằm ở mục "Làm một tập ngắn mới" trong `CLAUDE.md` ở gốc repo. Làm đúng thứ tự đó. Skill này chỉ thêm điểm dừng và lỗi hay gặp.

## Hai điểm bắt buộc dừng chờ người dùng
1. Sau khi đưa **3 ý tưởng**.
2. Sau khi gửi **kịch bản chữ**. Chưa duyệt thì không viết `tap/epNN.py`, không tạo giọng.

Người dùng đưa sẵn kịch bản hoặc nói "duyệt" thì bỏ qua điểm dừng tương ứng. Sửa tập cũ: đi thẳng tới bước sửa, rồi `kiem` → `xem` → `giong` (chỉ khi đổi lời hoặc thời gian) → `xuat`.

## Tự soát trước khi đưa 3 ý tưởng
- Ba ý có **ba kiểu gây cười khác nhau thật** không? Hai ý cùng là "ai làm trước thì thua" là trùng, dù khác bối cảnh.
- Ba ý có **ba khung chuyện khác nhau** không, và khác 2 tập gần nhất không (`tools/so_khung.json`)? Câu "Nhà nào cũng từng ___" của mỗi ý có làm người ta gật đầu không?
- Có ý nào ăn theo dịp sắp tới (lễ, Tết, mùa mưa) không?
- Đánh dấu ý mình khuyên chọn và nói lý do trong một câu.

## Tự soát trước khi gửi kịch bản
- Đã chạy `python3 tools/dung.py soat KICH-BAN-TAP-NN.md` hết LỖI chưa? Dòng "Đồ cầm tay" đã trả lời ai cầm gì chưa?
- Đã **diễn thử từng hành động** (Bước 6 trong `HUONG-DAN-KICH-BAN.md`) và ghi mục "Soát hành động" chưa? Tự đứng dậy làm theo từng nhịp trong đầu: ngồi đâu, tay nào, vì sao.
- **Câu kết:** người xem chưa biết gì trước đó có hiểu không? Nếu cần nghe đầu dây bên kia nói gì, phải cho họ nghe.
- **Đồ vật có hợp lý không?** Hộp to hơn người thì trước đó giấu ở đâu? Đồ vật có tự đổi cỡ không?
- **Đoạn cuối có vội không?** So với số giây ở mục "Nhịp đoạn cuối" trong `HUONG-DAN-KICH-BAN.md`.

## Tự soát ảnh xem trước
Mở mục "Soát hành động" của kịch bản, so từng dòng với ô ảnh tương ứng: **thân có đúng chỗ không** (ngồi trên yên hay trên bánh xe), tay có chạm đúng món không. Đừng chỉ soi mặt và phụ đề. Ngoài 7 câu hỏi máy in ra: phụ đề có chạm đạo cụ ở nửa dưới khung không, và cỡ đạo cụ có giữ nguyên giữa hai câu liền nhau không.

## Khi giao video
Nói: dài bao nhiêu giây, đã soi khung hình mấy vòng, âm lượng đo được, **chưa nghe tiếng**, và những câu cần người dùng nghe. Rồi đề nghị viết tài liệu đăng bằng skill `dang-youtube`.
