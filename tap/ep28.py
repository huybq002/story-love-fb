"""Tap 28: Vo an kieng toi Tet (KICH-BAN-TAP-24-28.md)."""
from kit import *

A = Canh("A", "phongDon", do=["lyTra:tay", "tay:mit:-132,310/-18,310"], bo=NGOAI_TRAI, mit=PHAI, ao_mit="home", may="drift", nhac="len")
A.im(0.5, mit="cuoi", lam_mit="nod", tieng=[("water", 0.0)])
A.im(0.5, do=["lyLung"], bo_toi=TRAI, mit="hoang@nhau", lam_mit="jump", tieng=[("whoosh", 0.0), ("step", 0.1)])
A.noi("mit", "Em nhịn tới Tết nha chồng.", cam="nung", mit="cuoi_ngai@nhau", bo="ngo_ngac@nhau")
A.noi("bo", "Giỏi dữ. Anh dọn nhà.", cam="vui", bo="cuoi@nhau", lam_bo="nod", mit="cuoi@nhau")
A.im(1.4, do=["lyLung", "choiQuet:quet", "tay:bo:85,197/135,310"], bo_toi=[360, 870, 1.0], bo="thuong@do", mit="hoang@trai", lam_mit="away", tieng=[("whoosh", 0.2), ("whoosh", 0.8)])
A.noi("bo", "Nhích chân giùm anh, vợ yêu.", cam="vui", bo="ngay_tho@nhau", mit="cuoi_ngai@nhau", mo_hoi="mit")

B = Canh("B", "phongDon", do=["lyTra:goi", "goiOm", "tay:mit:-150,285/110,285"], ao_mit="home", may="drift", nhac="len", chuyen="wipe")
B.im(0.8, mit="cuoi@nhau", bo="thuong@nhau", tieng=[("pop", 0.1)])
B.im(0.8, do=["lyTra:goi", "goiOm:nhac", "tay:mit:-115,275/-", "tay:bo:-/93,408"], bo="thuong@do", mit="hoang@nhau", tieng=[("slap", 0.1), ("slap", 0.45)])
B.noi("mit", "Gối này sạch lắm!", cam="hoang", do=["lyLung", "goiOm", "tay:mit:-150,292/110,292"], mit="hoang@nhau", lam_mit="jump", bo="ngo_ngac@nhau")

C = Canh("C", "phongDon", do=["lyTra:thung", "thungDo", "tay:mit:-25,262/105,262"], ao_mit="home", may="drift", nhac="len", chuyen="wipe")
C.im(0.8, mit="cuoi@nhau", bo="thuong@do", tieng=[("hit", 0.1)])
C.im(0.8, do=["lyLung", "thungDo:di", "tay:bo:-72,320/212,320"], mit="hoang@trai", tieng=[("whoosh", 0.1), ("step", 0.4)])
C.noi("mit", "Đừng bỏ! Kỷ niệm đó chồng!", cam="hoang", giong="to", do=["lyLung", "thungDo:rong", "tay:bo:-72,320/212,320"], mit="khoc@nhau", lam_mit="jump", bo="ngo_ngac@nhau")
C.noi("bo", "Thùng rỗng mà?", cam="nghi", do=["lyLung", "thungDo:rong", "tay:bo:-72,320/212,320"], bo="nghi_ngo@nhau", mit="cuoi_ngai@len")

D = Canh("D", "phongDon", do=["bungTron"], ao_mit="home", may="drift", nhac="len", chuyen="wipe")
D.im(1.4, do=["bungTron:!"], mit="cuoi@nhau", bo="ngo_ngac@do", tieng=[("boing", 0.1)])
D.noi("bo", "Bụng sao vậy vợ?", cam="nghi", bo="nghi_ngo@nhau", mit="cuoi_ngai@nhau")
D.noi("mit", "Dạ... nhịn đói nó sình.", cam="nung", mit="xin@len", bo="tinh_bo@nhau", mo_hoi="mit")
D.im(1.6, do=["bungTron", "hutLoRa"], bo="tinh_bo@phai", mit="hoang@do", may="push", tieng=[("pop", 0.1), ("tick", 0.6), ("tick", 1.1)])
D.noi("mit", "Một ngụm thôi mà...", cam="buon", giong="diu", nghi=0.5, mit="khoc@nhau", bo="thuong@nhau", gan="mit")

E = Canh("E", "phongDon", do=["tuLanh:mo!", "tay:bo:-180,312/-"], bo=[560, 870, 1.0], mit=None, may="drift", nhac="am", chuyen="fade")
E.im(1.8, bo="cuoi@trai", tieng=[("creak", 0.1), ("sparkle", 0.8)])

F = Canh("F", "phongDon", do=["toGiay"], bo=None, mit=None, may="still", nhac="am", chuyen="flash")
F.im(2.6, tieng=[("slap", 0.0), ("heart", 0.9), ("heart", 1.8)])

G = Canh("G", "phongDon", do=["haiLy", "tay:mit:-158,325/158,325"], ao_mit="home", may="drift", nhac="am", chuyen="fade")
G.im(2.2, mit="khoc@do", bo="cuoi@nhau", lam_mit="shiver", tieng=[("squeak", 0.3), ("heart", 1.2)])
G.im(3.2, do=["haiLy:hut", "giayTran", "tay:mit:-158,325/158,325"], mit="cuoi@nhau", bo="cuoi_ngai@nhau", lam_mit="lean", may="push", tieng=[("slap", 0.1), ("pop", 0.6), ("sparkle", 1.6)])

TAP = tap(A, B, C, D, E, F, G, hook="VỢ ĂN KIÊNG TỚI TẾT", cau_hoi="Ai hay nói \"từ mai ăn kiêng\"?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="giau do hut", kieu_ket="do vat noi thay", nhip=110)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
