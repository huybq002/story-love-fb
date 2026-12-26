"""Tap 33: Quen gi hong ta (KICH-BAN-TAP-33-37.md)."""
from kit import *

XB, XM = [420, 887, 0.78], [885, 887, 0.78]                      # Bo tren yen sau tay lai, vit va do o giua, Mit cuoi yen
YB, YM, CB, CV = [295, 1055, 0.585], [644, 1055, 0.585], [905, 1000, 0.66], [860, 975, 0.36]   # xe dau truoc nha: cho Bo, cho Mit, dung canh xe, trong cua
LAI, OM = "tay:bo:-337,244,-220,330/-188,244,-20,330", "tay:mit:-175,300/-"
NB, NM = "nonBH:bo@bo", "nonBH:mit@mit"
DAY = ["doCho", "xeCho", "vitCho", NB, NM, LAI, OM]
DAU = ["xeDau", "xeTruoc", NB, NM]

A = Canh("A", "dauHem", do=DAY, bo=XB, mit=XM, may="still", nhac="len", am="traffic")
A.noi("mit", "Khoan! Khóa cửa chưa chồng?", cam="hoang", mit="hoang@nhau", bo="ngo_ngac@nhau", tieng=[("creak", 0.3)])
A.noi("bo", "Rồi... Hình như rồi.", cam="nghi", nghi=0.2, bo="nghi_ngo@len", mit="nghi_ngo@nhau")

B = Canh("B", "oKhoa", bo=None, mit=None, may="push", nhac="nhe", chuyen="flash")
B.im(1.4, tieng=[("squeak", 0.1), ("squeak", 0.6), ("ding", 1.0)])

C = Canh("C", "nhaSang", do=DAU, bo=CB, mit=YM, may="still", nhac="len")
C.noi("mit", "Còn bếp, tắt chưa?", cam="nghi", mit="nghi_ngo@nhau", bo="ngo_ngac@nhau")
C.im(0.6, bo="hoang@phai", bo_toi=CV, tieng=[("step", 0.0), ("step", 0.25)])
C.im(0.6, do=[*DAU, "tay:bo:-/170,40"], bo="cuoi@nhau", bo_toi=CB, tieng=[("step", 0.0), ("ding", 0.4)])
C.noi("bo", "Bếp lạnh ngắt luôn.", cam="vui", bo="cuoi@nhau", mit="cuoi@nhau", lam_bo="nod")

D = Canh("D", "nhaSang", do=[*DAU, "tay:mit:-/90,-150"], bo=YB, mit=YM, may="still", nhac="len")
D.im(0.7, bo="ngay_tho@xuong", mit="hoang@len", tieng=[("slap", 0.15)])
D.im(0.9, do=[*DAU, "tay:bo:-90,300~/40,310~"], mit_toi=CV, bo="ngay_tho@xuong", mit="hoang@phai", tieng=[("step", 0.0), ("step", 0.25), ("step", 0.5)])

E = Canh("E", "nhaSang", do=["xeDau", "xeTruoc", NB, LAI], bo=YB, mit=None, may="still", nhac="len")
E.noi("bo", "Đủ hết rồi. Đi nha vợ!", cam="vui", bo="cuoi@trai", lam_bo="nod")
E.im(0.7, bo="cuoi@trai", tieng=[("squeak", 0.1), ("squeak", 0.4)])                                 # vit "chit" thay loi vo: Bo tuong vo da "da"

F = Canh("F", "nhaSang", do=["xeXa:mot", "chaiKem@mit", NM, "tay:mit:-140,240/-"], bo=None, mit=[830, 890, 0.92], may="still", nhac="nhe")
F.im(1.6, mit="hoang@trai", lam_mit="jump", tieng=[("honk", 0.0), ("whoosh", 0.3), ("tick", 1.2)])

G = Canh("G", "duongBien", do=["doCho", "xeCho", "vitCho", NB, LAI], bo=XB, mit=None, may="drift", nhac="len", am="car", chuyen="wipe")
G.im(0.9, bo="cuoi@trai", tieng=[("whoosh", 0.1)])
G.noi("bo", "Bữa nay vợ ngoan ghê.", cam="vui", bo="cuoi@trai", lam_bo="nod")
G.im(1.4, bo="ngay_tho@trai", gan=[560, 900, 1.35], tieng=[("squeak", 0.3), ("squeak", 0.9)])
G.noi("bo", "Im re vậy, giận anh hả?", cam="nghi", bo="nghi_ngo@trai")
G.im(2.0, do=["doCho", "xeCho:dung", "vitCho:chom", NB, LAI], bo="hoang@phai", gan=[520, 960, 1.45], nhac="im", tieng=[("creak", 0.1), ("freeze", 0.7), ("tick", 1.2), ("tick", 1.6)])

H = Canh("H", "nhaTrua", do=["kemTrang@mit", NB, "tay:mit:-120,318/-40,330"], bo=[250, 880, 0.95], mit=[810, 960, 0.95], may="still", nhac="nhe", chuyen="fade")
H.im(1.4, bo="hoang@nhau", mit="gian@phai", lam_bo="shiver", mo_hoi="bo", tieng=[("step", 0.0), ("step", 0.25), ("gasp", 0.6)])
H.noi("mit", "Chồng quên gì hông ta?", cam="gian", mit="tinh_bo@nhau", bo="hoang@nhau", mo_hoi="bo")
H.noi("bo", "Quên... kem chống nắng.", cam="hoang", nghi=0.3, bo="cuoi_ngai@xuong", mit="gian@phai", mo_hoi="bo")

LX, LM = XB, [735, 887, 0.78]                                    # vit nhuong cho: Mit ngoi sat lung Bo
I = Canh("I", "nhaTrua", do=["doCho:sau", "xeCho:dung", "vitCho:dat", "kemTrang@mit", NB, NM, "tay:bo:-/190,300"], bo=LX, mit=[1000, 940, 0.78], may="still", nhac="am", chuyen="fade")
I.im(1.0, mit_toi=LM, bo="thuong@nhau", mit="gian@phai", tieng=[("squeak", 0.0), ("boing", 0.35)])
I.im(1.2, do=["doCho:sau", "xeCho:dung", "vitCho:dat", "dayCho:!", "kemTrang@mit", NB, NM, LAI], bo="thuong@nhau", mit="ngo_ngac@xuong", tieng=[("whoosh", 0.1), ("whoosh", 0.5), ("squeak", 0.8)])
I.noi("mit", "Cột em chi vậy?", cam="nung", mit="ngo_ngac@nhau", bo="cuoi@nhau")
I.noi("bo", "Đồ quý phải ràng cho kỹ.", cam="diu", nghi=0.4, bo="thuong@nhau", mit="cuoi_ngai@nhau", tieng=[("heart", 1.6)])

J = Canh("J", "nhaMo", do=["xeXa:hai", "vitCho:nha"], bo=None, mit=None, may="still", nhac="am", chuyen="fade")
J.im(3.4, tieng=[("honk", 0.1), ("whoosh", 0.5), ("creak", 1.7), ("squeak", 2.4)])

TAP = tap(A, B, C, D, E, F, G, H, I, J, hook="MÌNH QUÊN GÌ HÔNG TA?", cau_hoi="Nhà bạn hay quên gì nhất?", ru_gui="Gửi người hay quên nha ♥",
          kieu_cuoi="quen truoc quen sau", kieu_ket="phat hien muon", nhip=108)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
