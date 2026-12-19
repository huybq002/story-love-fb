# Kịch bản 6 tập (Bo = chồng rái cá nâu, Mít = vợ rái cá tím)

## Vì sao viết lại
Bản trước: cả 6 tập cùng một khuôn A→E (vợ hỏi, chồng "Ừ", vợ hét chữ hoa, chồng hoảng xin lỗi, vợ thắng, chồng "Dạ." buồn), cùng 5 kiểu máy, cùng nhạc kèn buồn, cùng mẹo thẻ số. Chỉ đổi đồ vật.

Quy tắc mới: **mỗi tập một định dạng riêng**, số cảnh khác nhau, ai thắng/ai thua khác nhau, kiểu máy và kết khác nhau. Không tập nào được lặp lại định dạng, bối cảnh hay cú chốt của tập khác.

| Tập | Định dạng | Ai chủ động | Cái kết | Số cảnh |
|---|---|---|---|---|
| 1. Đoán ý vợ | Game show: đồng hồ đếm ngược, khán giả, giải thưởng | Chồng thắng bằng mưu | Cụt, vợ ra câu hỏi tiếp, chồng muốn đổi kênh | 5 |
| 2. Anh đang ở đâu | Cuộc gọi, màn hình chia đôi: vợ ở nhà, chồng ở công ty | Chồng nói dối, vợ đã đứng dưới sảnh | Ấm: vợ ngồi chờ chồng làm xong | 5 |
| 3. Đóng đinh | Hài hình thể, gần như không thoại, đếm "Lần 1, 2, 3" | Chồng chủ động, vợ bình tĩnh | Vợ đã dán móc sẵn, nhà ngập nước | 5 |
| 4. Ngày kỷ niệm | Trinh thám: độc thoại nội tâm, bảng manh mối, lịch | Chồng đoán, vợ cũng quên | Ấm: hai người cùng quên, ăn mì gói mừng | 6 |
| 5. Nửa đêm | Điệp viên: thì thầm, lén lút, mỗi người đi một hướng | Cả hai cùng lén | Ấm: chia đôi miếng pizza cuối | 5 |
| 6. Anh có yêu em không | Dựng phim nhiều mốc giờ trong ngày, rồi đảo vai | Vợ hỏi 4 lần, cuối cùng chồng bị hỏi lại | Ấm: chồng hiểu cảm giác của vợ | 6 |

## Kỹ thuật dựng
- Mỗi cảnh tự khai báo khung hình ở dòng đầu của cảnh trong `episodes.py`: `set` (bối cảnh), `cam` (still, drift, push, slam, pull, panL, panR, shake, hand), `h`/`w` (vị trí nhân vật, có thể di chuyển trong cảnh), `card` (thẻ mốc giờ), `tr` (cắt, flash, fade, wipe), `dim`, `pop`...
- Cảnh chia đôi: `set=[trên, dưới]`. Cảnh không nhân vật: bỏ `h`/`w`. Dòng câm: `Z(...)`.
- Âm thanh theo từng dòng (`sfx=[("hit", 0.0)]`), nền theo cảnh (`AMB`), nhạc kết theo tập (`OUTRO`). Không còn âm thanh mặc định theo bố cục.
- Giọng: thì thầm, độc thoại, giọng ngủ, giọng dẫn chương trình, giọng qua điện thoại.

## Bối cảnh (set) không lặp giữa các tập
Vẽ trong `remotion/src/Sets.tsx`:
- Tập 1: gameshow, quizclose, audience, confetti, question2
- Tập 2: home_nightP, office_deskP (chia đôi), lobby, corridor_door, office_night
- Tập 3: paintwall, pipe_burst, blackout, finalhook
- Tập 4: nook, corkboard, calpages, candle
- Tập 5: hall_night, kitchen_dark, fridge_glow, fridge_inside, floorshare
- Tập 6: kitchen_am, ride, bath, bed3am, tvcorner

Trong cùng một tập được quay lại một địa điểm (ví dụ tập 4 ngồi bàn ăn sáng 3 lần) nhưng khác góc máy và khác diễn biến.

## Rà soát trước khi gửi
1. Xem khung hình giữa mỗi cảnh: bố cục, đè chữ, nhân vật bị cắt.
2. Không hai tập nào cùng định dạng, cùng cái kết, cùng kiểu mở.
3. Mỗi sự kiện hình khớp tiếng của nó.

## Nhạc nền (music.py — tổng hợp bằng numpy, mỗi tập một bài riêng)

| Tập | Nhịp / giọng | Phong cách | Nhạc cụ |
|---|---|---|---|
| 1 Đoán ý vợ | 128 bpm, C trưởng | Game show; cảnh quiz căng thẳng; kết bằng "wah" trombone | brass, marimba |
| 2 Anh đang ở đâu | 80 bpm, F, swing | Lo-fi jazz; cảnh cuối dịu lại | epiano, vibes |
| 3 Đóng đinh | 112 bpm, A thứ | Pizzicato rón rén → C trưởng vui | pluck, woodblock |
| 4 Ngày kỷ niệm | 88 bpm, D thứ | Noir trinh thám → F trưởng ngọt | vibes, bass |
| 5 Nửa đêm | 100 bpm, E thứ | Gián điệp lén lút → G trưởng êm | pizzicato, tick |
| 6 Anh có yêu em không | 96 bpm, G trưởng | Ukulele tươi; ru bằng hộp nhạc lúc 3h sáng | uke, music box |

Nhạc tự hạ âm (ducking) khi có giọng nói. Vật thể được vẽ lại chi tiết: xe máy, xe tải, cúp, pizza, hộp đồ nghề + búa, mì ly, bắp rang, chảo trứng, thang máy.

## Giọng cảm xúc (tham số `mood=` trên mỗi câu thoại, xử lý trong gen.py)
nung (nũng nịu: chậm, cao, nhún nhảy, lên giọng cuối) · gian (tức: nhanh, to, gắt) · don (dỗi: chậm, xuống giọng) · nghi (nghi ngờ: lên giọng) · hoang (hoảng: nhanh, cao, run) · diu (dịu dàng) · vui · lanh (lạnh lùng) · buon (buồn).
Mỗi mood đổi tốc độ/cao độ/âm lượng của edge-tts, rồi uốn ngữ điệu, rung giọng, làm gắt hoặc làm mềm bằng DSP.

## Giọng VieNeu (đã chốt cho cả 6 tập)
`VN_PY=<python-trong-venv-co-vieneu> python3 gen.py` (mặc định VieNeu; `TTS=edge` để dùng edge-tts cũ). Giọng: vợ = Trúc Ly, chồng = Hải Đăng (VieNeu v3 Turbo, ONNX/CPU, `pip install vieneu "tokenizers<0.23"`). Cảm xúc chỉ dùng cue gốc của VieNeu ([cười] [thở dài] [hắng giọng], ánh xạ từ `mood` trong gen.py `VN_CUE`); không áp DSP/tốc độ/cao độ tự chế.

## Tập 7–11 (đã dựng theo KICH-BAN-TAP-7-11.md)
7 Bản tin (đoạn tin + máy giặt) · 8 Phiên tòa (thẩm phán, tháp chén, bồn rửa) · 9 Phim câm đen trắng (hạt nhiễu, không thoại, chữ intertitle; kết thúc "Em có dù từ sáng") · 10 Trong xe + GPS (giọng thứ ba `who="g"` = Mai Anh) · 11 Kinh dị nhại (bóng gián, dép bay).

## Bản 2 của tập 7–11 (dài ~30s, hook + giữ chân gọn)
Mỗi tập có chữ hook trên đầu khung 2 giây đầu (`hook=` trên dòng đầu), nhịp im tình tứ (trái tim `pop=["♥",...]`, nhân vật xích lại gần), cú đảo chiều ở cuối và khung câu hỏi bình luận (`endq=` trên dòng cuối). Không dùng thanh tiến độ và "chát" ở mỗi lần cắt.


## PHIM DÀI 16:9 (NHÀ RÁI CÁ)
- Kịch bản: `films.py` (FILMS["film1"]), cảnh: `remotion/src/FilmSets.tsx`, engine: `remotion/src/Film.tsx` (composition `Film1`, 1920x1080), trang phục/phụ kiện: `remotion/src/Costumes.tsx`, bản mô tả: `PHIM-DAI-NHA-RAI-CA-TAP-1-BAN-DUNG.md`.
- Sinh âm thanh: `VN_PY=... python3 gen.py film1`, render: `npx remotion render src/index.ts Film1 out/film1.mp4`.
- Mỗi cảnh khai báo ở dòng đầu: set, cam, cast={tên:[x,y,scale]}, cos={tên:trang phục}, emo, anim, card, title, arr, cont. Shorts 9:16 giữ nguyên.

## Âm thanh (v5)
- Mọi SFX qua `post()` trong gen.py: lọc thông thấp theo từng loại, fade vào/ra, chuẩn hóa đỉnh; ambience qua `amb_soft()`. Nguyên nhân tiếng chói ở 3:16 là SFX "water" (nhiễu trắng) trong cảnh dọn bát.
- Công cụ tham khảo để nâng cấp sau: ACE-Step 1.5 (nhạc nền, MIT), YuE (Apache 2.0), Stable Audio Open (SFX, giấy phép phi thương mại), pyfxr/jsfxr (bleep kiểu game, không hợp phim này).

## Luật viết thoại
Mọi kịch bản mới phải theo `LUAT-VIET-THOAI-VIET-HOA.md`: xưng hô thân mật, trợ từ nũng (nha, nè, hông), thành ngữ/ẩn dụ mỗi cảnh, tiếng lóng vừa phải, giọng vùng miền nhất quán, lượt thoại ngắn.
