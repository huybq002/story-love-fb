# Phim hoạt hình rái cá Bo và Mít

Repo tạo video ngắn dọc 9:16 (Facebook, YouTube) và phim dài 16:9 về đôi vợ chồng rái cá. Kịch bản Python → giọng VieNeu + nhạc, tiếng động tự tổng hợp → hình Remotion.

**Luôn trả lời người dùng bằng tiếng Việt, ngắn, lời thường.**

**Hai skill làm video:** `lam-tap-ngan` (video ngắn dọc, mỗi tập một chuyện) và `lam-phim-dai` (phim dài 16:9, nhiều tập nối nhau). `dang-youtube` viết bài đăng.

## Làm một tập ngắn mới: đi đúng thứ tự, không bỏ bước
0. **Máy mới** (chưa có `remotion/node_modules`, phiên cloud nào cũng vậy): `bash tools/cai_dat.sh`, khoảng một phút.
1. **Đọc trước khi viết:** `HUONG-DAN-KICH-BAN.md`, `LUAT-VIET-THOAI-VIET-HOA.md` (chỉ mục 1–5; mục 6–7 dành cho phim dài), `tap/_mau.py` (mẫu có chú giải), `THU-VIEN.md` và mở các ảnh trong `thu-vien/`.
2. Chạy `python3 tools/dung.py gan epNN` để biết 5 tập gần nhất đã dùng gì. **Đưa 3 ý tưởng** khác nhau về kiểu gây cười, kiểu kết và bối cảnh. Mỗi ý 3 dòng: hook, cú lật, câu cuối. Người dùng chọn. (Bỏ bước này nếu người dùng đã đưa sẵn kịch bản.)
3. **Viết kịch bản chữ** (thoại + hành động trong ngoặc) vào `KICH-BAN-TAP-NN.md`, đi đủ 7 bước trong `HUONG-DAN-KICH-BAN.md`. **Viết xong lời thì diễn thử từng hành động (Bước 6) và ghi mục "Soát hành động"**: thân ở đâu, tay làm gì, vì sao. Rồi chạy `python3 tools/dung.py soat KICH-BAN-TAP-NN.md` tới khi hết LỖI, tự chấm, rồi gửi duyệt. Được duyệt thì ghi tập đó vào `tools/so_khung.json`. **Chưa duyệt thì chưa dựng.**
4. **Viết `tap/epNN.py`** bằng `kit.py`. Không sửa `episodes.py`, `music.py`, `Root.tsx`: tập mới tự được nhận.
5. `python3 tools/dung.py kiem epNN` → hết LỖI, xử lý hoặc giải thích từng NHẮC.
6. `python3 tools/dung.py xem epNN` → **mở tất cả ảnh `xem/epNN_*.jpg`**, soi theo 7 câu hỏi nó in ra, liệt kê ô hỏng, sửa, xem lại. Làm ít nhất 2 vòng; vòng cuối phải không còn ô hỏng.
7. `python3 tools/dung.py giong epNN`, rồi `python3 tools/dung.py xuat epNN` (vài phút: chạy nền).
   Commit: `tap/epNN.py`, kịch bản, code, `remotion/public/epNN/*.json`, `eps.gen.ts`. File wav và mp4 không commit.
8. Gửi `remotion/out/epNN.mp4`. Nói rõ đã kiểm gì. **Bạn không nghe được âm thanh**, nên đừng nói tiếng đã ổn; nhờ người dùng nghe các câu lạ (tiếng ho, tiếng kêu).

9. Viết tài liệu đăng: skill `dang-youtube`. (Skill `lam-tap-ngan` bao trùm bước 0–8.)

## Nhân vật (không đổi)
- **Bo**: chồng, nâu, đứng bên trái, phụ đề xanh. Lầy, hay cãi yếu, thương vợ bằng việc làm.
- **Mít**: vợ, tím, nơ vàng, đứng bên phải, phụ đề hồng. Nũng nịu, dỗi nhanh, láu.
- Giọng: Mít = Trúc Ly, Bo = Hải Đăng. Không chỉnh cao độ hay tốc độ giọng. Người dùng đã chốt.

## Điều người dùng đã chốt
- Tối đa 45 giây. Hook mạnh ngay khung đầu, nhưng không rập một công thức.
- **Mỗi tập đi qua 3–5 bối cảnh** (người dùng chê đứng một chỗ cả tập). Đổi cảnh phải có lý do trong chuyện: chạy đi mua, ra quầy trả tiền, trời tối dần, đổi góc nhìn cùng một nơi. Mẫu: `tap/ep24.py`–`ep28.py` và `ep38.py`–`ep47.py`, hình ở `BoiCanhThem.tsx`, `BoiCanh38.tsx`, `BoiCanh43.tsx`.
- Bối cảnh sinh ra từ kịch bản, không lặp lại tập trước. Thứ tự cảnh, kiểu gây cười và kiểu kết cũng không lặp.
- Lời cute, nũng nịu, giọng Nam bộ nhẹ (hông, nè, nha). Đồ vật phải đủ to, không che mặt, không thừa.
- Tiếng động nhỏ hơn lời nói. Không chói tai.
- Hình phải hợp lý: đồ cầm được thì phải có tay cầm (`do=["tay:bo:…"]`, mẫu `tap/ep24.py`–`ep28.py`), không để trôi giữa khung; hành động trong kịch bản (bóp vai, đắp chăn) phải thấy trên hình và đủ người.
- **Kịch bản phải logic, chặt chẽ nhưng vẫn vô tư, dễ thương** (người dùng góp ý ở tập 33: Bo lái xe mà ngồi trên bánh trước). Thân người và đồ vật phải thật; tính tình thì cứ ngây ngô. Đi xe dùng `xeCho` hoặc `xeMay`: người lái ngồi trên yên, sau tay lái, hai tay nắm tay lái.
- Ý tưởng tập ngắn ưu tiên **chuyện đời thường ai cũng từng gặp** (mẫu người dùng đưa: gọi, nhắn vợ mãi không trả lời, chồng lo sốt vó). Trò thi thố, hiểu lầm chữ vẫn được nếu gần đời thường: người dùng từng loại bộ tập 24–28 rồi lại chọn dựng.
- Nét vẽ: đầu tròn, má hồng, **không có bàn chân** (người dùng bỏ 24/12); **mắt và tay giữ kiểu cũ** (mắt to tròng trắng; **tay nét mảnh, bàn tay tròn**). Người dùng đã bỏ tay mập và tay ống có màu: đừng đổi tay nữa trừ khi họ yêu cầu rõ. Tay vẽ ở một chỗ duy nhất là `Tay.tsx`: đạo cụ cần tay riêng thì gọi `NetTay`, đừng tự vẽ que. Đã bật mặc định trong `CharOtter.tsx`. Không chép nhân vật của người khác.

## Biểu cảm (`remotion/src/BieuCam.tsx`, người dùng chốt, tự bật cho video ngắn)
Miệng theo cảm xúc, dấu hiệu kiểu truyện tranh, tai và đuôi cụp. Tự suy từ biểu cảm đã ghi (`bo="gian@nhau"`), mắt giữ kiểu cũ. Khi soi khung: dấu `?`, `!`, gân đỏ không được đè đạo cụ trên đầu. Tắt: `--props='{"bieu":false}'`.

## Lớp hình đẹp (`remotion/src/Dep.tsx`, tự bật cho video ngắn, không áp cho phim dài)
Bóng khối trên đầu và thân, bóng đổ sau nhân vật và dưới đạo cụ, ánh sáng phủ khung, mặt bàn gỗ, phông Baloo 2. Muốn bản phẳng cũ: thêm `--props='{"dep":false}'` khi render. Bối cảnh mới phải theo cùng mức chi tiết:
- Trong nhà: `<Nen tuong="nang">` (có nắng) hoặc `tuong="mat"` (đêm, mưa); dùng sẵn `CuaSo`, `Ke`, `DenTha`, `MatBan`.
- Ngoài trời: ít nhất 3 lớp xa, giữa, gần, lớp xa nhạt màu hơn; mẫu là `cauAo` và `banCong`.
- Sàn hoặc mặt đất không để một mảng màu trơn. Phía sau mặt nhân vật giữ thoáng.

## Bối cảnh hoặc đạo cụ mới
Thêm vào `remotion/src/BoiCanh.tsx`, ghép từ các khối trong `Kit.tsx` (cửa sổ, kệ, đèn, sofa, bảng, cây, mặt bàn). Vị trí chuẩn ghi ở đầu `Kit.tsx`. Đạo cụ nằm **sau lưng** nhân vật: thêm tên vào danh sách `SAU` trong `BoiCanh.tsx`. Ghi mô tả vào `tools/thu_vien.json` (`boi_canh` hoặc `dao_cu`; `anh_mau` = nền và các tham số để chụp ảnh minh họa), chạy `python3 tools/dung.py thuvien` rồi mở ảnh ra xem. Mỗi tập nên có ít nhất một bối cảnh mới. Nét viền `LINE`, dày 7–9; không dùng emoji, không dùng chữ nhỏ hơn cỡ 34.

## Khi hỏng
- Hình không như ý: sửa trong `tap/epNN.py` trước. Chỉ đụng `Video.tsx`, `CharOtter.tsx` khi chắc là lỗi của bộ máy, và sau đó chạy `xem` lại cho `ep19b` và `ep21b`.
- Sửa 2 lần không xong thì dừng, nói rõ cho người dùng cái gì hỏng.

## Phim dài
Skill `lam-phim-dai`. Series "Nhà Rái Cá", các tập nối nhau thành một câu chuyện. Đọc `STORYBOARD-NHA-RAI-CA-MUA-1.md` và chạy `python3 tools/dung.py mach filmN` trước. Tập N mở bằng hậu quả tập N-1; viết ý tưởng tập N+1 vào storyboard trước khi viết tập N. Tập mới viết ở `phim/filmN.py` (mẫu `phim/_mau.py`), chi tiết gieo và trả ghi ở `phim/so_mach.json`. Tập 1 đã đăng: không sửa. Tập 1, 2 ở `films.py`, bộ máy hình ở `Film.tsx`.

## File cũ
`KICH-BAN-TAP-7-11*`, `12-16`, `17-21` và `PHIM-DAI-RA-SOAT*` là lịch sử, theo cách viết cũ (câu dài). Đừng học theo. Mẫu tốt: `KICH-BAN-TAP-29-32.md` (cách trình bày), `tap/_mau.py`, `KICH-BAN-TAP-18-21-v5.md`; lời tập 17 bản mới nằm ở `ep17b` trong `episodes.py`.
