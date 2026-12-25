"""Tap 31: Bua nay hong hoi (KICH-BAN-TAP-29-32.md)."""
from kit import *

OM_BAP, BOC = "tay:bo:-130,330/100,330", "tay:bo:-130,330/40,150,150,300~"
OM_THAP = "tay:bo:-130,400/100,400"
CO = "tay:mit:-/152,160,190,250~"
def do(gio, bap="bapRang:an@bo", tay=BOC, co="coMa@mit", them=()): return [f"dongHoTreo:{gio}", "loCuon@mit", co, *them, bap, tay, CO if co == "coMa@mit" else CO.replace("~", "")]

A = Canh("A", "gocTrangDiem", do=do("1800"), ao_bo="pj", ao_mit="pj", may="drift", nhac="len")
A.noi("mit", "Năm phút nữa em xong!", cam="hoang", mit="hoang@phai", bo="cuoi@nhau", tieng=[("crush", 0.3)])
A.noi("bo", "Ừ, từ từ thôi vợ.", cam="vui", bo="cuoi@nhau", mit="hoang@phai", do=do("1800", "bapRang@bo", OM_BAP))
A.im(1.4, do=do("1800>1830"), bo="tinh_bo@len", mit="hoang@phai", tieng=[("whoosh", 0.05), ("crush", 0.5), ("crush", 1.0)])
A.noi("mit", "Năm phút nữa thiệt nè!", cam="hoang", do=do("1830"), mit="xin@nhau", bo="cuoi@nhau", lam_mit="hop")
A.noi("bo", "Cứ thong thả.", cam="vui", do=do("1830", "bapRang@bo", OM_BAP), bo="cuoi_ngai@nhau", mit="ngay_tho@phai")
A.im(1.6, do=do("1830", "bapRang@bo", OM_BAP, "coMa:khung@mit"), mit="nghi_ngo@nhau", bo="ngay_tho@len", gan="mit", tieng=[("freeze", 0.0), ("tick", 0.6), ("tick", 1.1)])
A.noi("mit", "Sao bữa nay hổng hối?", cam="nghi", mit="nghi_ngo@nhau", bo="hoang@thang", mo_hoi="bo")
A.noi("bo", "Đâu có gì đâu.", cam="hoang", do=do("1830", "bapRang@bo", OM_BAP, "coMa:khung@mit", ["thiepLo@bo"]), bo="cuoi_ngai@trai", mit="nghi_ngo@do")
A.im(1.2, do=do("1830", "bapRang@bo", "tay:bo:-130,330~/130,330~", "coMa:khung@mit", ["thiepLo@bo"]), bo="hoang@xuong", mit="ngo_ngac@do", lam_bo="shiver", tieng=[("squeak", 0.1), ("squeak", 0.6)])

B = Canh("B", "thiepCuoi", bo=None, mit=None, may="push", nhac="im", chuyen="flash")
B.im(1.8, tieng=[("slap", 0.0), ("freeze", 0.3)])

C = Canh("C", "gocTrangDiem", do=["dongHoTreo:1830", "loCuon@mit", "bapRang@bo", OM_BAP], ao_bo="pj", ao_mit="pj", may="still", nhac="len", chuyen="flash")
C.noi("mit", "Tám giờ? Chồng nói sáu giờ!", cam="gian", giong="to", mit="quat@nhau", bo="hoang@nhau", lam_mit="jump", mo_hoi="bo", tieng=[("hit", 0.0)])
C.noi("bo", "Anh làm chồng em lâu rồi.", cam="diu", bo="tinh_bo@thang", mit="gian@nhau", mo_hoi="", nghi=0.2)

D = Canh("D", "tiecTan", ao_bo="work", ao_mit="dress", bo=[330, 880, 0.95], mit=[750, 880, 0.95], may="drift", nhac="lang", chuyen="fade")
D.im(1.5, bo="tinh_bo@thang", mit="cuoi_ngai@nhau", mo_hoi="mit", tieng=[("wind", 0.1), ("tick", 0.8)])

E = Canh("E", "gocTrangDiem", do=["dongHoTreo:1830>1900", "loCuon@mit", "bapRang@bo", OM_BAP], ao_bo="pj", ao_mit="pj", may="still", nhac="len", chuyen="fade")
E.im(1.0, mit="gian@phai", bo="cuoi_ngai@nhau", tieng=[("whoosh", 0.1), ("tick", 0.8)], puff="w")
E.im(0.8, do=["dongHoTreo:1900", "loCuon@mit", "bapRang@bo", OM_BAP], mit="ngo_ngac@len", bo="cuoi@nhau", tieng=[("ding", 0.1)])
E.noi("mit", "Vậy là em xong sớm!", cam="vui", giong="to", mit="cuoi@nhau", bo="cuoi@nhau", lam_mit="hop")

NANH = "tay:mit:-116,300,-210,250/116,300,210,250"
F = Canh("F", "cuaNha", do=["vunBap@bo", "bapRang:thap@bo", OM_THAP], ao_bo="pj", ao_mit="dress", may="drift", nhac="len", chuyen="wipe")
F.im(1.2, mit="cuoi", bo="ngo_ngac@nhau", lam_mit="spin", tieng=[("whoosh", 0.0), ("sparkle", 0.4)])
F.im(0.8, do=["vunBap@bo", "bapRang:thap@bo", OM_THAP, NANH], mit="cuoi@nhau", bo="thuong@nhau", tieng=[("ding", 0.2)])
F.noi("mit", "Đi thôi chồng!", cam="vui", mit="cuoi@nhau", bo="ngo_ngac@nhau", lam_mit="nod")
F.im(1.6, bo="hoang@xuong", mit="nghi_ngo@nhau", tieng=[("freeze", 0.0), ("tick", 0.6), ("tick", 1.1)])
F.noi("bo", "...Năm phút nữa anh xong.", cam="buon", bo="cuoi_ngai@nhau", mit="tinh_bo@nhau", mo_hoi="bo", nghi=0.2)
F.di_ra("bo", "trai", 0.6, do=["vunBap@bo", NANH], bo="hoang@trai", mit="ngo_ngac@nhau", tieng=[("whoosh", 0.0), ("step", 0.1), ("step", 0.35)])

G = Canh("G", "gocTrangDiem", do=["dongHoTreo:1900>1930", "bapRang:an", "tay:mit:-130,330/40,150,150,300~"], bo=None, mit=TRAI, ao_mit="dress", may="push", nhac="len", chuyen="wipe")
G.im(3.0, mit="tinh_bo@len", tieng=[("whoosh", 0.1), ("crush", 0.5), ("crush", 1.1), ("crush", 1.7)])

TAP = tap(A, B, C, D, E, F, G, hook="CHỒNG BỖNG HỔNG HỐI", cau_hoi="Nhà bạn ai hay \"năm phút nữa\"?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="noi mot dang lam mot neo", kieu_ket="quay lai cau dau", nhip=116)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True                                            # doi canh khong co nguoi (tay dang cam do)
