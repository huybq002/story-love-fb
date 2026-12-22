---
name: dang-youtube
description: Viết tài liệu đăng YouTube Shorts cho các tập Bo và Mít - tiêu đề, mô tả, hashtag, thẻ, bình luận ghim, khung ảnh bìa, lịch đăng. Dùng khi người dùng nói "viết bài đăng", "tiêu đề mô tả cho tập 22", "tài liệu đăng ytb", "tag và comment ghim". Chỉ soạn chữ, không tự đăng lên kênh.
---

# Tài liệu đăng YouTube

Kết quả: một file `DANG-YOUTUBE-TAP-<từ>-<đến>.md` ở gốc repo. Mẫu trình bày và cài đặt chung: `DANG-YOUTUBE-TAP-17-22.md`, giữ nguyên các đề mục để máy kiểm tra đọc được.

## Các bước
1. **Đọc lời thật của tập**, không viết theo trí nhớ. Lấy lời, mốc giây, hook và câu hỏi cuối:
   ```bash
   python3 .claude/skills/dang-youtube/scripts/loi_tap.py ep22
   ```
2. Viết từng tập theo khung dưới đây.
3. Kiểm tra, sửa tới khi đạt:
   ```bash
   python3 .claude/skills/dang-youtube/scripts/kiem_dang.py DANG-YOUTUBE-TAP-17-22.md
   ```
4. Commit, push, gửi file cho người dùng.

## Khung mỗi tập
| Phần | Cách viết |
|---|---|
| Tiêu đề | tối đa 70 ký tự. Nêu tình huống hoặc câu nói gây tò mò, **không lộ cú lật**. Tối đa 1 emoji. Khác chữ hook trên hình |
| Dự phòng | 2 tiêu đề theo góc khác: một câu thoại đắt, một góc cảm xúc |
| Mô tả | 2–3 câu: tình huống, rồi một câu hỏi hoặc lời rủ gửi cho ai đó. Không kể cái kết. Sau đó câu giới thiệu Bo và Mít, rồi 3 hashtag và `#shorts` |
| Thẻ | tổng dưới 480 ký tự: từ khóa của tập trước, từ khóa chung sau. Từ người Việt thật sự gõ tìm |
| Bình luận ghim | một câu hỏi ai cũng trả lời được trong 5 giây, khác câu hỏi cuối video |
| Khung ảnh bìa | mốc giây có thật và mô tả khung: mặt rõ, đang có chuyện |

| Dở | Hay |
|---|---|
| Tập 17: Mít ăn vụng trứng của Bo | Vợ chê 1 sao mà đĩa trứng hết sạch |
| Video hài vợ chồng cực vui 2026 | 37 độ mà chồng đòi trăn trối |

## Lịch đăng
Tập theo dịp lễ đăng trước ngày lễ 1–2 ngày. Các tập khác cách nhau khoảng 2 ngày. Bản ngắn và bản đầy đủ của cùng một tập cách nhau ít nhất 7 ngày. Chưa có số liệu kênh thì nói rõ giờ đăng chỉ là gợi ý.

## Giữ trung thực
- Không hứa lượt xem. Thẻ chỉ giúp ít.
- Mục đối tượng: nội dung hướng tới người lớn; giải thích rằng chọn "dành cho trẻ em" sẽ tắt bình luận.
- Tra từ khóa bằng vidIQ tốn credit của người dùng: hỏi trước.
- Không tự đăng, không đổi video đã đăng khi người dùng chưa yêu cầu.
