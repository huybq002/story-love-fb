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
