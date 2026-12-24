"""Tap 26: Noi truoc la rua chen (KICH-BAN-TAP-24-28.md)."""
from kit import *

A = Canh("A", "cauAo", do=["chenBan"], may="drift", nhac="len")
A.noi("mit", "Ai nói trước rửa chén nha.", cam="vui", mit="nghi_ngo@nhau", bo="thuong@do", tieng=[("dish", 0.0)])
A.noi("bo", "Ừ.", cam="lanh", bo="tinh_bo@nhau", lam_bo="nod")
A.noi("mit", "Thua!", cam="vui", giong="to", mit="cuoi@nhau", lam_mit="jump", bo="ngo_ngac@nhau", tieng=[("ding", 0.0)])
A.noi("bo", "Đã bắt đầu đâu!", cam="gian", bo="gian@nhau", lam_bo="jump", mit="tinh_bo@nhau")
A.noi("mit", "Rồi, bắt đầu.", cam="lanh", mit="tinh_bo@nhau", bo="tinh_bo@nhau")
A.im(1.4, bo="tinh_bo@trai", mit="nghi_ngo@trai", lam_bo="away", lam_mit="away", tieng=[("tick", 0.1), ("tick", 0.5), ("tick", 0.9)])
A.im(0.9, do=["chenBan", "diaXoai:!", "tay:bo:-/an"], bo="cuoi_ngai@nhau", mit="nghi_ngo@do", tieng=[("whoosh", 0.05), ("dish", 0.5)])
A.im(0.9, do=["chenBan", "diaXoai:can", "xoaiAn@mit", "tay:mit:-42,142,-150,240/-"], mit="cuoi", lam_mit="nod", bo="cuoi@nhau", tieng=[("crush", 0.1), ("crush", 0.5)])

# doi goc may: nhin nguoc vo bo
A2 = Canh("A2", "boTre", do=["chenBan", "diaXoai:can"], may="drift", nhac="len")
A2.im(1.8, do=["chenBan", "diaXoai:can", "matXau", "tay:bo:-165,68,-235,235/165,68,235,235"], bo="quat@nhau", mit="cuoi_ngai@nhau", lam_mit="shiver", may="push", tieng=[("boing", 0.1), ("squeak", 0.9)])
A2.im(1.6, do=["chenBan", "tatNuoc", "tay:mit:an/-"], mit="cuoi@nhau", lam_mit="hop", bo="hoang@nhau", lam_bo="jump", may="still", tieng=[("water", 0.0), ("splash", 0.5)])
A2.im(1.4, do=["chenBan", "hatXi", "uot"], bo="khoc@xuong", lam_bo="shiver", mit="ngo_ngac@nhau", tieng=[("sneeze", 0.1), ("sneeze", 0.8)])
A2.im(2.0, do=["chenBan", "uot"], mit="buon@nhau", bo="buon@xuong", gan="mit", mo_hoi="mit", tieng=[("tick", 0.4), ("tick", 1.2)])

A3 = Canh("A3", "cauAo", do=["chenBan", "uot"], may="drift", nhac="nhe")
A3.noi("mit", "Chồng lạnh hông đó?", cam="diu", giong="diu", mit="buon@nhau", bo="buon@thang", mo_hoi="")
A3.noi("bo", "Thua nha.", cam="vui", bo="cuoi@nhau", lam_bo="hop", mit="buon@nhau", tieng=[("ding", 0.0)])
A3.im(1.2, bo="cuoi@nhau", mit="ngo_ngac@thang", may="still", tieng=[("freeze", 0.0), ("tick", 0.6)])
A3.noi("mit", "Hổng tính! Em hỏi thăm thôi.", cam="gian", mit="gian@nhau", lam_mit="no", bo="tinh_bo@nhau")

B = Canh("B", "aoChieu", do=["chenBan"], may="drift", nhac="am", chuyen="fade")
B.im(1.6, bo="thuong@do", mit="tinh_bo@phai", tieng=[("water", 0.3)])
B.noi("bo", "Thôi, tính anh thua.", cam="diu", giong="diu", bo="xin@nhau", mit="ngo_ngac@nhau")
B.noi("mit", "Em nói trước mà?", cam="nghi", mit="ngo_ngac@nhau", bo="thuong@nhau")
B.noi("bo", "Nước lạnh, tay vợ buốt.", cam="diu", giong="diu", nghi=0.8, gan="bo", bo="xin@do")
B.im(2.4, do=["chenBan", "khanTrum:!"], mit_toi=[690, 880, 1.0], mit="xin@nhau", bo="cuoi_ngai@nhau", lam_mit="lean", tieng=[("whoosh", 0.1), ("heart", 0.9), ("heart", 1.7)])
B.noi("mit", "Vậy em ngồi kế nha.", cam="nung", do=["chenBan", "khanTrum"], mit="xin@nhau", bo="cuoi@nhau")
B.noi("bo", "Ngồi sát vô cho ấm.", cam="diu", do=["chenBan", "khanTrum"], bo="cuoi@nhau", mit="cuoi@nhau")

# rua xong thi troi da toi
C = Canh("C", "aoToi", do=["chenBan:rua", "khanDoi", "tay:bo:0,344/144,310~"], bo=[350, 870, 0.9], mit=[730, 870, 0.9], may="push", nhac="am", am="night", chuyen="fade")
C.im(3.2, bo="cuoi@do", mit="cuoi@nhau", tieng=[("water", 0.4), ("dish", 1.2), ("sparkle", 1.8)])

TAP = tap(A, A2, A3, B, C, hook="NÓI TRƯỚC LÀ RỬA CHÉN", cau_hoi="Nhà bạn ai hay thua vì thương?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="thi xem ai chiu thua truoc", kieu_ket="doi thua de thuong", nhip=104)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
