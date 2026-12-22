# Ghi chú khi làm tập 22

Ghi những chỗ hướng dẫn khó hiểu, thiếu, hoặc công cụ báo lỗi.

## Bước 1–2: đọc và đưa ý tưởng (22/12/2026)

### Công cụ báo lỗi
1. **Máy mới chưa cài:** `python3 tools/dung.py kiem ...` hỏng, chỉ in `CalledProcessError ... lay_ten.cjs`. Lỗi thật (`Cannot find module .../remotion/node_modules/esbuild`) bị giấu; phải chạy tay `node tools/lay_ten.cjs` mới thấy.
   - `CLAUDE.md` chỉ nhắc chạy `cai_dat.sh` khi "máy mới hoặc báo thiếu giọng", đặt ở cuối quy trình.
   - Gợi ý: cho `kiem_tra.py` in "Chưa cài, chạy bash tools/cai_dat.sh".
2. `bash tools/cai_dat.sh` chạy được (khoảng 35 giây). Sau đó `kiem tap/_mau.py` báo ĐẠT.

### Hướng dẫn thiếu hoặc khó hiểu
3. **Cách ghi `kieu_cuoi`, `kieu_ket`:** không nói rõ. Máy so **đúng từng chữ** với nhãn không dấu trong `kiem_tra.py` (ví dụ `may vach mat`). Nếu ghi có dấu hoặc khác chữ thì lọt kiểm tra trùng.
4. **5 tập gần nhất đã dùng kiểu gì:** `HUONG-DAN-KICH-BAN.md` không liệt kê. Phải đọc `DA_LAM` trong `tools/kiem_tra.py` (ep17b–ep21b).
5. **Kết "người thứ ba xen vào":** `kit.py` chỉ có `bo`, `mit`, `dan`, không có nhân vật thứ ba. Chưa rõ nên làm bằng điện thoại, giọng dẫn hay vẽ mới.
6. `LUAT-VIET-THOAI-VIET-HOA.md` không có trong danh sách "đọc trước khi viết" của `CLAUDE.md`, chỉ được nhắc trong `HUONG-DAN-KICH-BAN.md`. Mục 6, 7 bên đó (18 chữ) khác con số tập ngắn (8 chữ), dễ nhầm.
7. `CLAUDE.md` khen `KICH-BAN-TAP-18-21-v5.md` là mẫu tốt, nhưng tập 17 bản mới (được phân tích trong hướng dẫn) không có kịch bản chữ, chỉ có mã trong `episodes.py`.
8. Tệp trong `.claude/hezbit/` tự đổi khi làm việc và đang được git theo dõi. Không rõ có nên commit; hook dừng phiên đòi commit hết nên đã commit riêng.

## Bước 3: viết kịch bản chữ (tập 22, ý 3 Noel)
9. Không có mẫu cho file `KICH-BAN-TAP-NN.md`; tôi theo cách trình bày của `KICH-BAN-TAP-18-21-v5.md`.
10. `dung.py kiem` chỉ đọc file `.py`, không đọc kịch bản chữ. Trước khi duyệt không kiểm được bằng máy; tôi đếm chữ và ước giây bằng đoạn mã tạm, dùng hàm `uoc` của `kiem_tra.py`.
11. Đạo cụ `hop` chỉ nằm giữa bàn, không giấu sau lưng được. Ý này cần vẽ thêm đạo cụ, và `CLAUDE.md` chỉ hướng dẫn thêm trong `BoiCanh.tsx`, chưa nói đạo cụ theo nhân vật hay đắp lên người thì làm ở đâu.

## Bước 4–8: dựng tập 22
12. **Không có cách vẽ đạo cụ sau lưng nhân vật.** Đã thêm danh sách `SAU` trong `BoiCanh.tsx` và sửa vài dòng trong `Video.tsx`. `CLAUDE.md` chỉ cho đụng `Video.tsx` khi là lỗi bộ máy; đây là thiếu tính năng, cần người dùng biết. Đã chụp lại `ep19b`, `ep21b`: giống hệt từng điểm ảnh.
13. `kit.py`: `A.dung_hinh(..., may="still")` báo `TypeError: got multiple values for keyword argument 'may'` vì hàm đặt cứng `may="slam"`. Phải viết lại bằng `A.im`.
14. `may="slam"` phóng 1,32 lần làm cắt đầu hai nhân vật ở vị trí chuẩn. Máy kiểm tra không bắt.
15. `CLAUDE.md` bảo thêm đạo cụ thì chạy `thuvien`, nhưng bối cảnh và tham số mặc định cho đạo cụ mới nằm cứng trong `tools/dung.py` (`hop`, `vd`). Không sửa thì đạo cụ mới chỉ được chụp một kiểu trên nền `bepChieu`.
16. `CLAUDE.md` không nói file nào cần commit sau khi dựng. Theo các tập cũ: `timeline.json`, `vn_jobs.json`, `eps.gen.ts`; file `.wav` và `.mp4` bị bỏ qua.
17. **Đoạn cuối bị vội** (người dùng phản hồi sau bản đầu): máy kiểm tra vẫn báo ĐẠT, và ảnh xem trước từng câu không cho thấy nhịp nhanh hay chậm. Hướng dẫn chưa có số tối thiểu cho các nhịp mở quà, chuông reo, khoảng nghỉ trước câu chốt. Đã giãn đoạn cuối, video từ 32,4 lên 38 giây.
