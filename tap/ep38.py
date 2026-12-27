"""Tap 38: Ai bam noi com (KICH-BAN-TAP-38-42.md)."""
from kit import *

B, M = [240, 880, 0.95], [840, 880, 0.95]
BAN = ["noiMo", "napNoi@mit", "chenDua@bo", "tay:mit:-/130,270", "tay:bo:-60,330/20,330"]
A = Canh("A", "banCom", do=BAN, bo=B, mit=M, may="still", nhac="nhe")
A.noi("mit", "Chồng chưa bấm nút hả?", cam="gian", mit="nghi_ngo@nhau", bo="ngo_ngac@do", tieng=[("pop", 0.0)])
A.noi("bo", "Anh bấm rồi mà!", cam="vui", bo="hoang@nhau", mit="nghi_ngo@nhau", lam_bo="shiver")

# hoi chieu: moi dua vo mot minh, khong gap nhau
C1 = Canh("B", "bepChieuNau", do=["noi:tat"], bo=[270, 870, 1.0], mit=None, may="drift", nhac="len", chuyen="flash")
C1.im(1.0, do=["noi:bat!", "tay:bo:-/300,316"], bo="cuoi@do", tieng=[("pop", 0.2), ("ding", 0.35)])
C1.im(0.8, do=["noi:sang"], bo="cuoi@len", lam_bo="nod", tieng=[("sparkle", 0.1)])
A2 = Canh("C", "banCom", do=BAN, bo=B, mit=M, may="still", nhac="nhe")
A2.noi("mit", "Em cũng bấm rồi mà!", cam="gian", mit="quat@nhau", bo="ngo_ngac@nhau", lam_mit="jump")
C2 = Canh("D", "bepChieuNau", do=["noi:sang"], bo=None, mit=[800, 870, 1.0], may="drift", nhac="len", chuyen="flash")
C2.im(1.0, do=["noi:tat!", "tay:mit:-230,316/-"], mit="thuong@trai", tieng=[("pop", 0.2), ("te", 0.35)])
C2.im(0.8, do=["noi:tat"], mit="cuoi@len", lam_mit="nod", tieng=[("sparkle", 0.1)])
def luot(ten, ai, bat):
    c = Canh(ten, "bepChieuNau", do=["noi:tat"], bo=[270, 870, 1.0] if ai == "bo" else None, mit=[800, 870, 1.0] if ai == "mit" else None, may="still", nhac="len")
    return c.im(0.42, do=["noi:bat" if bat else "noi:tat", "tay:bo:-/300,316" if ai == "bo" else "tay:mit:-230,316/-"], **{ai: "cuoi@len"}, tieng=[("pop", 0.0), ("ding" if bat else "buzz", 0.08)])
L = [luot("E", "bo", 1), luot("F", "mit", 0), luot("G", "bo", 1), luot("H", "mit", 0)]
A3 = Canh("I", "banCom", do=BAN, bo=B, mit=M, may="push", nhac="im")
A3.im(1.6, bo="ngo_ngac@nhau", mit="ngo_ngac@nhau", tieng=[("freeze", 0.0), ("tick", 0.6), ("tick", 1.0)])
A3.noi("mit", "Em sợ chồng quên thôi.", cam="nung", mit="cuoi_ngai@xuong", bo="xin@nhau")
A3.noi("bo", "Anh cũng sợ vợ quên.", cam="diu", bo="cuoi_ngai@nhau", mit="xin@nhau", nghi=0.35)

T = Canh("J", "bepToiNau", do=["noi:tat"], bo=B, mit=M, may="still", nhac="len", chuyen="wipe")
T.im(0.7, do=["noi:tat", "tay:bo:-/270,316~", "tay:mit:-240,316~/-"], bo="cuoi@do", mit="cuoi@do", tieng=[("whoosh", 0.0)])
T.im(0.7, do=["noi:tat"], bo="hoang@nhau", mit="hoang@nhau", lam_bo="away", lam_mit="away", tieng=[("squeak", 0.0)])
T.noi("mit", "Chồng bấm đi, em nhìn.", cam="nung", mit="tinh_bo@do", bo="ngay_tho@nhau")
T.im(1.2, do=["noi:bat!", "tay:bo:-/316,316", "tay:mit:an/an"], bo="ngay_tho@do", mit="ngo_ngac@do", tieng=[("pop", 0.2), ("ding", 0.35)])
T.noi("bo", "Giờ đừng ai đụng nha.", cam="nghi", do=["noi:sang", "tay:bo:an/an", "tay:mit:an/an"], bo="nghi_ngo@nhau", mit="cuoi@do")
T.im(1.2, do=["noi:sang", "otOt2", "tay:bo:an/an", "tay:mit:an/an"], bo="buon@xuong", mit="buon@xuong", tieng=[("creak", 0.0), ("creak", 0.7)])
T.im(0.9, do=["noi:khoi", "tay:bo:an/an", "tay:mit:an/an"], bo="cuoi@do", mit="cuoi@do", lam_bo="lean", lam_mit="lean", tieng=[("sparkle", 0.1)])
X = Canh("K", "xomTat", bo=None, mit=None, may="still", nhac="im", am="night")
X.im(1.8, tieng=[("tick", 0.3), ("tick", 0.5), ("tick", 0.7), ("tick", 0.9), ("power", 1.25)])
D = Canh("L", "bepToiNau", do=["noi:tat", "toi", "matToi:phai@bo", "matToi:trai@mit"], bo=B, mit=M, may="still", nhac="im", am="night")
D.noi("bo", "Lần này hổng phải anh.", cam="nghi", bo="hoang@nhau", mit="tinh_bo@nhau", nghi=0.5)
N = Canh("M", "banNen", do=["gapCa", "tay:bo:-/92,330", "tay:mit:-92,330/-"], bo=[230, 860, 0.95], mit=[850, 860, 0.95], may="push", nhac="am", am="night", chuyen="fade")
N.im(3.4, bo="cuoi@nhau", mit="cuoi@nhau", tieng=[("dish", 0.5), ("crush", 1.1), ("heart", 2.2)])

TAP = tap(A, C1, A2, C2, *L, A3, T, X, D, N, hook="SAO CƠM CÒN LÀ GẠO?", cau_hoi="Nhà bạn ai hay quên bấm nồi cơm?", ru_gui="Kể tên người đó nha ♥",
          kieu_cuoi="hai nguoi cung dung", kieu_ket="cup dien chen ngang", nhip=100)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
