"""Tap 37: Toi dau hem roi (KICH-BAN-TAP-33-37.md)."""
from kit import *

TOC, DUA = "tocDo@bo", "duaLeo:5@mit"
NGHE = "tay:bo:-/235,130,240,260"
A = Canh("A", "tiemToc", do=[TOC, "dtTai:bo@bo", "tongDo", NGHE], bo=[520, 900, 1.0], mit=None, ao_bo="khan", may="still", nhac="len", am="hum")
A.noi("bo", "Anh tới đầu hẻm rồi vợ!", cam="vui", bo="cuoi@trai", tieng=[("squeak", 0.0)])
A.im(1.2, do=[TOC, "dtTai:bo@bo", "tongDo", "tay:bo:150,140,60,330/235,130,240,260"], bo="hoang@phai", tieng=[("buzz", 0.0), ("buzz", 0.5)])
A.noi("bo", "Cơm chín chưa vợ?", cam="nung", do=[TOC, "dtTai:bo@bo", "tongDo", NGHE], bo="ngay_tho@trai")

B = Canh("B", "bepLanh", do=["goiKeSofa", "namSofa", DUA, "dtTai:mit@mit", "tay:mit:-235,130,-240,260/an"], bo=None, mit=[320, 990, 0.9], may="drift", nhac="len", chuyen="flash")
B.noi("mit", "Chín rồi, em đang dọn nè.", cam="nung", mit="tinh_bo@len")
B.im(1.4, mit="tinh_bo@phai", tieng=[("wind", 0.0), ("tick", 0.6), ("tick", 1.0)])
B.noi("mit", "Về lẹ nha, canh nguội đó.", cam="nung", mit="cuoi@trai")
B.im(0.6, do=["goiKeSofa", DUA], mit_toi=[420, 930, 0.95], mit="hoang@trai", lam_mit="jump", tieng=[("beep", 0.0), ("gasp", 0.2)])

C = Canh("C", "tiemToc", do=[TOC, "tongDo"], bo=[520, 900, 1.0], mit=None, ao_bo="khan", may="still", nhac="len")
C.im(0.6, bo="hoang@phai", lam_bo="jump", tieng=[("beep", 0.0), ("gasp", 0.2)])

D = Canh("D", "phoChay", do=["khanBay@bo", TOC, "tay:bo:-150,250~/150,250~"], bo=[430, 880, 1.0], mit=None, ao_bo="khan", may="hand", nhac="len", am="traffic", chuyen="wipe")
D.im(1.6, bo="hoang@phai", lam_bo="walk", mo_hoi="bo", tieng=[("step", 0.0), ("step", 0.3), ("step", 0.6), ("step", 0.9), ("step", 1.2)])

QB, QM = [265, 880, 0.95], [815, 880, 0.95]
E = Canh("E", "quanCom", do=[TOC, DUA], bo=NGOAI_TRAI, mit=NGOAI_PHAI, ao_bo="khan", may="still", nhac="len", am="traffic", chuyen="wipe")
E.im(1.4, bo_toi=QB, mit_toi=QM, bo="hoang@trai", mit="hoang@phai", mo_hoi="bo mit", tieng=[("step", 0.0), ("step", 0.3), ("hit", 0.6), ("sizzle", 0.8)])
E.noi("bo", "Thêm bì nha cô, vợ con thích.", cam="vui", bo="cuoi@trai", mit="hoang@phai", mo_hoi="")
E.noi("mit", "Thêm trứng nha cô, chồng con thích.", cam="vui", mit="cuoi@phai", bo="cuoi@trai")
E.im(0.9, bo="ngo_ngac@trai", mit="ngo_ngac@phai", nhac="im", tieng=[("freeze", 0.0)])
E.im(1.3, do=[TOC, "duaLeo:4@mit", "duaRoi:!"], bo="hoang@nhau", mit="hoang@nhau", tieng=[("creak", 0.0), ("slap", 0.4), ("tick", 0.9)])
E.noi("mit", "Đầu hẻm nhà mình đây hả?", cam="gian", do=[TOC, "duaLeo:4@mit", "duaRoi"], mit="nghi_ngo@nhau", bo="hoang@nhau")
E.noi("bo", "Canh em nấu đây hả?", cam="nghi", bo="nghi_ngo@nhau", mit="hoang@nhau")
E.im(1.0, do=[TOC, "duaLeo:4@mit", "duaRoi", "hopCom:dong"], bo="ngo_ngac@xuong", mit="ngo_ngac@xuong", tieng=[("dish", 0.0), ("tick", 0.6)])
E.im(1.0, bo="cuoi@nhau", mit="cuoi@nhau", lam_bo="nod", lam_mit="nod", tieng=[("squeak", 0.2), ("squeak", 0.5)])

BB, BM = [270, 890, 0.92], [810, 890, 0.92]
F = Canh("F", "banQuan", do=[TOC, "duaLeo:4@mit", "hopCom:mo", "gapQua", "tay:bo:-/185,185", "tay:mit:-185,250/-"], bo=BB, mit=BM, ao_bo="khan", may="drift", nhac="am", chuyen="fade")
F.im(2.0, do=[TOC, "duaLeo:4@mit", "hopCom:mo", "gapQua", "tay:bo:-/185,185", "tay:mit:-185,250/-"], bo="thuong@nhau", mit="cuoi@nhau", tieng=[("dish", 0.2), ("heart", 0.8), ("heart", 1.4)])

G = Canh("G", "manChiHai", bo=None, mit=None, may="still", nhac="im")
G.im(1.4, tieng=[("ring", 0.0), ("ring", 0.7)])

H = Canh("H", "banQuan", do=[TOC, "duaLeo:4@mit", "hopCom:mo"], bo=BB, mit=BM, ao_bo="khan", may="still", nhac="im")
H.im(1.4, bo="hoang@nhau", mit="hoang@nhau", tieng=[("freeze", 0.0), ("tick", 0.6), ("tick", 1.0)])
H.noi("mit", "Dạ, tới đầu hẻm rồi chị!", cam="vui", nhac="len", do=[TOC, "duaLeo:4@mit", "hopCom:mo", "dtTai:mit@mit", "tay:mit:-235,130,-240,260/-"], mit="cuoi_ngai@len", bo="cuoi_ngai@nhau")
H.im(0.8, do=[TOC, "duaLeo:3@mit", "duaRoi:!", "hopTay:bo@bo", "hopTay:mit@mit", "tay:bo:-120,290/120,290", "tay:mit:-120,290/120,290"], bo_toi=NGOAI_TRAI, mit_toi=NGOAI_PHAI, bo="hoang@trai", mit="hoang@phai", tieng=[("whoosh", 0.0), ("step", 0.1), ("step", 0.4)])

I = Canh("I", "banQuan", do=["duaRoi"], bo=None, mit=None, may="push", nhac="nhe")
I.im(2.7, gan=[620, 1010, 1.3], tieng=[("slap", 0.1), ("tick", 0.9), ("ding", 1.7)])

TAP = tap(A, B, C, D, E, F, G, H, I, hook="ANH TỚI ĐẦU HẺM RỒI", cau_hoi="Gửi người hay", ru_gui="\"tới đầu hẻm rồi\" nè ♥",
          kieu_cuoi="ca hai cung xao", kieu_ket="quay lai cau dau", nhip=110)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
