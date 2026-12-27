"""Tap 44: Ai cam chia khoa (KICH-BAN-TAP-43-47.md). Chum chia khoa nam tren ban tu canh D toi cuoi."""
from kit import *

TB, TM = [250, 890, 0.92], [830, 890, 0.92]
A = Canh("A", "themChieu", do=["cuaNha43:dong", "rauCa@bo", "gioCho@mit", "tay:bo:-10,350/250,300~", "tay:mit:-250,320~/180,250"], bo=TB, mit=TM, may="still", nhac="len")
A.noi("mit", "Chồng đưa chìa khóa đây.", cam="nung", mit="ngay_tho@nhau", bo="ngo_ngac@nhau", tieng=[("ding", 0.0)])
A.noi("bo", "Vợ cầm mà?", cam="nghi", bo="hoang@nhau", mit="hoang@nhau", nghi=0.2)
A2 = Canh("B", "themChieu", do=["cuaNha43:dong", "rauCa@bo", "tay:bo:-10,350/-"], bo=TB, mit=TM, may="still", nhac="len")
A2.im(1.6, do=["cuaNha43:dong", "rauCa@bo", "gioDoc", "tay:bo:-10,350/-", "tay:mit:-220,190/20,190"], mit="gian@do", bo="hoang@do", lam_mit="shiver", tieng=[("pop", 0.15), ("slap", 0.35), ("bonk", 0.6), ("ding", 0.85)])
B = Canh("C", "hongNha", bo=[205, 900, 0.84], mit=[872, 900, 0.84], may="still", nhac="len", chuyen="wipe")
B.noi("bo", "Để anh chui vô mở.", cam="vui", do=["tay:bo:-30,300~/235,60"], bo="cuoi@nhau", mit="nghi_ngo@nhau", nghi=0.15)
B2 = Canh("D", "hongNha", do=["mongBo:vo!"], bo=None, mit=[880, 910, 0.84], may="still", nhac="len")
B2.im(1.5, mit="ngo_ngac@trai", tieng=[("whoosh", 0.0), ("squeak", 0.4), ("squeak", 0.9)])
B2.noi("mit", "Chồng hít bụng vô coi!", cam="gian", do=["mongBo:lac"], mit="quat@trai")
B2.noi("bo", "Anh hít nãy giờ đó.", cam="nghi", mit="tinh_bo@trai", phone=True, giong="to")
B2.im(0.9, do=["mongBo:keo", "tay:mit:-140,190/-112,214"], mit="quat@trai", lam_mit="shiver", tieng=[("creak", 0.0), ("creak", 0.4)])
B2.im(0.9, do=["mongBo:lac", "saoTe@mit"], mit_toi=[868, 1060, 0.84], mit="khoc", tieng=[("boing", 0.0), ("hit", 0.3)])
K = Canh("E", "khachTrong", do=["boKet:thay"], bo=None, mit=None, may="still", nhac="nhe")
K.im(1.4, tieng=[("tick", 0.2), ("tick", 0.6), ("tick", 1.0)])
K.noi("bo", "Anh thấy chìa khóa rồi!", cam="vui", do=["boKet:thay_noi"], tieng=[("ding", 0.0)], nghi=0.2)
D = Canh("F", "themChieu", do=["cuaNha43:dong", "doCho43"], bo=None, mit=[560, 890, 0.9], may="still", nhac="nhe", chuyen="wipe")
D.im(0.9, mit="buon@xuong", lam_mit="away", tieng=[("step", 0.0)])
D.im(1.2, do=["cuaNha43:mo!", "doCho43"], mit="hoang@len", lam_mit="away", tieng=[("creak", 0.2), ("freeze", 0.55)])
E = Canh("G", "khachTrong", do=["boKet:thay", "tay:mit:an/an"], bo=None, mit=[1330, 880, 0.92], may="still", nhac="nhe")
E.im(1.2, mit_toi=[810, 880, 0.92], mit="tinh_bo@trai", tieng=[("step", 0.0), ("step", 0.3)])
E.noi("mit", "Chồng vô bằng đường nào vậy?", cam="vui", mit="cuoi@trai", do=["boKet:cuoi", "tay:mit:an/an"])
E.noi("bo", "Đường tắt.", cam="nghi", mit="tinh_bo@trai", do=["boKet:cuoi_noi", "tay:mit:an/an"], nghi=0.25)
E.im(0.9, mit_toi=[860, 880, 0.92], do=["boKet:keo", "tay:mit:-272,170/-268,126"], mit="quat@trai", lam_mit="shiver", tieng=[("creak", 0.0), ("creak", 0.4)])
F = Canh("H", "khachLo", do=["khungDeo@bo"], bo=[330, 868, 0.9], mit=[830, 880, 0.92], may="shake", nhac="len", chuyen="flash")
F.im(1.0, bo="hoang@nhau", mit="hoang@nhau", lam_bo="jump", tieng=[("hit", 0.0), ("pop", 0.1), ("boing", 0.4)])
F.noi("bo", "Từ giờ nhớ khóa cửa nha.", cam="nghi", bo="tinh_bo@nhau", mit="ngay_tho@xuong", may="still", nghi=0.15)
G = Canh("I", "chotCua", bo=None, mit=None, may="still", nhac="nhe")
G.im(0.9, tieng=[("creak", 0.1), ("bonk", 0.4)])
H = Canh("J", "themToi", do=["cuaNha43:mo", "doCho43", "tay:bo:-20,400~/40,400~", "tay:mit:-60,400~/60,400~"], bo=[250, 960, 0.9], mit=[830, 960, 0.9], may="still", nhac="nhe", am="night", chuyen="fade")
H.im(0.8, bo="cuoi@do", mit="cuoi@do", tieng=[("squeak", 0.2)])
H.im(1.3, do=["cuaNha43:sam!", "doCho43"], bo="hoang@phai", mit="hoang@trai", lam_bo="shiver", tieng=[("wind", 0.0), ("hit", 0.45), ("freeze", 0.7)])
H.noi("mit", "Chồng có cầm chìa khóa hông?", cam="nung", do=["cuaNha43:sam", "doCho43"], mit="cuoi_ngai@nhau", bo="khoc", nghi=0.45)
Z = Canh("K", "haiKet", bo=None, mit=None, may="still", nhac="len", am="night")
Z.im(3.4, tieng=[("bonk", 0.0), ("squeak", 0.5), ("squeak", 1.0), ("tick", 1.9), ("boing", 2.4)])

TAP = tap(A, A2, B, B2, K, D, E, F, G, H, Z, hook="AI CẦM CHÌA KHÓA?", cau_hoi="Nhà bạn ai hay quên chìa khóa?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="lam qua trong khi khoi can", kieu_ket="tu ket them lan nua", nhip=110)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
