---
name: lam-phim-dai
description: Làm tập phim dài 16:9 (3-6 phút) thuộc series nhiều tập "Nhà Rái Cá", các tập nối nhau thành một câu chuyện - lên cốt truyện mùa, storyboard, kịch bản, dựng, kiểm tra liên kết giữa các tập. Dùng khi người dùng nói "làm tập 3 phim dài", "viết tiếp series", "kịch bản phim dài", "lên ý tưởng mùa 2", "tập sau nối tập trước", "sửa phim dài tập 2". Không dùng cho video ngắn dọc (dùng lam-tap-ngan).
---

# Làm phim dài nhiều tập

Một tập phim dài là **một chương**, không phải một chuyện riêng. Tập đứng riêng, bỏ đi mà mùa phim không thay đổi, là tập hỏng.

## Ba nơi giữ mạch truyện
| Nơi | Giữ gì |
|---|---|
| `STORYBOARD-NHA-RAI-CA-MUA-1.md` | Mục 1: chuyện **đã xảy ra** (không được mâu thuẫn). Mục 2: các mạch của mùa. Mục 3: ý tưởng từng tập |
| `phim/so_mach.json` | Sổ hạt giống: chi tiết gieo ở tập nào, câu trích nguyên văn, hạn phải trả. Máy đọc sổ này |
| `phim/filmN.py` | Phim thật của tập N (tập 1, 2 nằm trong `films.py`) |

Khi storyboard và phim đã dựng khác nhau, **phim đã dựng đúng**. Tập đã đăng thì không sửa phim, chỉ viết tập sau cho khớp.

## Các bước
**Máy mới:** `bash tools/cai_dat.sh`.

**1. Đọc mạch.** Đọc storyboard, `LUAT-VIET-THOAI-VIET-HOA.md`, lời thật của tập N-1, và:
```bash
python3 tools/dung.py mach film3
```
Lệnh in ra hạt giống nào **phải trả** ở tập này và hạt giống nào còn treo.

**2. Lên cốt truyện tập N và ý tưởng tập N+1 cùng lúc.** Gửi người dùng một bảng ngắn:
- Tập N mở bằng hậu quả nào của tập N-1.
- Chuỗi cảnh, nối nhau bằng **"vì vậy"** hoặc **"nhưng"**. Hai cảnh chỉ nối được bằng "rồi sau đó" thì bỏ một cảnh hoặc đổi thứ tự.
- Mạch chính tiến tới đâu, mạch phụ tiến tới đâu. Cuối tập có gì **không quay lại như cũ được**.
- Trả hạt giống nào, gieo hạt giống nào.
- Cảnh cuối gọi sang tập N+1 thế nào, và ý tưởng tập N+1 trong 3 dòng.

Người dùng chọn hoặc sửa. **Dừng chờ duyệt.** Duyệt xong ghi tập N+1 vào mục 3 của storyboard, dòng bắt đầu bằng `- **T4 "Tên tập":**`.

**3. Viết kịch bản chữ** vào `PHIM-DAI-NHA-RAI-CA-TAP-N.md` (mẫu trình bày: tập 2). Tự chấm theo bảng dưới, gửi duyệt. **Chưa duyệt thì chưa dựng.**

**4. Viết `phim/filmN.py`**, cách viết xem `phim/_mau.py`. Đồ nghề chung (câu thoại `C`, tay cầm, máy quay tự động) lấy từ `phim/_chung.py`, mẫu mới nhất là `phim/film5.py`. Tên bối cảnh, đạo cụ, trang phục có thật: `python3 tools/dung.py ten`. Ghi câu trích vào `phim/so_mach.json`: hạt giống tập này trả hoặc nhắc thì thêm vào `nhac`, hạt giống mới thì thêm dòng có `han`.

**5. Kiểm, xem, dựng:**
```bash
python3 tools/dung.py kiem film3
python3 tools/dung.py xem film3
python3 tools/dung.py giong film3
python3 tools/dung.py xuat film3
```
**Giọng (người dùng đã duyệt cách này ở tập 3):** cuối `phim/filmN.py` chép bảng `NHIP` và vòng lặp của `phim/film3.py`, chỉnh theo từng câu: nghỉ sau câu (cãi, chen lời: âm hoặc dưới 0.15; chuyện buồn: trên 0.8), âm lượng (thì thầm nhỏ, quát to), khoảng ngắt ở chỗ "...". `tools/dien.py` đọc mỗi câu nhiều lần rồi chọn bản hay nhất (cần `.venv-nghe`, `cai_dat.sh` cài sẵn). Không tự gắn `[thở dài]`, `[hắng giọng]`, `[cười]` theo tâm trạng: chỉ ghi `cue=` cho vài câu thật cần. Không chỉnh cao độ, tốc độ giọng. Sau `giong`, đọc `remotion/public/filmN/vn_bao_cao.json`, câu điểm thấp thì ghi phút cho người dùng nghe.

`kiem` phải hết LỖI. `xem`: mở **tất cả** ảnh `xem/film3_*.jpg`, ghi ô hỏng, sửa, xem lại ít nhất 2 vòng. `giong` và `xuat` lâu: chạy nền, đặt giới hạn 2 giờ (tập 5, 120 câu: `giong` hơn 1 giờ, `xuat` 13 phút). `giong` bị ngắt giữa chừng thì xóa `remotion/public/filmN/vn_*.wav` rồi chạy lại: bản đọc trong `.giong_tam/` được dùng tiếp.

**6. Sau khi người dùng chốt video:** ghi "chuyện đã xảy ra" của tập N vào mục 1 storyboard, dòng bắt đầu bằng `**Tập N "Tên tập"`. Ghi theo phim thật: ai biết gì, ai chưa biết gì, đồ vật nào đang ở đâu. Commit, push. File wav, mp4 không commit.

## Tự chấm kịch bản trước khi gửi
| Câu hỏi | Phải đạt |
|---|---|
| Người chưa xem tập trước có hiểu 20 giây đầu không? | Có một câu hoặc một hình nhắc lại, nằm trong lời cãi nhau, không kể tóm tắt |
| Mỗi cảnh: ai muốn gì, cái gì cản, cuối cảnh cái gì đổi? | Trả lời được cả ba; không thì bỏ cảnh |
| Nhân vật phụ có việc riêng không? | Mỗi người muốn một thứ của mình, không chỉ đứng nói đùa |
| Ai biết gì? | Kiểm từng người: không ai nói điều họ chưa biết, không ai ngạc nhiên về điều đã biết |
| Hạt giống được trả có bất ngờ không? | Nghĩa mới, không chỉ lặp lại câu cũ |
| Cảnh cuối | Mở ra câu hỏi mới, vẫn cho xem trọn chuyện của tập này |
| Tình cảm | Mít nũng ít nhất 3 lần, Bo đáp ngọt ít nhất 2 lần, một cảnh chậm và lặng |

## Con số
- 3 đến 7 phút. Mỗi cảnh dưới 45 giây. Người dùng thấy 14 cảnh là ít: chia mỗi đoạn truyện thành 2–5 cảnh quay (đổi nơi, đổi góc, cận cảnh món đồ), cả tập từ 24 cảnh quay trở lên. Ít nhất 8 nhịp chỉ diễn, không lời.
- Mỗi lượt khoảng 18 chữ trở xuống. Cứ 3–4 lượt có một câu đùa hoặc cú đảo.
- Ít nhất ba bối cảnh mới mỗi tập. Đồ cầm trên tay phải có tay thật: `PR(..., h="L"|"R"|"LR")`, chỉ vẽ tay thì `PR("tay", ...)`, mẫu `phim/film4.py`. Thêm vào `remotion/src/FilmSets.tsx` và danh sách `FSETS`; đạo cụ vào `FilmProps.tsx`; trang phục vào `Costumes.tsx`; giọng nhân vật mới vào `VN_VOICE` trong `gen.py` và màu phụ đề vào `SUB_COL` trong `Film.tsx`.

## Lỗi hình đã bị người dùng chê
Soi riêng các lỗi này trong ảnh xem trước: cột, bàn, quầy che mặt; người bị cắt ở mép khung; đồ cầm tay quá nhỏ; đồ vật thừa vô lý; trà sữa không có bàn; thẻ nơi chốn, chữ hook hoặc câu hỏi cuối đè lên biển hiệu; hai người chỉ đứng nói. Cuộc gọi và tin nhắn: hiện màn hình điện thoại (`scr`), xong mới quay về nhân vật.

## Mùa mới
Tập cuối mùa trả hết hạt giống mạch A–D. Trước khi viết tập đầu mùa sau: tạo `STORYBOARD-NHA-RAI-CA-MUA-2.md` theo đúng 4 mục của mùa 1 (đã xảy ra, bốn mạch có đầu và kết, kế hoạch từng tập, gag xuyên tập), gửi duyệt. Số tập đánh tiếp (`film7`, `film8`), sổ hạt giống dùng chung.

## Khi giao video
Nói: dài bao lâu, đã soi khung hình mấy vòng, âm lượng đo được, **chưa nghe tiếng**, câu nào cần người dùng nghe, và tập này trả gì, gieo gì. Hỏi trước khi viết bài đăng: tập 1 đã có bài đăng riêng, khung của `dang-youtube` dành cho Shorts.

## Diễn thử từng hành động (sau khi viết xong lời)
Áp dụng Bước 6 trong `HUONG-DAN-KICH-BAN.md` cho từng cảnh: thân ở đâu, tay làm gì, từ nhịp trước qua bằng cách nào, vì sao, người kia có thấy không. Thân người và đồ vật phải thật, tính tình thì cứ vô tư. Ghi kết quả vào kịch bản trước khi gửi duyệt.
