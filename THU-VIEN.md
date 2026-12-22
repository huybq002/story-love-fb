# Thư viện (tự sinh bằng `python3 tools/dung.py thuvien`, sửa mô tả ở `tools/thu_vien.json`)

Mở ảnh trong `thu-vien/` trước khi chọn: `boi-canh.jpg`, `dao-cu.jpg`, `bieu-cam.jpg`, `hanh-dong.jpg` (mỗi hành động 3 khung).

## Bối cảnh
| Tên | Mô tả |
|---|---|
| `sieuThi` | siêu thị, chai mắm và bảng giá bên trái, sàn trống cho xe đẩy (cart) |
| `quayTinh` | quầy tính tiền siêu thị, hợp với pile |
| `bepChieu` | bếp buổi tối, mặt bàn trống, hợp với pot |
| `bepSang0` | bếp sáng sớm, chảo khói, bảng chấm 0 sao |
| `bepSang1` | như bepSang0, bảng 1 sao |
| `phongToi` | phòng tối, đèn rọi kiểu hỏi cung, hợp với machine |
| `phongAm` | phòng ấm đèn vàng ban đêm |
| `phongMua` | sofa, cửa sổ mưa, thảm; hợp với album, camera |
| `phongNgu` | phòng ngủ ban ngày, giường bên TRÁI (người ở TRAI cần đạo cụ blanket) |
| `anhBien` | ảnh toàn khung: Mít đi biển (không có nhân vật khác) |
| `anhKem` | ảnh: Mít ăn kem |
| `anhNgu` | ảnh: Mít ngủ há miệng |
| `anhNgonTay` | ảnh: ngón tay Bo che ống kính |
| `anhNhoe` | ảnh nhòe: Mít ngã, Bo hoảng |
| `anhDan` | ảnh nhòe đã dán vào album |
| `nk37` | cận cảnh nhiệt kế 37.0 |
| `nk39` | cận cảnh nhiệt kế 39.0 đỏ rực |
| `quanCaPhe` | quán cà phê, bảng menu, mặt bàn gỗ (CHƯA dùng tập nào) |
| `banCong` | ban công đêm nhìn ra thành phố, trăng, lan can (CHƯA dùng tập nào) |
| `cauAo` | cầu gỗ bên ao sen ban ngày (CHƯA dùng tập nào) |
| `phongNoel` | phòng khách đêm Noel: cây thông, đèn dây, cửa sổ tuyết; hợp với quaBo, quaTo |

Các bối cảnh cũ trong `Sets.tsx`, `SetsNew.tsx` chưa căn cho bố cục mới, tránh dùng.

## Đạo cụ (`do=["ten:thamso"]`)
| Tên | Tham số và ý nghĩa |
|---|---|
| `cart` | xe đẩy với 0-3 mức hàng; dấu ! = nhóm hàng cuối đang rơi vào |
| `pile` | đống hàng cao ở quầy; pile:bow = thả thêm chiếc nơ đỏ |
| `pot` | nồi trên bàn; open = đang mở nắp; x = nắp đóng |
| `machine` | máy nói thật: off im, on kêu TÈ, ok đèn xanh, smoke kêu liên tục bốc khói |
| `album` | album mở trên thảm; flip = đang lật trang |
| `camera` | máy ảnh trên chân, đếm ngược từ số đã cho |
| `blanket` | chăn trên giường trái, mép trên ở y; 'y,yCu' = kéo từ yCu tới y (1090 ngang ngực, 1010 tới cổ, 930 che nửa mặt) |
| `table` | bàn nhỏ có ly trà nóng bên phải giường |
| `tra` | bàn có ly trà cắm nhiệt kế; out = đang rút nhiệt kế ra |
| `chao` | tô cháo nóng bên phải |
| `khan` | khăn đắp trán cho người ở TRAI |
| `ly` | ly nước nóng giữa bàn; 2 = hai ly; nguoi = không bốc khói |
| `hop` | hộp quà giữa bàn; mo! = nắp đang bật ra; mo = đã mở |
| `dienThoai` | điện thoại lớn giữa bàn; reo = rung và hiện RENG; chữ khác = hiện chữ đó (tối đa 8 ký tự) |
| `quaBo` | hộp quà nhỏ SAU LƯNG Bo (người ở TRAI): lo = ló một góc; day! = đẩy vào rồi lòi ra nhiều hơn |
| `quaTo` | hộp quà to SAU LƯNG Mít (người ở PHAI): no = ló một góc; roi! = bung ra to hơn người; lo = đang lộ |
| `quaNho` | hộp nhỏ trên bàn: ban! = Bo đặt ra; tang! = đẩy qua Mít, mở ra đôi vớ |
| `quaChan` | hộp to đẩy qua trước Bo, mở ra cái chăn |
| `chan` | chăn đắp hai người: keo! = phủ cho Mít rồi kéo sang Bo |

## Biểu cảm (`bo="gian@nhau"`)
`thuong`, `ngay_tho`, `xin`, `cuoi`, `cuoi_ngai`, `hoang`, `ngo_ngac`, `quat`, `tinh_bo`, `nghi_ngo`, `gian`, `buon`, `khoc`. Hướng nhìn sau `@`: `nhau` (sang người kia), `do` (xuống đạo cụ giữa), `trai`, `phai`, `len`, `xuong`, `thang`.

## Hành động (`lam_bo=`, `lam_mit=`)
| Tên | Ý nghĩa |
|---|---|
| `jump` | giật mình nhảy một cái |
| `spring` | bật dậy như lò xo |
| `hop` | nhún nhún vui |
| `nod` | gật gù, lắc lư |
| `lean` | ngả về phía người kia |
| `away` | quay đi, ngả ra ngoài |
| `sink` | xìu xuống |
| `no` | lắc người từ chối |
| `shiver` | run |
| `spin` | xoay một vòng |
| `fly` | ngã bay ngang |
| `walk` | bước tại chỗ |
| `sneak` | rón rén |
| `sleep` | ngủ gật |

## Máy quay (`may=`)
| Tên | Dùng khi |
|---|---|
| `still` | đứng yên |
| `drift` | tiến rất nhẹ |
| `push` | tiến dần, cho câu thoại |
| `slam` | tiến mạnh, cho cú sốc; chỉ dùng khi nhân vật nhỏ hoặc đứng gần giữa, vì dễ cắt đầu |
| `pull` | lùi ra, lộ bối cảnh |
| `panL` | lia trái |
| `panR` | lia phải |
| `shake` | rung mạnh, tối đa 1 giây |
| `hand` | rung tay nhẹ, cho lúc cuống |

## Tiếng động (`tieng=[("tick", 0.1)]`, số là giây tính từ đầu câu)
`tick` tích tắc im lặng, `freeze` đứng hình, `pop` tách nhẹ, `ding` đúng, vui, `sparkle` lấp lánh, `bonk` rơi cộp, `hit` va mạnh, `slap` lật giấy, vỗ, `boing` bật lò xo, `squeak` chít, dễ thương, `step` bước chân, `gasp` hít hơi, `whoosh` vút, `beep` tít điện tử, `te` máy kêu TÈ, `sneeze` hắt xì, `shutter` chụp ảnh, `crush` nhai rộp, `stamp` đóng dấu, `knock` gõ cửa, `ring` chuông, `ping` tin nhắn, `dish` chén đĩa, `water` nước chảy, `splash` bõm, `heart` tim đập, `creak` cọt kẹt, `snore` ngáy, `buzz` sai, `cash` máy tính tiền, `bell` chuông nhỏ, `whistle` huýt sáo, `sizzle` xèo xèo, `wind` gió, `thunder` sấm, `type` gõ phím, `cheer` reo hò, `power` tắt điện, `honk` còi xe, `gavel` búa tòa, `nav` báo dẫn đường, `wash` máy giặt

## Trang phục
Bo: home, pj, work. Mít: home, pj, dress, apron.

## Nhạc theo cảnh (`nhac=`) và tiếng nền (`am=`)
Nhạc: `len` rón rén hài, `nhe` hài không trống, `am` ấm áp, `lang` thưa và lắng, `im` không nhạc. Tiếng nền: `hum`, `rain`, `night`, `crowd`, `traffic`, `wash`, `car`.
