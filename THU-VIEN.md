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
| `dauHem` | đầu hẻm buổi sáng, nhà dân, bảng tên hẻm; xe vừa ra tới thì thắng lại |
| `oKhoa` | cận ổ khóa vàng và ba vòng xích trên cửa |
| `nhaSang` | mặt tiền nhà buổi sáng, cửa bên phải (860) mở |
| `duongBien` | đường ven biển, dừa và lan can chạy vùn vụt |
| `nhaTrua` | mặt tiền nhà nắng gắt, cửa bên phải mở |
| `nhaMo` | mặt tiền nhà nắng gắt, cửa ở giữa mở toang |
| `gocTuAo` | góc tủ áo, gương đứng bên phải, giấy gói đầy sàn |
| `tinDat` | cận 3 tin nhắn đặt hàng nhảy lên (không có người) |
| `ghiChuBo` | cận điện thoại: ghi chú Bo tự gõ (không có người) |
| `banTinh` | phòng khách có bàn gỗ, kệ, cửa sổ ngày |
| `hienCau` | hiên nhà ban ngày, lan can trắng, giữa để trống cho chậu cây |
| `sofaToi` | sofa buổi tối, bàn thấp phía trước để điện thoại |
| `meVui` | màn hình gọi video: mẹ cười |
| `meLo` | màn hình gọi video: mẹ lo |
| `meVa` | màn hình gọi video: mẹ cầm vá cười |
| `manToi` | màn hình tối thui, cuộc gọi vẫn chạy |
| `comToiQua` | bàn cơm đậy lồng bàn, đồng hồ 11 giờ, mưa đêm |
| `hienTre` | hiên nhà nắng sớm có giàn hoa |
| `hienMua` | hiên nhà lúc mưa ào xuống |
| `phongTru` | phòng khách lúc mưa, đèn ấm |
| `guongDem` | nhìn từ trong gương ban đêm, Bo ngủ phía sau bên trái |
| `giuongKhuya` | bên giường ban đêm, Bo nằm bên trái |
| `tiemToc` | tiệm hớt tóc: gương, cột đèn xoay, ghế da đỏ ở giữa |
| `bepLanh` | sofa hồng, phía sau là bếp trống trơn, nồi úp ngược |
| `phoChay` | phố ban ngày chạy ngang (người chạy sang phải) |
| `quanCom` | quán cơm tấm vỉa hè, quầy inox |
| `banQuan` | bàn nhựa vỉa hè chiều tà, đèn dây |
| `manChiHai` | cận điện thoại: chị Hai gọi |
| `banCom` | bàn cơm buổi tối dọn sẵn cá và rau, giữa để trống cho noiMo |
| `bepChieuNau` | bếp hồi chiều, giữa kệ để trống cho đạo cụ noi |
| `bepToiNau` | như bepChieuNau nhưng buổi tối |
| `xomTat` | cả xóm ban đêm, đèn tắt từng nhà (1,6 giây, không có người) |
| `banNen` | bàn cơm thắp nến lúc cúp điện, nồi cơm dán băng keo |
| `phongOn` | phòng ngủ khuya, đèn màu nhà bên nháy qua cửa sổ; người nằm ở [330,930] và [750,930] kèm goiKe, chanGiuong |
| `phongIm` | như phongOn lúc nhạc ngừng |
| `congKhuya` | cổng nhà bên ban đêm, cửa ở giữa là đạo cụ cuaBen; người đứng ở [250,890] |
| `congSang` | cổng nhà bên lúc trời sáng |
| `phongKara` | phòng karaoke: màn hình 12 ĐIỂM, quả cầu, hai thùng loa |
| `vuonHoa` | vườn hướng dương, bụi hoa bên TRÁI |
| `congVienChay` | công viên chạy vèo (người chạy sang phải) |
| `congVien` | công viên, xe kem bên TRÁI |
| `mepCau` | mép cầu ao buổi chiều, bên TRÁI là nước; Bo đứng [420,830] |
| `anhCuoi` | cận tấm hình Mít cười (không có nhân vật khác) |
| `phongSay` | phòng ngủ buổi tối, ngồi trên giường: Bo trước, Mít sau |
| `giuongMuoi` | phòng ngủ có đèn dây giật bên TRÁI; kèm menXanh (nằm) hoặc nemDung (đứng trên nệm) |
| `sofaKhuya` | sofa vàng ban đêm, đồng hồ |
| `trongTu` | trong tủ áo, kèm toi và matToi |
| `hienMung` | hiên khuya trăng sáng, chiếu trải sàn, kèm mung |
| `muoiNgu` | con muỗi ngủ một mình giữa giường (không có người) |
| `sanPhoi` | sân phơi đồ nắng sớm, kèm dayPhoi |
| `bepTrua` | bếp buổi trưa, tủ lạnh bên TRÁI che một phần Bo |
| `soHinh` | mắt Bo nhìn: hình Mít trong điện thoại cạnh Mít thật (không có nhân vật khác) |
| `hienNang` | hiên nhà, nắng trên vách bò từ vàng qua cam |
| `hienCam` | như hienNang, nắng đã cam |
| `guongTam` | nhìn từ trong gương phòng tắm |
| `giuongSang43` | giường buổi sáng nắng, mền hồng tim; kèm tuongGoi43, hai người ở [245,900] và [835,900] |
| `moMay` | giấc mơ mây hồng, có bàn mây phía trước |
| `moTrong` | giấc mơ mây hồng, không bàn |
| `bepSang43` | bàn bếp gạch xanh ngọc buổi sáng |
| `bepNangChieu` | như bepSang43 lúc nắng chiều |
| `sofaTrua` | sofa xanh rêu ban ngày, người ngồi |
| `sofaChieu` | như sofaTrua lúc nắng chiều |
| `themChieu` | thềm trước cửa nhà lúc chiều, cửa là đạo cụ cuaNha43 |
| `themToi` | như themChieu lúc tối |
| `hongNha` | hông nhà có cửa sổ ở giữa, bãi cỏ; kèm mongBo |
| `khachTrong` | phòng khách nhìn từ trong, cửa sổ bên trái (kèm boKet), chùm chìa khóa trên bàn |
| `khachLo` | như khachTrong khi cửa sổ đã mất khung |
| `chotCua` | cận tay Bo gạt chốt cửa, không có người |
| `haiKet` | hai cái đầu kẹt chung lỗ cửa sổ, nhìn từ trong, đã có sẵn hai người |
| `khachGon` | phòng khách gọn gàng, ghế ở giữa để máng áo |
| `bep45` | bếp gạch hồng treo xoong chảo |
| `gacMai` | gác mái có cửa tròn, nắng rọi bụi bay |
| `gacToi` | như gacMai lúc tối, kèm denCu và bongDoi |
| `khachNgap` | phòng khách ngập đồ tới cổ, thùng BỎ trống ở giữa |
| `congBo` | trước cổng buổi sáng, cây chổi trong thùng BỎ; người ở cửa sổ [510,790,.62] và [850,790,.62] |
| `xeHuTieu43` | xe hủ tiếu gõ ban đêm ở giữa, tay chủ xe khuấy nồi; người đứng hai bên [225,900,.8] và [860,900,.8] |
| `banNhua` | bàn nhựa đỏ cạnh xe hủ tiếu |
| `hemTrang` | đường hẻm trăng tròn, nền chạy qua phải |
| `bepMi` | bếp khuya đèn vàng ấm |
| `bacThem` | bậc thềm ban đêm, Mít ngó ra từ cửa sổ bên phải (đã vẽ sẵn) |
| `stMay` | sân thượng lúc trời mây, kèm dayDo và may |
| `stNang` | sân thượng nắng |
| `khachNang` | phòng khách cửa sổ lớn nắng chang chang |
| `sauCua` | sau cánh cửa sân thượng: trái là trong nhà, phải là trời |
| `vuonRau` | vườn rau chạy qua phải, luống khô thành luống xanh |
| `banCong48` | ban công đêm giao thừa có dây đèn, ghế dài gỗ |
| `banCong48no` | như banCong48 lúc pháo hoa nổ |
| `phong48sang` | phòng ngủ sáng bảnh, cửa sổ ở giữa hai người, giường bên phải |
| `phong48toi` | như phong48sang, kéo rèm tối om |
| `phong48rot` | như phong48sang khi rèm rớt, nắng ập vô |
| `phong48mat` | như phong48sang khi đã tháo rèm |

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
| `hanhLy` | chồng vali và nồi cơm trên yên; sau = lùi ra sau lưng Mít |
| `xeDau` | hành lý của xe đậu cỡ nhỏ (đi cùng xeTruoc) |
| `xeTruoc` | xe đậu cỡ nhỏ có phao vịt; người ngồi: Bo [160,967,0.66], Mít [585,967,0.68] |
| `phaoVit` | phao vịt: trên yên, gan = sát mặt Bo, dat300 = dưới đất |
| `chaiKem` | chai kem chống nắng trong tay trái Mít |
| `kemTrang` | kem trắng bóc cả mặt (đi theo đầu) |
| `dayRang` | dây ràng quanh eo hai đứa; ! = đang quấn |
| `xeXa` | xe chạy khuất dần về bên trái |
| `macGia` | mác giá 950K ló sau lưng Mít |
| `guongLung` | bóng lưng Mít và mác giá trong gương của gocTuAo |
| `hopAo` | hộp giấy hồng trong tay Mít; yen = nằm nguyên trên sàn khi Mít bước đi |
| `lapLanh` | sao lấp lánh quanh đầm |
| `dt` | điện thoại cầm tay; cao = Mít giơ ra xa |
| `dtTai` | điện thoại áp tai (đi theo đầu) |
| `mayTinh` | máy tính bấm số tràn màn hình, giữa bàn; xong = đã bấm xong, nằm yên trên bàn |
| `toTien` | tờ 50K trong tay phải Bo |
| `canCau` | chậu cây giấu cần câu; lo! = lòi ra |
| `canCauSau` | như canCau nhưng nằm sau nhân vật |
| `tuongGoi` | tường gối giữa sofa; bay! = gối văng tứ tung |
| `goiRai` | gối nằm la liệt, sau lưng |
| `goiRoi` | gối rớt trúng đầu (đi theo đầu) |
| `dtBan` | điện thoại dựng trên bàn thấp, lưng quay về người xem; reo có chữ MẸ GỌI |
| `matSung` | mắt sưng (đi theo đầu) |
| `chanKhuya` | chăn xanh cho giuongKhuya |
| `xuTay` | đồng xu rơi vào tay Bo, tay nắm lại |
| `lyXu` | ly đựng xu trên bàn nhỏ; 3-phai! = một đồng đang rớt; 4-keo! = kéo sang trái |
| `lyOm` | ly xu ôm trên tay Mít |
| `nhip` | nhíp kẹp sợi tóc bạc (Mít); bo = nhíp của Bo; nho = nhíp chạm đầu Bo rồi giật lên, giu = giữ trên cao (Mít [690,830,0.92], kèm tay:mit:an/-); tay = Bo cầm hờ bên hông (@bo) |
| `namToc` | nắm tóc nâu trong tay phía xa Bo |
| `soiToc` | Bo soi nắm tóc: 1 bạc 9 nâu, ở giữa |
| `tocBac` | một sợi tóc bạc trên đầu (đi theo đầu) |
| `noCam` | cái nơ cầm trong tay |
| `gheDau` | ghế đẩu dưới người ngồi |
| `doiGhe` | ghế đội đầu chạy mưa (đi theo đầu, mỗi đứa một cái) |
| `tocDo` | tóc nửa xù nửa láng (đi theo đầu Bo) |
| `tongDo` | tay thợ cầm tông-đơ thò vô |
| `khanBay` | khăn choàng bay sau lưng |
| `duaLeo` | dưa leo dán mặt (đi theo đầu) |
| `duaRoi` | lát dưa leo rớt xuống quầy |
| `hopCom` | hai hộp cơm trên quầy hoặc bàn |
| `hopTay` | hộp cơm ôm trên tay |
| `gapQua` | hai đứa gắp trứng và bì cho nhau |
| `tayOm` | tay Bo vòng sau lưng, đặt lên vai ngoài của Mít |
| `namSofa` | Mít nằm dài trên sofa (Mít ở [320,990,0.9], cần tay an) |
| `goiKeSofa` | gối kê đầu trên sofa (đi với namSofa) |
| `xeCho` | xe máy yên dài, vẽ trước người ngồi. Người lái PHẢI ở [420,887,0.78] (trên yên, sau tay lái), hai tay: tay:bo:-337,244,-220,330/-188,244,-20,330; người sau [885,…] hoặc sát lưng [735,…] |
| `doCho` | vali và nồi cơm cột giữa yên xeCho; sau = dời ra cuối yên |
| `vitCho` | phao vịt cột giữa yên xeCho; chom = xe thắng gấp, vịt chồm sát mặt Bo; dat = đặt xuống đất; nha = bị bỏ quên trước thềm (cảnh xe đi xa) |
| `dayCho` | dây ràng quấn eo hai đứa ngồi xeCho (Bo 420, Mít 735) |
| `goiKet` | gối xanh mắc trên cây màn cửa, ngay trên đầu Bo; ! = vừa văng tới |
| `noi` | nồi cơm điện trên kệ, nút ở (570,1187); bat! = vừa bấm, đèn sáng; tat! = vừa bấm, đèn tắt |
| `noiMo` | nồi mở nắp, gạo còn sống, trên bàn |
| `napNoi` | nắp nồi trong tay phải Mít (@mit) |
| `chenDua` | chén không và đôi đũa Bo cầm (@bo) |
| `otOt2` | chữ ỌT ỌT hai bụng réo |
| `gapCa` | hai đôi đũa gắp cá |
| `toi` | lớp tối phủ khung; viết trước matToi |
| `matToi` | hai con mắt sáng trong tối (theo đầu) |
| `khungTuong` | khung hình trên tường: rung theo nhạc, rớt |
| `goiBit` | hai cái gối bịt tai (theo đầu) |
| `notNhac` | nốt nhạc bay từ cửa sổ |
| `loaVong` | tiếng loa vọng qua cửa sổ |
| `nutMen` | nút thắt áo choàng mền (@bo, đi với capeH) |
| `gKep` | gối ôm kẹp tay trái Mít (@mit); dung = dựng cạnh loa |
| `cuaBen` | cửa nhà bên; mo = ánh đèn màu; bang = treo bảng CHO TUI NGỦ |
| `anhMau` | ánh đèn màu hắt lên người đứng trái |
| `denXom` | cửa sổ cả xóm bật đèn lần lượt |
| `mic` | mic: chung = hai đứa giành ở giữa; bo, keu = tay Bo (@bo) |
| `ong` | ong: một con trên đầu (@bo), cả bầy vọt ra, rượt theo |
| `buiHoa` | hoa hướng dương che trước ngực Bo (@bo) |
| `kemUp` | cây kem úp ngược trên đầu |
| `nuocNho` | nước nhỏ giọt từ đầu |
| `dtChup` | điện thoại Bo giơ chụp (@bo, tay:bo:-/210,215) |
| `tayNoi` | cánh tay Bo giơ điện thoại khỏi mặt nước (mepCau); yen = đã nhô lên |
| `khanDau` | khăn lông lau đầu Bo (@bo) |
| `khanOm` | khăn trùm hai đứa (Bo [430,1000,.9], Mít [690,820,.92]) |
| `dtNem` | điện thoại nằm trên nệm |
| `muoi` | con muỗi: x_y = lơ lửng, x_y_x2_y2! = bay |
| `muoiDau` | muỗi đậu trán, mũi, hoặc núp sau nơ (theo đầu) |
| `voVe` | chữ VO VE |
| `nemDung` | nệm khi hai đứa đứng trên giường |
| `menXanh` | mền xanh, mép trên_mép dưới |
| `depBo` | chiếc dép Bo cầm (@bo) |
| `muiDo` | mũi đỏ (theo đầu) |
| `saoDanh` | sao xoay trên đầu |
| `hoiThoi` | hơi thổi từ Bo qua Mít |
| `matNho` | hai con mắt nhỏ xíu mở ra giữa tối; mo = đã mở |
| `mung` | cái mùng |
| `kepDo` | kẹp đồ đỏ trên tai (theo đầu) |
| `dayPhoi` | dây phơi ngang ngực; roi = khăn giữa rớt |
| `thotRau` | thớt, cà rốt, dao Mít xắt (@mit) |
| `gheCon` | hai ghế con |
| `banChai` | bàn chải và bọt (@bo) |
| `khanChe` | khăn che mặt chừa hai mắt (theo đầu) |
| `roKhan` | rổ đồ: bo! = bỏ điện thoại vô rồi đậy khăn |
| `tocRoi` | mấy cọng tóc dựng (theo đầu) |
| `dtRoi` | điện thoại trên tay Bo lúc rớt xuống ao, vẽ sau mép cầu (@bo) |
| `taySofa` | hai tay ghế sofaKhuya, viết sau menXanh |
| `notRuoi` | nốt ruồi trên má Mít (theo đầu) |
| `dua43` | đôi đũa Mít cầm tay trái (@mit) |
| `to` | tô hủ tiếu, x y là đáy tô |
| `toHupBo` | tô kề dưới cằm Bo, vơi dần (@bo) |
| `toHupMit` | tô kề dưới cằm Mít (@mit) |
| `toOmBo` | tô Bo ôm trước bụng (@bo) |
| `toOmMit` | tô Mít ôm trước bụng (@mit) |
| `tuongGoi43` | tường gối giữa hai người |
| `boc` | bốc khói giận trên đầu (theo đầu) |
| `mayDau` | đám mây hồng trên đầu, dấu hiệu người trong mơ (theo đầu) |
| `boMo` | ông Bo trong mơ, ôm tô |
| `gOm` | gối Bo cầm, đập lên đầu người bên phải (@bo) |
| `gLong` | gối Bo ôm trong lòng (@bo) |
| `muiThom` | khói thơm lượn qua mặt Mít |
| `ngay` | chữ Z bay lên khi ngủ (theo đầu) |
| `duaDut` | đôi đũa gắp mì đút cho Bo từ bên phải |
| `bongMo` | bong bóng mơ có ông Bo mơ ôm tô không |
| `cuaNha43` | cửa nhà mình ở giữa, sau lưng |
| `rauCa` | bó rau và con cá Bo ôm (@bo) |
| `gioCho` | giỏ đi chợ Mít xách bên phải (@mit) |
| `gioDoc` | dốc ngược giỏ, đồ rơi xuống thềm |
| `doCho43` | đồ chợ nằm trên thềm |
| `mongBo` | Bo kẹt cửa sổ nhìn từ ngoài: mông và đuôi |
| `saoTe` | sao xoay trên đầu (theo đầu) |
| `boKet` | đầu và hai tay Bo ló ra cửa sổ nhìn từ trong; _noi thì miệng máy |
| `khungDeo` | khung cửa sổ đeo ngang bụng (@bo) |
| `aoThung` | áo thủng ba lỗ |
| `thungBo` | thùng giấy chữ BỎ Bo ôm (@bo) hoặc đặt trên bàn |
| `choi` | cây chổi Mít cầm (@mit), hoặc đứng giữa lông hướng lên |
| `khanCot` | khăn cột đầu Mít (theo đầu) |
| `noiMop` | nồi móp Bo cầm (@bo) |
| `noiDoi` | nồi móp úp trên đầu (theo đầu) |
| `dieu` | con diều rách Bo cầm (@bo) |
| `duGay` | cái dù gãy Mít cầm (@mit) |
| `donDo` | đồ cũ chất cao sau lưng |
| `denCu` | cây đèn cũ dưới sàn |
| `bongDoi` | hai cái bóng trên vách xích lại gần |
| `haiNgon` | Bo giấu tay giơ hai ngón (@bo) |
| `duaBo` | đôi đũa Bo giơ (@bo) |
| `soiDai` | sợi hủ tiếu dài từ tô lên miệng Mít (@mit) |
| `bungTron43` | bụng Mít tròn vo sau khi ăn (@mit) |
| `bungXep` | bụng xẹp kêu ỌT ỌT (@bo) |
| `duaDai` | đôi đũa nối dài thò xuống tô |
| `may` | đám mây nhỏ có mặt; > là bay từ phải tới |
| `giotMui` | giọt mưa rớt trúng mũi (theo đầu) |
| `dayDo` | dây phơi phía sau |
| `omBo` | đống đồ Bo ôm (@bo) |
| `omMit` | đống đồ Mít ôm (@mit) |
| `dongDo` | đống đồ trên ghế dài trước mặt |
| `canCau43` | cần câu treo chiếc vớ sọc |
| `roRau` | rổ rau Mít ôm (@mit) |
| `gheNam` | hai ghế nằm sau lưng |
| `mepGhe` | mép ghế nằm phía trước |
| `coVo` | cọc treo chiếc vớ ở giữa |
| `toiTroi` | trời tối dần |
| `notHuyt` | nốt nhạc huýt sáo |
| `bayMay` | cả bầy mây kéo tới, con nhỏ ở giữa |
| `dh48` | đồng hồ treo nhỏ: dh48:x_y_2100 hoặc 2100>2105 (kim quay) |
| `nonTiec` | nón tiệc chóp nhọn (kèm @mit) |
| `kenThoi` | kèn giấy đang thổi từ miệng Bo (kèm @bo); ngam = ngậm |
| `kenTay` | kèn giấy cầm tay phải Bo (tay:bo:-/190,292) |
| `duoiOm` | đuôi Bo kéo ra trước cho Mít ôm |
| `ghe48` | ghế đẩu: ghe48:x_y |
| `roDen` | rổ thưa và đèn pin chiếu đốm sáng lên trần: roDen:x_y; ! = chùm pháo |
| `roCao` | cái rổ giơ cao: roCao:x_y; ! = vung |
| `chiu` | chữ chíu... cạnh rổ |
| `remKeo` | hai tấm rèm trượt vô giữa (phong48sang) |
| `remMoc` | thanh treo gác lại, hai tấm rèm kéo vô (phong48mat) |
| `nangMui` | vệt nắng rọi trúng mũi (kèm @mit) |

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
Bo: home, pj, work, khan. Mít: home, pj, dress, apron, dam.

## Nhạc theo cảnh (`nhac=`) và tiếng nền (`am=`)
Nhạc: `len` rón rén hài, `nhe` hài không trống, `am` ấm áp, `lang` thưa và lắng, `im` không nhạc. Tiếng nền: `hum`, `rain`, `night`, `crowd`, `traffic`, `wash`, `car`.
