"""Tap 29: Gi cung duoc a (KICH-BAN-TAP-29-32.md)."""
from kit import *

LX, LM = [390, 850, 0.9], [770, 850, 0.9]                       # ngoi tren xe may
LAI, OM = "tay:bo:-172,262/-52,262,60,300", "tay:mit:-300,300/-240,340,70,430"
XE = ["xeMay", "nonBH:bo@bo", "nonBH:mit@mit", LAI, OM]
DUNG = ["xeMay:dung", *XE[1:]]

A = Canh("A", "phoDem", do=XE, bo=LX, mit=LM, may="drift", nhac="len", am="traffic")
A.noi("bo", "Vợ ăn gì nè?", cam="vui", bo="cuoi@nhau", mit="ngay_tho@nhau")
A.noi("mit", "Gì cũng được à.", cam="nung", mit="cuoi@nhau", bo="ngay_tho@trai", lam_mit="nod")

B = Canh("B", "phoBunBo", do=DUNG, bo=LX, mit=LM, may="still", nhac="len", am="traffic")
B.im(1.0, bo="ngo_ngac@len", mit="thuong@len", tieng=[("creak", 0.4), ("ding", 0.85)])
B.noi("bo", "Bún bò nha?", cam="vui", bo="cuoi@nhau", mit="thuong@len", lam_bo="nod")
B.noi("mit", "Nóng lắm.", cam="nung", mit="tinh_bo@phai", bo="ngo_ngac@nhau")

C = Canh("C", "phoComTam", do=DUNG, bo=LX, mit=LM, may="still", nhac="len", am="traffic")
C.im(1.0, bo="ngay_tho@len", mit="nghi_ngo@len", tieng=[("creak", 0.4), ("ding", 0.85)])
C.noi("bo", "Cơm tấm?", bo="xin@nhau", mit="nghi_ngo@len")
C.noi("mit", "Hồi trưa ăn rồi.", cam="nung", mit="tinh_bo@phai", bo="buon@nhau")

D = Canh("D", "phoBunBo", do=DUNG, bo=LX, mit=LM, may="still", nhac="nhe", am="traffic")
D.im(1.4, bo="tinh_bo@len", mit="ngay_tho@phai", tieng=[("creak", 0.4), ("ding", 0.85)])
D.noi("bo", "Quán này mình qua ba lần.", cam="buon", bo="tinh_bo@nhau", mit="cuoi_ngai@nhau")

E = Canh("E", "phoVang", do=["xeMay:khuc", *XE[1:], "kimXang:!"], bo=LX, mit=LM, may="still", nhac="im", am="night", chuyen="wipe")
E.im(1.6, bo="hoang@xuong", mit="hoang@nhau", tieng=[("buzz", 0.15), ("bonk", 0.6), ("power", 1.05)])

F = Canh("F", "phoVangDi", do=["xeMay:dat", "nonBH:bo@bo", "nonBH:mit@mit", "tay:bo:-205,262/-120,275,40,310", "tay:mit:-120,318~/-50,330~"], bo=[310, 850, 0.9], mit=[860, 880, 0.95], may="hand", nhac="nhe", am="night", chuyen="fade")
F.im(1.8, do=["xeMay:dat", "nonBH:bo@bo", "nonBH:mit@mit", "otOt", "tay:bo:-205,262/-120,275,40,310", "tay:mit:-120,318~/-50,330~"], bo="buon@trai", mit="xin@nhau", lam_bo="walk", lam_mit="walk", mo_hoi="bo", tieng=[("step", 0.1), ("step", 0.5), ("creak", 0.9), ("creak", 1.25)])
F.noi("mit", "Bụng em kêu hả?", cam="nghi", do=["xeMay:dat", "nonBH:bo@bo", "nonBH:mit@mit", "tay:bo:-205,262/-120,275,40,310", "tay:mit:-120,318~/-50,330~"], mit="ngo_ngac@xuong", bo="tinh_bo@trai")
F.noi("bo", "Bụng anh. Từ năm giờ.", cam="buon", nghi=0.3, bo="buon@nhau", mit="hoang@nhau")

G = Canh("G", "phoVang", do=["xeMay:dat", "nonBH:bo@bo", "nonBH:mit@mit", "tay:bo:-205,262/-120,275,40,310"], bo=[310, 850, 0.9], mit=[860, 880, 0.95], may="push", nhac="am", am="night")
G.im(2.0, bo="buon@xuong", lam_bo="nod", mo_hoi="bo", mit="buon@nhau", tieng=[("gasp", 0.2), ("heart", 1.1)])

H = Canh("H", "xeHuTieu", do=["ongDua", "tay:mit:-300,300/-", "tay:bo:-/150,300"], bo=NGOAI_TRAI, mit=[420, 870, 1.0], may="drift", nhac="am", am="night", chuyen="fade")
H.im(0.9, bo_toi=TRAI, mit_toi=PHAI, bo="ngo_ngac@nhau", mit="cuoi@nhau", mo_hoi="", tieng=[("step", 0.0), ("step", 0.3)])
H.im(1.2, do=["ongDua", "doiDua:lau@mit", "tay:mit:-130,280/50,268~"], mit="cuoi@do", bo="thuong@nhau", tieng=[("squeak", 0.2), ("squeak", 0.7)])
H.noi("mit", "Bữa nay chồng chọn đi.", cam="diu", mit="ngay_tho@nhau", bo="ngo_ngac@nhau", nghi=0.2)
H.im(1.4, do=["ongDua", "doiDua:lau@mit", "tay:mit:-130,280/50,268~", "tay:bo:-66,176,-190,330/66,176,190,330"], bo="ngay_tho@len", mit="thuong@nhau", lam_bo="nod", tieng=[("tick", 0.2), ("tick", 0.7), ("tick", 1.1)])
H.noi("bo", "Gì cũng được à.", cam="nung", bo="cuoi@nhau", mit="ngo_ngac@nhau")
H.noi("mit", "Hủ tiếu nha?", cam="nung", mit="xin@nhau", bo="ngay_tho@len")
H.noi("bo", "Nóng lắm.", cam="nung", bo="tinh_bo@trai", mit="nghi_ngo@nhau", nghi=0.2)
H.im(3.2, do=["toHuTieu:!", "doiDua:gio@mit", "tay:mit:-140,-14/-", "tay:bo:-150,-150,-270,80/130,-166,270,60"], may="push", mit="gian@nhau", bo="cuoi@nhau", lam_bo="away", tieng=[("dish", 0.1), ("boing", 0.5), ("heart", 1.5)])

TAP = tap(A, B, C, D, E, F, G, H, hook="HỎI VỢ ĂN GÌ...", cau_hoi="Nhà bạn ai hay nói \"gì cũng được\"?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="bat chuoc nhau", kieu_ket="bat chuoc nguoc lai", nhip=108)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True                                            # doi canh khong co nguoi (tay dang cam do)
