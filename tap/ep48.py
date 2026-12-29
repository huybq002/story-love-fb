"""Tap 48: Muoi hai gio keu em (KICH-BAN-TAP-48-52.md). Pha hoa gia bang ro thua va den pin."""
from kit import *

NON = "nonTiec@mit"
DEM = dict(may="still", am="night")
# ---- A: ban cong 9 gio
A = Canh("A", "banCong48", do=["dh48:540_560_2100", NON, "kenTay", "tay:bo:-/190,292", "tay:mit:-205,70,-190,190/-"], bo=[290, 870, 0.92], mit=[790, 870, 0.92], nhac="nhe", **DEM)
A.noi("mit", "Mười hai giờ kêu em nha.", cam="nung", mit="ngay_tho@nhau", bo="thuong@nhau", nghi=0.1)
A.noi("bo", "Vợ còn thức mà.", do=["dh48:540_560_2100", NON, "kenTay", "tay:bo:-/190,292"], bo="ngay_tho@nhau", mit="tinh_bo@nhau")
A.im(1.4, do=["dh48:540_560_2100>2105", NON, "kenTay", "ngay@mit", "tay:bo:-/190,292"], mit_toi=[690, 900, 0.92], mit="ngu", bo="ngo_ngac@phai", lam_mit="sleep", tieng=[("snore", 0.1)])
# ---- B: 12 gio, phao hoa
B = Canh("B", "banCong48no", do=["dh48:540_560_0000", NON, "kenThoi@bo", "tay:bo:-/300,230,190,330", "tay:mit:an/an"], bo=[290, 870, 0.92], mit=[730, 900, 0.92], may="still", nhac="len", chuyen="flash")
B.im(1.0, bo="cuoi@nhau", mit="ngu", tieng=[("pop", 0.0), ("sparkle", 0.3), ("whistle", 0.4)])
B.im(1.2, do=["dh48:540_560_0000", NON, "duoiOm", "kenThoi@bo", "tay:bo:-/300,230,190,330~", "tay:mit:-110,330,-200,300/-30,330,20,330"], bo="hoang@nhau", mit="cuoi@trai", lam_mit="sleep", tieng=[("pop", 0.0), ("squeak", 0.3), ("snore", 0.7)])
# ---- C: cong vo vo giuong
C = Canh("C", "banCong48", do=["omCo", NON, "kenThoi:ngam@bo", "tay:bo:-150,330,-250,300/150,330,250,300"], bo=[540, 990, 0.92], mit=[560, 690, 0.88], tren="bo", may="hand", nhac="nhe", am="night", chuyen="fade")
C.im(1.6, bo="cuoi_ngai@thang", mit="ngu", lam_bo="walk", tieng=[("step", 0.1), ("step", 0.6), ("step", 1.1)])
C2 = Canh("C2", "phong48toi", do=["ghe48:260_1185", NON], bo=[260, 930, 0.86], mit=[800, 950, 0.9], may="push", nhac="am", am="night", chuyen="fade")
C2.im(1.2, bo="thuong@phai", mit="ngu", tieng=[("snore", 0.2)])
# ---- D: sang banh mat
D = Canh("D", "phong48sang", do=["dh48:175_520_0700", "ghe48:235_1185", NON, "quangMat@bo"], bo=[235, 930, 0.82], mit=[800, 950, 0.9], may="still", nhac="len", am="birds", chuyen="flash")
D.im(1.0, do=["dh48:175_520_0700", "ghe48:235_1185", NON, "quangMat@bo", "nangMui@mit"], bo="tinh_bo@phai", mit="ngu", lam_bo="nod", tieng=[("tick", 0.2)])
D.im(1.0, do=["dh48:175_520_0700", "ghe48:235_1185", "remKeo", NON, "quangMat@bo", "tay:bo:-/146,-280,300,-40"], bo_toi=[330, 880, 0.82], bo="hoang@phai", mit="ngu", tieng=[("whoosh", 0.05), ("creak", 0.3)])
# ---- E: phong toi gia, quay kim
E = Canh("E", "phong48toi", do=["dh48:520_470_0700>2359", "ghe48:250_1125", NON, "quangMat@bo", "tay:bo:-/268,-372,330,60"], bo=[250, 790, 0.82], mit=[800, 950, 0.9], may="still", nhac="nhe", am="night", chuyen="fade")
E.im(1.4, bo="ngay_tho@len", mit="ngu", tieng=[("tick", 0.1), ("tick", 0.4), ("tick", 0.7), ("tick", 1.0)])
E.noi("mit", "Tới giờ chưa chồng?", do=["dh48:520_470_2359", "ghe48:250_1125", NON, "quangMat@bo"], cam="nung", mit="ngay_tho@trai", bo="hoang@phai", nghi=0.1)
E.noi("bo", "Còn một phút nè.", cam="vui", bo="cuoi_ngai@nhau", mit="xin@nhau")
F = Canh("F", "phong48toi", do=["dh48:520_470_2359", NON, "quangMat@bo", "roDen:470_1090!", "tay:bo:133,244/215,378"], bo=[250, 880, 0.9], mit=[810, 930, 0.9], may="still", nhac="len", am="night")
F.im(2.0, bo="cuoi@len", mit="ngo_ngac@len", tieng=[("whistle", 0.1), ("pop", 0.5), ("sparkle", 0.6), ("pop", 1.3), ("sparkle", 1.4)])
F.noi("mit", "Pháo hoa năm nay lạ ghê.", cam="nghi", do=["dh48:520_470_2359", NON, "quangMat@bo", "roDen:470_1090", "tay:bo:133,244/215,378"], mit="nghi_ngo@trai", bo="cuoi_ngai@nhau")
F.noi("bo", "Đài mới đổi kiểu đó.", cam="vui", bo="cuoi@nhau", mit="ngay_tho@len")
# ---- G: rem rot
G = Canh("G", "phong48rot", do=["dh48:175_520_0715", NON, "quangMat@bo", "roCao:470_800!", "tay:bo:-/250,-40,260,200"], bo=[260, 880, 0.9], mit=[810, 940, 0.9], may="shake", nhac="im", chuyen="flash")
G.im(1.6, bo="ngo_ngac@thang", mit="hoang@len", lam_mit="jump", tieng=[("creak", 0.0), ("hit", 0.25), ("freeze", 0.5)])
G.noi("mit", "Trời sáng trưng kìa chồng.", cam="nghi", may="still", do=["dh48:175_520_0715", NON, "quangMat@bo", "roCao:470_800", "tay:bo:-/250,-40,260,200"], mit="nghi_ngo@trai", bo="hoang@nhau", mo_hoi="bo")
G.noi("bo", "Tại vợ dặn kêu mà.", cam="buon", bo="xin@nhau", mit="ngo_ngac@nhau", mo_hoi="", nghi=0.5)
G.im(1.3, may="still", gan=[540, 900, 1.05], mit="cuoi_ngai@trai", bo="cuoi_ngai@nhau", tieng=[("heart", 0.2)])
# ---- H: Mit leo ghe moc rem lai
H = Canh("H", "phong48mat", do=["ghe48:800_1062", "remMoc", NON, "quangMat@bo", "tay:mit:-244,-300,-370,-20/-"], bo=[250, 900, 0.86], mit=[800, 750, 0.82], may="still", nhac="nhe", chuyen="fade")
H.im(1.0, bo="ngo_ngac@phai", mit="cuoi@trai", tieng=[("creak", 0.1), ("pop", 0.6)])
H.noi("mit", "Làm lại đi, em chưa ước.", cam="nung", mit="xin@nhau", bo="cuoi@nhau", nghi=0.4)
# ---- I: uoc
I = Canh("I", "phong48toi", do=[NON, "quangMat@bo", "roDen:480_1100", "tay:bo:122,233/200,367", "tay:mit:-30,290,-190,330/30,290,190,330"], bo=[270, 900, 0.9], mit=[800, 930, 0.9], may="push", nhac="am", am="night", chuyen="fade")
I.im(1.6, bo="cuoi@nhau", mit="cuoi", tieng=[("sparkle", 0.2), ("pop", 0.8)])
I.noi("mit", "Ước năm nào cũng được kêu vậy.", giong="diu", cam="nung", may="still", mit="cuoi@trai", bo="cuoi_ngai@nhau", nghi=0.8)
# ---- J: doi nguoi lam phao hoa
J = Canh("J", "phong48toi", do=[NON, "quangMat@bo", "roDen:955_1075", "tay:mit:94,183/205,317"], bo=[415, 1005, 0.85], mit=[770, 920, 0.9], tren="bo", may="still", nhac="am", am="night")
J.im(0.9, bo="ngu", mit="ngo_ngac@trai", lam_bo="lean", tieng=[("snore", 0.2)])
J.im(2.8, may="push", do=[NON, "quangMat@bo", "roDen:955_1075", "chiu", "tay:mit:94,183/205,317"], bo="ngu", mit="cuoi@trai", lam_bo="lean", tieng=[("sparkle", 0.3), ("heart", 1.0), ("pop", 1.8)])

TAP = tap(A, B, C, C2, D, E, F, G, H, I, J, hook="VỢ DẶN 12 GIỜ KÊU", cau_hoi="Giao thừa ai ngủ trước?", ru_gui="Kể nghe coi nè ♥",
          kieu_cuoi="lam lai dem giua ban ngay", kieu_ket="doi nguoi lam phao hoa", nhip=100)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
