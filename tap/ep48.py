"""Tap 48: Vo the het doi (KICH-BAN-TAP-48-52.md). Dang quanh giao thua."""
from kit import *

# vi tri (ti le 0.9): tay cam do tinh tu tam nguoi, chia cho 0.9
BO, MIT = [330, 930, 0.9], [750, 930, 0.9]
NGOEO = ["ngoeo48:540_1080", "tay:bo:-/211,167", "tay:mit:-211,167/-"]

# ---- A: phong khach, tivi dem nguoc
A = Canh("A", "phongTV48", do=["tv48:10", "ut48:505_1050", "tay:mit:-272,133/-"], bo=BO, mit=MIT, may="still", nhac="nhe", am="night")
A.noi("mit", "Năm mới em hổng dỗi nữa.", cam="nung", mit="cuoi@nhau", bo="ngo_ngac@nhau", nghi=0.1, tieng=[("tick", 0.0)])
A.noi("bo", "Ngoéo tay liền nè.", cam="vui", do=["tv48:7"] + NGOEO, bo="cuoi@nhau", mit="cuoi@nhau", tieng=[("ding", 0.0)])
A.im(1.0, do=["tv48:5>3"] + NGOEO, bo="cuoi@nhau", mit="cuoi@nhau", may="push", tieng=[("tick", 0.0), ("tick", 0.33), ("tick", 0.66)])
A.noi("bo", "Thiệt hông đó?", do=["tv48:3"] + NGOEO, bo="ngay_tho@nhau", mit="ngo_ngac@nhau", tieng=[("tick", 0.2)], nghi=0.0)
A.im(1.6, do=["tv48:0"], bo="ngo_ngac@phai", mit="gian@phai", mit_toi=[850, 930, 0.9], lam_mit="away", tieng=[("freeze", 0.0), ("pop", 0.45), ("whistle", 0.6), ("sparkle", 0.8), ("step", 1.1)])
# ---- B: ban cong
B = Canh("B", "banCong48", bo=[330, 930, 0.9], mit=[780, 930, 0.9], may="still", nhac="len", am="night", chuyen="wipe")
B.noi("mit", "Cái này dỗi năm cũ.", cam="gian", mit="gian@phai", bo="ngo_ngac@nhau", tieng=[("pop", 0.0), ("sparkle", 0.5)])
B.noi("bo", "Qua mười hai giờ rồi mà.", cam="nghi", bo="xin@nhau", mit="tinh_bo@phai", mo_hoi="bo")
B.noi("mit", "Anh chọc lúc chưa qua.", cam="nung", mit="nghi_ngo@nhau", bo="hoang@nhau", mo_hoi="")
B.im(0.7, do=["tay:bo:-/150,-250,290,-60~"], bo="buon@len", mit="tinh_bo@phai", tieng=[("tick", 0.1)])
DUT = ["dia48:230_1125", "mieng48:610_1030", "tay:bo:-167,217/256,111~"]
B.noi("bo", "Ăn miếng mứt cho qua năm.", cam="vui", do=DUT, bo_toi=[380, 930, 0.9], bo="cuoi@nhau", mit="nghi_ngo@trai", tieng=[("boing", 0.0)])
B.im(0.7, do=["dia48:230_1125", "tay:bo:-167,217/-"], bo="cuoi_ngai@nhau", mit="cuoi", chew="w", tieng=[("crush", 0.1), ("crush", 0.4)])
B.im(0.8, do=["dia48:230_1125", "tay:bo:-167,217/-"], bo="ngo_ngac@phai", mit="gian@phai", mit_toi=[840, 930, 0.9], lam_mit="away", tieng=[("whoosh", 0.05)])
B.noi("bo", "Chừng nào hết năm cũ?", cam="buon", do=["dia48:230_1125", "tay:bo:-167,217/-"], bo="xin@nhau", mit="tinh_bo@phai")
B.noi("mit", "Em xài lịch âm.", cam="vui", mit="tinh_bo@nhau", bo="hoang@nhau", nghi=0.3, tieng=[("ding", 0.6)])
# ---- C: goc treo lich
C = Canh("C", "gocLich48", do=["lich48:ngay", "dem48", "tay:bo:-60,190/60,190~"], bo=[300, 940, 0.9], mit=[800, 940, 0.9], may="still", nhac="len", am="night", chuyen="flash")
C.im(1.8, bo="nghi_ngo@phai", mit="cuoi@trai", chew="w", tieng=[("tick", 0.2), ("tick", 0.5), ("tick", 0.8), ("tick", 1.1), ("tick", 1.4)])
C.noi("bo", "Còn hơn một tháng lận!", cam="hoang", do=["lich48:ngay", "tay:bo:-/95,-265,260,-80"], bo="hoang@nhau", mit="tinh_bo@nhau", lam_bo="jump")
C.noi("mit", "Ừa, ráng dỗ nha.", cam="vui", mit="cuoi_ngai@trai", bo="buon@nhau")
C.im(1.1, do=["lich48:xe", "giay48", "tay:bo:-/95,-265,260,-80~"], bo="gian@phai", mit="ngo_ngac@len", may="shake", tieng=[("whoosh", 0.0), ("pop", 0.2), ("pop", 0.45), ("pop", 0.7), ("pop", 0.95)])
TET = ["lich48:tet", "giay48:nam", "toTet:220_610", "tay:bo:-89,-250,-270,-40/-"]
C.im(0.7, may="still", do=TET, bo="cuoi@nhau", mit="ngo_ngac@trai", tieng=[("sparkle", 0.0)])
C.noi("bo", "Tới Tết rồi nè!", cam="vui", giong="to", do=TET, bo="cuoi@nhau", mit="nghi_ngo@trai", lam_bo="hop")
C.noi("mit", "Xé lịch đâu có tính.", cam="nghi", mit="tinh_bo@nhau", bo="ngo_ngac@nhau")
# ---- D: cua phong ngu
GOI = ["goi48:215_1130", "tay:bo:-175,220/-"]
D = Canh("D", "cuaPhong48", do=["goi48:345_1130", "tay:bo:-175,220/-"], bo=[510, 940, 0.9], mit=[900, 940, 0.9], may="still", nhac="am", am="night", chuyen="fade")
D.im(1.6, do=GOI, bo_toi=[380, 940, 0.9], bo="buon@trai", mit="ngo_ngac@trai", lam_bo="walk", tieng=[("step", 0.1), ("step", 0.6), ("step", 1.1)])
D.noi("bo", "Vậy Tết kêu anh dậy dỗ.", cam="buon", bo="buon@nhau", mit="hoang@nhau")
KEO = GOI + ["duoiKeo48:500_1130_640_1140", "tay:mit:-156,222/-133,240"]
D.im(1.4, do=KEO, mit_toi=[780, 940, 0.9], bo="ngo_ngac@phai", mit="hoang@trai", lam_mit="hop", tieng=[("step", 0.0), ("squeak", 0.4), ("boing", 0.7)])
D.noi("mit", "Thôi, em đổi qua lịch tây.", cam="nung", mit="xin@nhau", bo="ngo_ngac@nhau")
D.noi("bo", "Thiệt hông đó?", do=GOI, bo="ngay_tho@nhau", mit="ngo_ngac@nhau", nghi=0.0, tieng=[("tick", 0.3)])
D.im(1.6, bo="ngay_tho@nhau", mit="gian@phai", puff="w", mit_toi=[830, 940, 0.9], lam_mit="away", tieng=[("freeze", 0.0), ("tick", 0.6), ("tick", 0.9)])
D.noi("mit", "Cái này dỗi năm cũ.", cam="gian", mit="gian@phai", bo="buon@nhau", nghi=0.3)
D.im(1.0, may="still", do=GOI, bo_toi=[360, 940, 0.9], mit_toi=[760, 940, 0.9], bo="buon@xuong", mit="gian@phai", tieng=[("tick", 0.4)])
D.im(2.6, gan=[550, 1010, 1.08], may="still", do=GOI[:1] + ["ngoeo48:560_1150", "tay:bo:-175,220/222,233", "tay:mit:-222,233/-"],
     bo="cuoi@do", mit="cuoi@phai", tieng=[("heart", 0.0), ("sparkle", 0.9)])

TAP = tap(A, B, C, D, hook="VỢ THỀ HẾT DỖI", cau_hoi="Nhà bạn ai thề rồi nuốt lời?", ru_gui="Kể nghe coi nè ♥",
          kieu_cuoi="cai cun doi lich", kieu_ket="quay lai cau dau", nhip=108)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
