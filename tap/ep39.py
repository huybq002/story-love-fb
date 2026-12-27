"""Tap 39: Qua nhac nha ben (KICH-BAN-TAP-38-42.md)."""
from kit import *

NB, NM = [320, 930, 0.92], [760, 930, 0.92]
GIUONG = ["goiKe:2", "chanGiuong:1130"]
MEN = "#e8607a"
A = Canh("A", "phongOn", do=[*GIUONG, "khungTuong:rung", "notNhac", "goiBit@bo", "goiBit@mit", "tay:bo:-232,60/232,60", "tay:mit:-232,60/232,60"], bo=NB, mit=NM, may="still", nhac="len", am="night")
A.noi("bo", "Mười một giờ rồi đó!", cam="gian", bo="quat@len", mit="gian@len", lam_bo="shiver", tieng=[("bonk", 0.0)])
A.noi("mit", "Chồng qua nhắc người ta đi.", cam="gian", mit="gian@nhau", bo="tinh_bo@nhau")
A2 = Canh("B", "phongOn", do=[*GIUONG, "khungTuong:rung", "notNhac", "nutMen@bo", "tay:bo:-150,300/150,300"], bo=NB, mit=NM, may="still", nhac="len", am="night")
A2.im(0.8, bo="gian@phai", mit="cuoi@nhau", lam_bo="spring", tieng=[("whoosh", 0.0)], capeH=MEN)
A2.im(0.6, bo_toi=[-340, 930, 0.92], lam_bo="walk", bo="gian@trai", mit="cuoi@trai", tieng=[("step", 0.0), ("step", 0.3)])

def cong(ten, ai):
    kw = dict(bo=[235, 900, 0.95], mit=None) if ai == "bo" else dict(bo=None, mit=[235, 900, 0.95])
    them = ["nutMen@bo"] if ai == "bo" else ["gKep@mit"]
    go = "tay:bo:-/235,130~" if ai == "bo" else "tay:mit:-40,330/235,130~"
    nghi = "tay:bo:-/-" if ai == "bo" else "tay:mit:-40,330/-"
    c = Canh(ten, "congKhuya", do=["cuaBen:dong"], may="still", nhac="len", am="night", **kw)
    x = dict(capeH=MEN) if ai == "bo" else {}
    c.im(0.7, do=["cuaBen:dong", *them, go], **{ai: "gian@phai"}, tieng=[("knock", 0.05)] + ([("knock", 0.35)] if ai == "mit" else []), **x)
    c.im(1.0, do=["cuaBen:mo!", "anhMau", *them, nghi], **{ai: "ngo_ngac@phai"}, tieng=[("creak", 0.1), ("sparkle", 0.6)])
    return c
C = cong("C", "bo")

D = Canh("D", "phongIm", do=["goiKe:2", "chanGiuong:1130", "khungTuong:yen"], bo=None, mit=NM, may="still", nhac="im", am="night")
D.im(1.6, mit="cuoi", lam_mit="nod", tieng=[("sparkle", 0.3)])
E1 = Canh("E", "phongOn", do=["goiKe:2", "chanGiuong:1130", "khungTuong:yen", "loaVong"], bo=None, mit=NM, may="still", nhac="im", am="night")
E1.noi("bo", "A lô. Một hai ba.", mit="ngu", phone=True, giong="to")
E1.im(1.0, mit="hoang@len", lam_mit="jump", tieng=[("freeze", 0.0), ("tick", 0.5)])
E1.noi("mit", "Chồng tui đó hả trời?", cam="gian", mit="hoang@trai")
E1.noi("bo", "Bài này tặng vợ đang ngủ.", mit="gian@len", phone=True, giong="to")
E1.im(1.3, do=["goiKe:2", "chanGiuong:1130", "khungTuong:roi!", "loaVong"], mit="gian@trai", tieng=[("bonk", 0.55)])
E2 = Canh("F", "phongOn", do=["goiKe:2", "chanGiuong:1130", "loaVong", "gKep@mit", "tay:mit:-40,330/-"], bo=None, mit=NM, may="still", nhac="len", am="night")
E2.im(0.6, lam_mit="spring", mit="gian@trai", tieng=[("whoosh", 0.0)])
E2.im(0.9, mit_toi=[-340, 930, 0.92], lam_mit="walk", mit="gian@trai", tieng=[("step", 0.0), ("step", 0.3)])
F = cong("G", "mit")
G = Canh("H", "phongIm", do=["goiKe:2", "chanGiuong:1190"], bo=None, mit=None, may="still", nhac="im", am="night")
G.im(1.0, tieng=[("tick", 0.3)])
G2 = Canh("I", "phongOn", do=["goiKe:2", "chanGiuong:1190", "loaVong"], bo=None, mit=None, may="still", nhac="im", am="night")
G2.noi("mit", "A lô. Tới em chưa?", phone=True, giong="to")
G2.noi("bo", "Chưa, anh còn chín bài.", phone=True, giong="to", may="push")
H = Canh("J", "phongKara", do=["mic:chung", "gKep:dung", "nutMen@bo", "tay:bo:-/222,330", "tay:mit:-222,330/-"], bo=[270, 880, 0.95], mit=[810, 880, 0.95], may="still", nhac="len", chuyen="flash")
H.im(1.1, bo="cuoi@do", mit="gian@do", lam_bo="lean", lam_mit="lean", tieng=[("squeak", 0.1), ("cheer", 0.3)], capeH=MEN)
H.im(1.0, do=["mic:chung", "gKep:dung", "nutMen@bo", "tay:bo:20,330/222,330", "tay:mit:-222,330/-20,330"], bo="cuoi@len", mit="cuoi@len", lam_bo="hop", lam_mit="hop", tieng=[("ding", 0.0), ("ding", 0.35)])
I = Canh("K", "congSang", do=["cuaBen:bang", "nutMen@bo", "tocRoi@bo", "tocRoi@mit", "mic:bo@bo", "gKep@mit", "tay:bo:-/150,330", "tay:mit:-40,330/-"], bo=[210, 900, 0.95], mit=[850, 900, 0.95], may="still", nhac="nhe", chuyen="fade")
I.im(1.5, bo="hoang@nhau", mit="hoang@nhau", lam_bo="jump", lam_mit="jump", tieng=[("hit", 0.1), ("bonk", 0.45)], capeH=MEN)
I.noi("mit", "Người đâu mà khó tính.", cam="gian", mit="tinh_bo@len", bo="tinh_bo@nhau", nghi=0.2)
I.im(1.0, bo="ngo_ngac@xuong", mit="ngo_ngac@trai", tieng=[("sparkle", 0.4)])
I.im(3.2, do=["cuaBen:bang", "denXom:!", "nutMen@bo", "tocRoi@bo", "tocRoi@mit", "mic:keu@bo", "gKep@mit", "tay:bo:-/180,290", "tay:mit:-40,330/-"], bo="cuoi@len", mit="cuoi@nhau", lam_mit="hop", tieng=[("sparkle", 0.1), ("pop", 1.15), ("pop", 1.4), ("pop", 1.65), ("pop", 1.9), ("gasp", 2.2)])

TAP = tap(A, A2, C, D, E1, E2, F, G, G2, H, I, hook="NHÀ BÊN HÁT TỚI KHUYA", cau_hoi="Ai cầm mic là hổng chịu buông?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="noi mot dang lam mot neo", kieu_ket="bi duoi ve", nhip=112)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
