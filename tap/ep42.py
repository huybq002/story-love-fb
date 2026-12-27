"""Tap 42: Em co gi khac hong (KICH-BAN-TAP-38-42.md). Cai kep do nam tren tai Bo tu dau toi cuoi."""
from kit import *

K = "kepDo@bo"
R = "notRuoi@mit"
XAT = ["dtChup@bo", "tay:bo:-/200,215", "thotRau@mit", "tay:mit:-62,352/104,346~"]
A = Canh("A", "sanPhoi", do=["dayPhoi:giu", K, R, "tay:bo:120,228/300,228", "tay:mit:an/an"], bo=[280, 860, 0.95], mit=[800, 860, 0.95], may="still", nhac="len")
A.noi("mit", "Em có gì khác hông chồng?", cam="nung", mit="cuoi@nhau", bo="ngay_tho@nhau", lam_mit="nod", tieng=[("sparkle", 0.0)])
A.im(1.3, do=["dayPhoi:roi!", K, R, "tay:mit:an/an"], bo="hoang@nhau", mit="ngay_tho@nhau", mo_hoi="bo", tieng=[("freeze", 0.0), ("splash", 0.4), ("tick", 0.9)])
A.noi("bo", "Có! Em... cao hơn.", cam="nghi", do=["dayPhoi:roi", K, R, "tay:mit:an/an"], bo="cuoi_ngai@len", mit="ngay_tho@nhau", mo_hoi="bo")
A.im(1.0, bo="cuoi_ngai@nhau", mit="nghi_ngo@nhau", tieng=[("buzz", 0.1)], mo_hoi="bo")
B = Canh("B", "bepTrua", do=[K, R, *XAT], bo=[270, 880, 0.9], mit=[800, 870, 0.95], may="still", nhac="nhe", chuyen="wipe")
B.im(0.8, bo="nghi_ngo@phai", mit="thuong@xuong", lam_bo="sneak", tieng=[("tick", 0.1), ("step", 0.4)])
S = Canh("C", "soHinh", bo=None, mit=None, may="hand", nhac="nhe")
S.im(1.2, tieng=[("beep", 0.1), ("tick", 0.6)])
B2 = Canh("D", "bepTrua", do=[K, R, *XAT], bo=[270, 880, 0.9], mit=[800, 870, 0.95], may="still", nhac="nhe")
B2.noi("bo", "Em thở kiểu mới hả?", cam="nghi", bo="ngo_ngac@phai", mit="tinh_bo@xuong")
B2.noi("mit", "Chồng còn một lần thôi.", cam="gian", do=[K, R, "dtChup@bo", "tay:bo:-/200,215", "thotRau@mit", "tay:mit:-62,352/104,346"], mit="gian@nhau", bo="hoang@phai", mo_hoi="bo", nghi=0.2)
CAM = "tay:bo:-70,190,-150,300/70,190,150,300"
C = Canh("E", "hienNang", do=["gheCon", "roKhan:mo", K, R, CAM], bo=[290, 870, 0.95], mit=[790, 870, 0.95], may="still", nhac="nhe", chuyen="fade")
C.im(1.4, bo="ngay_tho@nhau", mit="nghi_ngo@nhau", tieng=[("tick", 0.3), ("tick", 0.9)])
C.im(1.1, bo="ngay_tho@phai", mit="cuoi_ngai@xuong", gan=[560, 900, 1.2], tieng=[("heart", 0.2)])
E = Canh("F", "hienCam", do=["gheCon", "roKhan:mo", K, R], bo=[310, 870, 0.95], mit=[770, 870, 0.95], may="still", nhac="am")
E.noi("bo", "Chỗ này có nốt ruồi nè.", cam="diu", do=["gheCon", "roKhan:mo", K, R, "tay:bo:-/240,120"], bo="ngo_ngac@phai", mit="ngo_ngac@nhau")
E.noi("mit", "Có từ hồi cưới lận.", cam="nung", do=["gheCon", "roKhan:mo", K, R], mit="cuoi_ngai@len", bo="cuoi_ngai@nhau", nghi=0.2)
E.im(1.4, do=["gheCon", "roKhan:mo", K, R, "tay:bo:-215,-90~,-250,120/-", "tay:mit:-14,330~/14,330~"], bo="buon@len", mit="buon@xuong", tieng=[("squeak", 0.2)])
E.noi("mit", "Em đâu có gì khác.", cam="buon", giong="diu", do=["gheCon", "roKhan:mo", K, R, "tay:mit:-14,330/14,330"], mit="buon@xuong", bo="ngo_ngac@nhau", nghi=0.35)
E.noi("mit", "Bữa giờ chồng toàn ngó điện thoại.", cam="buon", giong="diu", mit="buon@nhau", bo="xin@nhau", gan=[640, 900, 1.2], nghi=0.5)
E.im(1.3, do=["gheCon", "roKhan:bo!", K, R, "tay:bo:-/170,380"], bo="buon@xuong", mit="ngo_ngac@xuong", tieng=[("pop", 0.4), ("slap", 0.9)])
E.im(1.2, do=["gheCon", "roKhan:day", K, R, CAM], bo_toi=[350, 870, 0.95], bo="thuong@phai", mit="cuoi_ngai@nhau", tieng=[("squeak", 0.1), ("heart", 0.6)])
E.noi("bo", "Vậy anh có gì khác hông?", cam="nung", bo="cuoi@phai", mit="ngo_ngac@nhau")
E.im(1.7, do=["gheCon", "roKhan:day", K, R, CAM, "tay:mit:-190,120/190,120"], bo="ngay_tho@phai", mit="hoang@nhau", mo_hoi="mit", tieng=[("freeze", 0.0), ("tick", 0.6), ("tick", 1.1)])
E.noi("mit", "Có! Chồng... cao hơn.", cam="nghi", do=["gheCon", "roKhan:day", K, R, CAM], mit="cuoi_ngai@len", bo="ngo_ngac@phai", mo_hoi="mit", nghi=0.4)
G = Canh("G", "guongTam", do=[K, R, "banChai@bo", "tay:bo:-/170,150", "tay:mit:-100,330/100,330"], bo=[310, 900, 0.88], mit=[770, 900, 0.88], ao_bo="pj", ao_mit="pj", may="still", nhac="nhe", chuyen="fade")
G.im(0.9, bo="ngay_tho", mit="cuoi", tieng=[("water", 0.0)])
G.im(0.8, bo="hoang@phai", mit="ngay_tho", tieng=[("freeze", 0.0)])
G.im(3.0, do=[K, R, "banChai@bo", "khanChe@mit", "tay:bo:-/170,150", "tay:mit:-216,120/216,120"], bo="tinh_bo@phai", mit="hoang@phai", tieng=[("tick", 0.1), ("whoosh", 0.4), ("tick", 0.8), ("squeak", 1.4)])

TAP = tap(A, B, S, B2, C, E, G, hook="EM CÓ GÌ KHÁC HÔNG?", cau_hoi="Ai hay hỏi bạn câu này?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="doan mo trat lat", kieu_ket="phat hien muon", nhip=98)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
