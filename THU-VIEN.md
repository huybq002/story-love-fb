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
| `quanCaPhe` | quán cà phê, bảng menu, mặt bàn gỗ |
| `banCong` | ban công đêm nhìn ra thành phố, trăng, lan can |
| `cauAo` | cầu gỗ bên ao sen ban ngày |
| `phongNoel` | phòng khách đêm Noel: cây thông, đèn dây, cửa sổ tuyết; hợp với quaBo, quaTo |
| `choLam` | chỗ làm, cửa sổ mưa, đồng hồ, mặt bàn; hợp với goiVo, tin (chỉ một người ở TRAI) |
| `phongMit` | phòng ngủ trời mưa: cửa bên TRÁI, giường bên PHẢI (Mít nằm ở y=930), chăn vẽ sẵn |
| `duongMua` | đường phố trời mưa, chớp; hợp với capDau, depBay (người đứng giữa) |
| `aoChieu` | cầu ao lúc hoàng hôn |
| `aoToi` | cầu ao ban đêm, trăng, đom đóm |
| `boTre` | cầu ao nhìn ngược vô bờ: nhà tranh, bụi tre |
| `hemDem` | hẻm đêm, thùng rác bên PHẢI, đèn đường; một người ở TRAI |
| `sanThuong` | sân thượng đêm: bồn nước, dây phơi, lan can thấp |
| `cuaKinh` | quán cà phê nhìn ra cửa kính, xe chạy ngoài đường |
| `quayCaPhe` | quầy tính tiền quán cà phê, máy pha |
| `choTet` | sạp quần áo chợ Tết, một người đứng giữa |
| `tiemBanh` | tiệm bánh kem, tủ kính bên PHẢI; một người ở TRAI |
| `gocSofa` | phòng khách sofa cam, cửa sổ nắng, thảm |
| `nhaKho` | nhà kho, kệ thùng giấy, bóng đèn đung đưa |
| `bepTet` | bếp ngày Tết, tủ lạnh đóng bên TRÁI trùng chỗ đạo cụ tuLanh |
| `hienTet` | hiên nhà ngày Tết lúc chiều, lồng đèn, chậu hoa, có mặt bàn |
| `phongDon` | phòng đón Tết: câu đối, lồng đèn, cửa sổ nắng, mặt bàn |
| `nhaMai` | góc nhà sáng, kệ, mặt bàn; chừa bên phải cho đạo cụ mai |
| `phoDem` | phố ăn đêm chạy vèo sau lưng (đi với xeMay) |
| `phoBunBo` | xe trờ tới quán BÚN BÒ rồi thắng lại (1 giây) |
| `phoComTam` | xe trờ tới quán CƠM TẤM rồi thắng lại (1 giây) |
| `phoVang` | đường khuya vắng, cửa cuốn đóng, đứng yên |
| `phoVangDi` | như phoVang nhưng trôi chậm (dắt xe) |
| `xeHuTieu` | xe hủ tiếu gõ lề đường, mặt bàn inox |
| `giuongSang` | giường nhìn từ cuối giường, đèn sáng; hai người ở [330,930] và [750,930], kèm goiKe và chanGiuong |
| `giuongToi` | như giuongSang lúc tắt đèn (kèm bongToi) |
| `mongPho` | giấc mơ hai tô phở có cánh bên TRÁI, một người ở PHAI trên mây |
| `gocCongTac` | góc phòng ngủ có công tắc to, cái gối dưới sàn; một người ở PHAI |
| `phongDem` | phòng ngủ tối nhìn rộng: giường bên TRÁI (người nằm ở [270,930]), lối đi bên PHẢI (kèm ghe, bongToi) |
| `gocTrangDiem` | góc trang điểm gương đèn bên PHẢI, cửa bên trái (kèm dongHoTreo) |
| `thiepCuoi` | cận tấm thiệp TIỆC CƯỚI 8 GIỜ, không có nhân vật |
| `tiecTan` | sảnh cưới đã dọn, ghế chồng, bảng TIỆC TÀN |
| `cuaNha` | cửa nhà mở ra trời tối, móc áo, kệ giày |
| `banLamViec` | bàn làm việc ở nhà: tủ hộc kéo bên TRÁI, máy tính bên PHẢI |
| `gocTu` | góc tủ nhìn gần: ghế bên TRÁI, mặt tủ bên PHẢI |
| `gocTuChieu` | cái tủ nằm giữa, nắng chiều |
| `banMay` | phía bàn của Mít, kệ sách, cửa sổ chiều (kèm baLy, lapTop) |

Các bối cảnh cũ trong `Sets.tsx`, `SetsNew.tsx` chưa căn cho bố cục mới, tránh dùng.

## Đạo cụ (`do=["ten:thamso"]`)
| Tên | Tham số và ý nghĩa |
|---|---|
| `goiVo` | điện thoại to bên PHẢI đang gọi VỢ YÊU; số = cuộc gọi nhỡ |
| `tin` | khung chat to bên PHẢI với các tin Bo gửi (tập 23); ! = tin cuối bật lên |
| `racThung` | bịch rác bay vô thùng (chỉ dùng với nền hemDem) |
| `khoKho` | chữ Z bay lên từ người bên PHẢI đang ngủ |
| `dtIm` | điện thoại im lặng trên chăn, sáng liên tục |
| `cuaMo` | cửa bên TRÁI mở ra trời mưa (vẽ sau lưng) |
| `capDau` | cặp đội đầu che mưa, người ở giữa |
| `depBay` | một chiếc dép văng khỏi chân người ở giữa |
| `depMot` | người ở TRAI chỉ còn một chiếc dép |
| `uot` | giọt nước nhỏ quanh người ở TRAI |
| `dtMit` | điện thoại Mít cầm đọc tin; ! = rung |
| `roDo` | rổ đồ dơ giữa khung có chiếc vớ xanh lòi tờ 500 |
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
| `dongHo` | đồng hồ đếm ngược giữa khung; t = đẩy lên cao |
| `soNo` | cuộn giấy nợ; cuon = còn cuộn, ! = đang lăn dài |
| `bichRac` | bịch rác bên TRÁI; di = xách chạy |
| `phaoHoa` | pháo hoa (vẽ sau lưng) |
| `chanBo` | chăn mỏng phủ người bên TRÁI |
| `haiDt` | hai điện thoại úp trên bàn |
| `mayTayMit` | máy Bo trong tay Mít |
| `viTien` | Mít thò tay kéo ví của Bo về (kèm tay:mit:an/-) |
| `khoaMay` | khung màn hình khóa phủ lên ảnh toàn khung |
| `chenBan` | chồng chén giữa hai người |
| `diaXoai` | dĩa xoài; can = đã mất một miếng |
| `tatNuoc` | nước tạt sang người bên TRÁI |
| `khanTrum` | khăn trùm đầu người bên TRÁI |
| `khanDoi` | một khăn phủ hai đầu sát nhau |
| `matXau` | lè lưỡi làm mặt xấu (người bên TRÁI; kèm tay:bo kéo má) |
| `lyTra` | ly trà sữa to ở các chỗ giấu |
| `hutLoRa` | ống hút thò ra cổ áo người bên PHẢI |
| `goiOm` | gối ôm; nhac = nhấc lên đập bụi |
| `thungDo` | thùng đồ bỏ |
| `choiQuet` | cây chổi |
| `tuLanh` | tủ lạnh bên TRÁI, lấy ra ly có giấy (vẽ sau lưng) |
| `toGiay` | cận tờ giấy dán trên ly |
| `giayTran` | tờ giấy dán trán người bên TRÁI |
| `bungTron` | bụng tròn vo (người bên PHẢI) |
| `haiLy` | hai ly trà sữa; hut = chìa ống hút sang TRÁI |
| `mai` | chậu mai bên phải, 0 tươi đến 3 khô queo (vẽ sau lưng); ! = lá rớt |
| `lichTrong` | tờ lịch tháng Chạp trống trơn |
| `aoVang` | áo vàng |
| `banhKem` | bánh kem MỪNG NGÀY MAI, có tay Bo đỡ (kèm tay:bo:-/an); che = hai tay đưa lên che mặt (tay:bo:an/an) |
| `dtGame` | điện thoại chơi game của người bên TRÁI |
| `lyLung` | ly trà sữa giấu sau lưng người bên PHẢI (vẽ sau lưng) |
| `hatXi` | chữ HẮT XÌ cạnh người bên TRÁI |
| `omCo` | tay Mít ôm cổ Bo khi được cõng |
| `tay` | tay đưa ra cầm đồ: tay:<bo|mit>:<tay trái>/<tay phải>; dx,dy tính từ tâm người đó (cằm ~y170, mặt bàn ~y360), ~ = cử động, - để tay buông, an = giấu |
| `chanDoi` | một chăn đắp chung cả hai (đặt hai người gần nhau: [350,890] và [690,890]) |
| `nuoc` | hai ly nước trên bàn; uong = Bo cầm ly lên hút (kèm tay:bo:10,300/82,292) |
| `khanLau` | khăn lau đầu người bên trái (khanLau@bo, kèm tay:mit để có tay lau) |
| `gio` | giỏ đi chợ của người bên phải (gio@mit, kèm tay:mit:-/146,317) |
| `xoaiAn` | miếng xoài đưa lên miệng Mít (kèm xoaiAn@mit và tay:mit) |
| `xeMay` | xe máy đầu bên TRÁI che nửa dưới hai người; dung = đứng yên, khuc = khục khục, dat = dắt bộ |
| `nonBH` | mũ bảo hiểm (kèm @bo hoặc @mit) |
| `kimXang` | đồng hồ xăng tụt về hết |
| `otOt` | tiếng bụng kêu ỌT |
| `doiDua` | đôi đũa của Mít: lau, giơ lên dọa (kèm @mit và tay:mit) |
| `ongDua` | ống đũa trên bàn |
| `toHuTieu` | tô hủ tiếu bốc khói giữa bàn |
| `goiKe` | gối kê đầu: 2 = đủ, 1 = Bo đã ném gối (vẽ sau lưng) |
| `chanGiuong` | chăn chung trên giường, mép trên ở y; 'y,yCu' = kéo từ yCu tới y (985 tới mũi, 1110 tới cằm) |
| `goiNem` | gối bay trật công tắc (vẽ sau lưng) |
| `ghe` | ghế gỗ giữa lối đi; va = bị đụng (vẽ sau lưng) |
| `bongToi` | lớp tối phủ khung; soi = vệt đèn từ giường ra lối đi (phongDem), chan = đèn hắt trong chăn, tat = tối hẳn |
| `matCuoi` | mắt cười sáng trong tối (kèm @bo, @mit) |
| `heMat` | hé một mắt khi đang nhắm (kèm @bo) |
| `haMieng` | há miệng ngủ thiệt (kèm @bo) |
| `quangMat` | quầng mắt vì mệt (kèm @bo) |
| `dongHoTreo` | đồng hồ treo tường: 1800, hoặc 1800>1830 = kim quay vèo (vẽ sau lưng) |
| `loCuon` | lô cuốn tóc (kèm @mit) |
| `coMa` | cọ má Mít cầm (kèm @mit và tay:mit); khung = dừng tay |
| `bapRang` | tô bắp rang trong lòng (kèm @bo hoặc đặt người ở TRAI); an = có hạt bay lên miệng |
| `thiepLo` | góc thiệp cưới thò ra dưới tô bắp (kèm @bo) |
| `vunBap` | bắp rang dính đầy người (kèm @bo) |
| `baLy` | ba ly nguội dán giấy ghi giờ |
| `lapTop` | máy tính trước mặt Mít; gap! = đang gập lại |
| `keo` | cây kéo đỏ trên mặt tủ, hoặc trong tay phải Mít |
| `nonLa` | nón lá: treo trên móc, úp lên kéo, lật (trong tay trái Mít) |

## Biểu cảm (`bo="gian@nhau"`)
`thuong`, `ngay_tho`, `xin`, `cuoi`, `cuoi_ngai`, `hoang`, `ngo_ngac`, `quat`, `tinh_bo`, `nghi_ngo`, `gian`, `buon`, `khoc`, `ngu`. Hướng nhìn sau `@`: `nhau` (sang người kia), `do` (xuống đạo cụ giữa), `trai`, `phai`, `len`, `xuong`, `thang`.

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
