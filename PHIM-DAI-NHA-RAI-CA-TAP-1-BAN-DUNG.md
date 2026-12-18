# NHÀ RÁI CÁ · Tập 1 "Gói hàng không tên": bản đã dựng (16:9, 4 phút 32 giây)

Bản này thay cho bản đọc thử `PHIM-DAI-NHA-RAI-CA-TAP-1.md` (phần sổ tay nhân vật và các tuyến truyện vẫn dùng bản cũ). Nguồn kịch bản dựng: `films.py`, cảnh vẽ: `remotion/src/FilmSets.tsx`, engine: `remotion/src/Film.tsx`, trang phục: `remotion/src/Costumes.tsx`.

## Trang phục và nhận diện nhân vật
| Nhân vật | Giọng VieNeu | Trang phục theo cảnh |
|---|---|---|
| Bo | Hải Đăng | `work`: sơ mi trắng + cà vạt đỏ lệch (hành lang, bếp, văn phòng) · `home`: áo thun (hành lang sáng, bữa tối, ban công) · `pj`: đồ ngủ sọc xanh (đêm) |
| Mít (nơ vàng) | Trúc Ly | `apron`: tạp dề (sáng) · `home`: áo vàng sọc (làm việc, tiệm tạp hóa, ban công) · `dress`: váy đỏ chấm trắng (bữa tối) · `pj`: đồ ngủ hồng tim (đêm) |
| Bà Tư | Thục Đoan | áo hoa hồng, khăn rằn đỏ |
| Cậu Tí | Quốc Tuấn | hoodie xanh lá, tai nghe, tóc rối |
| Chị Lan | Ngọc Huyền | áo cam, thẻ nhân viên, đuôi ngựa, bông tai |
| Sếp Hà (hà mã) | Thái Sơn | vest xám, cà vạt xanh, kính, cao hơn người khác |
| Chú Ba | Minh Đức | đồng phục bảo vệ, mũ lưỡi trai |
| Ông chủ quán trà | Minh Triết | chỉ có giọng qua điện thoại |

## Danh sách cảnh (đã thêm so với bản đọc thử)
1. **Mở**: hành lang chung cư, hook "AI GỬI GÓI HÀNG NÀY?", rồi tựa phim.
2. **Bếp** (chia 4 đoạn): Bo/Mít, Mít chỉnh cà vạt (tình tứ), Bà Tư vào, Cậu Tí vào, Bo vấp ngưỡng cửa.
3. **Mới: Mít làm việc**: ông chủ quán trà gọi bảo logo giống cái bánh bao (tuyến truyện 3), Mít kẹt giữa hai hạn chót.
4. **Văn phòng** (2 đoạn): Sếp Hà giao báo cáo 17:00; chị Lan, cuộc gọi video của Mít.
5. **Tiệm tạp hóa** (tách 2 đoạn): họp kín, mở thùng; lộ bánh trái tim, "Kế hoạch bắt cá", Tí ăn vụng, Chú Ba liếc vào (tuyến truyện 4).
6. **Bữa tối**: váy đỏ, nến, đút cá cho nhau, "ngăn kéo thứ ba".
7. **Mới: Đêm** (2 đoạn): Mít mở ngăn kéo, thấy sổ tiết kiệm và biên nhận Tiệm Ánh Vàng (tuyến truyện 1), đắp lại chăn cho Bo.
8. **Sáng hôm sau** (2 đoạn): Lan, Sếp Hà đến, bánh là của sếp, Tí ăn mất chữ "BO", "Ai cắt mất tim của tôi?", Mít xin lỗi.
9. **Ban công hoàng hôn**: "Tiệm Ánh Vàng là tiệm gì?", Bo xin thêm thời gian, Mít "Em tin anh".
10. **Tag**: tiệm tạp hóa ban đêm, Chú Ba để hoa và thư, "Tập sau: Ai gửi thư tình cho Bà Tư?"

## Ghi chú dựng
- Phụ đề một dòng chạy từng chữ, đổi màu theo người nói; nhân vật tự quay mắt về người đang nói.
- Nhạc: giai điệu ấm của tập 2 phối lại theo cảnh. Hiệu ứng âm thanh hạ nhỏ khi có thoại.
- Hạn chế đã biết: cuộc gọi video hiển thị bằng khung điện thoại với avatar đơn giản, chưa dùng nhân vật Mít thật.

## Bản v2: hành động và đạo cụ khớp kịch bản
- Engine thêm di chuyển theo từng câu thoại (`go`) và đạo cụ cầm tay / bay (`props`, `remotion/src/FilmProps.tsx`).
- Hành lang: Mít bước ra từ cửa, Bo ngậm bánh mì, cầm một chiếc giày, đi tới đọc nhãn thùng.
- Bếp: Mít cầm hộp cơm đưa cho Bo rồi chỉnh cà vạt; Bà Tư xách làn rau đi vào, Tí đeo balo đi vào; Bo vấp, giày bay ra hành lang.
- Mít làm việc: điện thoại reo, màn hình hiện logo bánh bao.
- Văn phòng: Sếp Hà giấu bánh quy sau tờ báo, đẩy xấp hồ sơ cho Bo; Lan ôm bao thư, Bo giơ điện thoại gọi video.
- Tiệm tạp hóa: Chú Ba đứng cửa đọc báo, Mít xé băng keo, kế hoạch "bắt cá" chỉ hiện khi Bà Tư viết, Tí cắn bánh (bánh mất một góc từ lúc đó), Mít phủ vải lên bánh.
- Bữa tối: Bo bước vào mệt lử mang cặp và hồ sơ, đút cá bằng đũa, đồng hồ treo tường, Mít dọn bát vào bếp.
- Đêm: Bo ngáy (Zzz), Mít rón rén dậy, soi đèn pin điện thoại vào ngăn kéo, đắp chăn lại.
- Sáng: Mít ra từ cửa, Bà Tư và Tí thò đầu xem, bánh mở nắp trên bàn. Tag: Chú Ba mang hoa và thư tới, để trên quầy rồi chạy đi.
