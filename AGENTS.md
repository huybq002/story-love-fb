# Dựng video Bo và Mít: hướng dẫn cho mọi trợ lý AI

Dành cho bất kỳ AI nào (Codex, Cursor, Gemini, Claude...). Trả lời người dùng bằng **tiếng Việt, ngắn, lời thường**.

Repo làm video hoạt hình về đôi vợ chồng rái cá: tập ngắn dọc 9:16 (dưới 45 giây) và phim dài 16:9 nhiều tập. Hình vẽ bằng code (Remotion), giọng VieNeu chạy trên máy, nhạc và tiếng động tự tổng hợp. Không cần khóa API.

## 0. Trước tiên: đúng nhánh
Nhánh `main` có bản dựng được (gộp ngày 29/12/2026). Việc đang làm dở có thể còn nằm ở nhánh khác, ví dụ `claude/...`: xem `git log --all` trước khi sửa.

## 1. Máy cần gì
| Thứ | Ghi chú |
|---|---|
| Linux hoặc macOS | Windows: dùng WSL. Mới chạy thử trên Linux |
| Node 18 trở lên, Python 3, ffmpeg | đã chạy với Node 22, Python 3.13, ffmpeg 6.1 |
| Mạng | lần đầu tải gói npm, pip, mô hình giọng (vài trăm MB) và trình duyệt ẩn của Remotion |

Bạn (AI) cần **chạy được lệnh** và **mở được ảnh**. Không mở được ảnh thì gửi ảnh trong `xem/` cho người dùng soi, đừng tự nói là đã kiểm. Bạn **không nghe được tiếng**: nói rõ và nhờ người dùng nghe.

Cài một lần:
```bash
bash tools/cai_dat.sh
```

## 2. Đọc theo thứ tự này
1. **`CLAUDE.md`**: quy trình bắt buộc và những điều người dùng đã chốt (nét vẽ, tay, không bàn chân, giọng, độ dài...). Tên file là Claude nhưng **áp dụng cho mọi AI**.
2. `HUONG-DAN-KICH-BAN.md`: cách viết, ví dụ dở và hay, bảng tự chấm.
3. `LUAT-VIET-THOAI-VIET-HOA.md` mục 1–5 (mục 6–7 cho phim dài).
4. `tap/_mau.py`: mẫu file dựng có chú giải.
5. `THU-VIEN.md` và các ảnh trong `thu-vien/`: bối cảnh, đạo cụ, biểu cảm, hành động có thật.
6. Theo việc đang làm: `.claude/skills/lam-tap-ngan/SKILL.md`, `lam-phim-dai/SKILL.md`, `dang-youtube/SKILL.md`. AI không có cơ chế "skill" thì đọc như tài liệu thường.

## 3. Làm một tập ngắn (tóm tắt, chi tiết ở `CLAUDE.md`)
| Bước | Việc | Lệnh |
|---|---|---|
| 1 | Xem 5 tập gần nhất để tránh lặp | `python3 tools/dung.py gan epNN` |
| 2 | Đưa 3 ý, **chờ người dùng chọn** | |
| 3 | Viết kịch bản chữ, soát, **chờ duyệt** | `python3 tools/dung.py soat KICH-BAN-TAP-NN.md` |
| 4 | Viết `tap/epNN.py`, ghi tập vào `tools/so_khung.json` | |
| 5 | Kiểm tới khi hết LỖI | `python3 tools/dung.py kiem epNN` |
| 6 | Mở **tất cả** ảnh `xem/epNN_*.jpg`, sửa, ít nhất 2 vòng | `python3 tools/dung.py xem epNN` |
| 7 | Sinh giọng rồi xuất video (lâu, nên chạy nền) | `python3 tools/dung.py giong epNN` rồi `python3 tools/dung.py xuat epNN` |

Video ra ở `remotion/out/epNN.mp4`. **Chưa duyệt kịch bản thì chưa dựng.**

## 4. Dựng lại tập đã có
File `.wav` và `.mp4` không nằm trong git. Từ máy mới:
```bash
python3 tools/dung.py giong ep48
```
```bash
python3 tools/dung.py xuat ep48
```
Giọng đọc lại có thể khác bản cũ chút, mốc thời gian đổi theo. Đừng chạy lại cho tập đã đăng nếu người dùng không yêu cầu.

## 5. Phim dài
Đọc skill `lam-phim-dai`, `STORYBOARD-NHA-RAI-CA-MUA-1.md`, rồi chạy `python3 tools/dung.py mach filmN`. Tập 1 đã đăng: không sửa.

## 6. Thêm bối cảnh, đạo cụ (chỗ hay sai)
- Mỗi đợt một file, mẫu `remotion/src/BoiCanh48.tsx`: export bối cảnh, đạo cụ, danh sách vẽ sau lưng (`SAU`), danh sách vẽ theo đầu (`DAU`).
- Đăng ký ở `remotion/src/BoiCanh.tsx` (bối cảnh, đạo cụ, `SAU`) và `remotion/src/Video.tsx` (`DAU`).
- Ghi vào `tools/thu_vien.json`: `boi_canh` là `"tên": "mô tả"`; `dao_cu` là `"tên": ["mẫu regex của tham số", "mô tả"]`; `anh_mau` là `"tên": ["bối cảnh nền", ["tham số"]]`. Rồi `python3 tools/dung.py thuvien` và mở ảnh.
- Tay cầm đồ `do=["tay:bo:trái/phải"]`: `dx,dy` tính từ tâm nhân vật và **được nhân với tỉ lệ** của nhân vật. Muốn tay tới điểm `(x, y)` thì `dx = (x - tâm_x) / tỉ_lệ`, `dy` tương tự.
- Giấy, pháo, đồ bay đặt trong `SAU` để không che mặt.

## 7. Bản đồ file
| Chỗ | Là gì |
|---|---|
| `tap/` | mỗi tập ngắn mới một file |
| `episodes.py`, `films.py`, `phim/` | tập cũ và phim dài (không sửa `episodes.py`) |
| `kit.py` | bộ viết kịch bản |
| `gen.py`, `music.py`, `vn_tts.py` | giọng, nhạc, tiếng động |
| `tools/` | cài đặt, kiểm, xem trước, xuất |
| `remotion/src/` | hình |
| `KICH-BAN-TAP-*.md`, `PHIM-DAI-*.md` | kịch bản chữ |
| `DANG-YOUTUBE-*.md` | bài đăng |

**Đừng học theo** (lịch sử, cách viết cũ): `REVIEW.md` (nói về bản edge-tts cũ), `KICH-BAN-TAP-7-11*`, `12-16`, `17-21`, `PHIM-DAI-RA-SOAT*`. Mẫu tốt: `KICH-BAN-TAP-29-32.md` (cách trình bày).

## 8. Đang làm tới đâu (cập nhật 29/12/2026)
- Tập ngắn: tập 48 "Vợ thề hết dỗi" đã dựng, chờ người dùng xem. Tập 49–52 có kịch bản trong `KICH-BAN-TAP-48-52.md`, **chưa được duyệt**.
- Phim dài: tập 1–5 đã xong. Tập 6 chưa có cốt truyện được duyệt.
- Bài đăng: mới có cho tập 17–22, 38–42 và phim dài tập 4.

Làm xong việc gì đổi trạng thái thì sửa lại mục này.

## 9. Git
Commit kịch bản, `tap/`, code, `remotion/public/epNN/*.json`, `remotion/src/eps.gen.ts`. Không commit `.wav`, `.mp4`. Không tự đăng video lên kênh nào.
