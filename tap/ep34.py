"""Tap 34: Co nam chuc a (KICH-BAN-TAP-33-37.md)."""
from kit import *

OM = "tay:mit:-150,330/150,330"
GT = dict(bo=[200, 930, 0.85], mit=[560, 890, 0.9])

A = Canh("A", "gocTuAo", do=["lapLanh@mit", "guongLung"], **GT, ao_mit="dam", may="still", nhac="len")
A.noi("bo", "Đầm mới hả vợ?", cam="nghi", bo="nghi_ngo@nhau", mit="cuoi@phai", lam_mit="spin", tieng=[("sparkle", 0.0)])
A.noi("mit", "Đồ xả kho, có năm chục à.", cam="vui", do=["guongLung", "hopAo@mit", OM], mit="cuoi_ngai@nhau", bo="ngo_ngac@nhau")
A.im(1.4, do=["guongLung", "hopAo@mit", OM], mit="cuoi_ngai@nhau", bo="ngay_tho@phai", gan=[760, 960, 1.35], tieng=[("step", 0.1), ("ding", 0.8)])
A.noi("bo", "Rẻ dữ vậy!", cam="vui", bo="ngo_ngac@nhau", mit="cuoi_ngai@nhau")
A.im(1.2, do=["guongLung", "hopAo@mit", OM, "dt:bo@bo", "tay:bo:-/100,240~"], bo="cuoi@do", mit="hoang@nhau", tieng=[("type", 0.1), ("type", 0.6)])

B = Canh("B", "tinDat", bo=None, mit=None, may="still", nhac="nhe", chuyen="flash")
B.im(2.0, tieng=[("ping", 0.1), ("ping", 0.57), ("ping", 1.03)])

PT = ["macGia@mit"]
C = Canh("C", "banTinh", do=[*PT, "dt:bo@bo", "tay:bo:-/110,240"], ao_mit="dam", may="still", nhac="len", chuyen="flash")
C.noi("bo", "Cả xóm đặt ba chục cái.", cam="vui", bo="cuoi@nhau", mit="hoang@nhau")
C.im(1.6, do=[*PT, "mayTinh", "tay:mit:-140,420~,-120,350/-"], bo="ngay_tho@nhau", mit="hoang@xuong", mo_hoi="mit", gan=[560, 1010, 1.15], tieng=[("beep", 0.1), ("beep", 0.4), ("beep", 0.7), ("buzz", 1.1)])
MT = [*PT, "mayTinh:xong"]                                       # may tinh nam yen tren ban toi het canh
C.noi("mit", "Hết... hết hàng rồi chồng.", cam="hoang", do=MT, mit="cuoi_ngai@nhau", mo_hoi="mit", bo="tinh_bo@nhau")
C.noi("bo", "Vậy mẹ lấy cái em mặc.", cam="vui", bo="cuoi@nhau", mit="hoang@nhau", mo_hoi="")
C.im(1.4, do=[*MT, "toTien@bo", "tay:bo:-/150,260", "tay:mit:60,300/-60,300"], bo="cuoi@nhau", mit="hoang@do", lam_mit="away", tieng=[("whoosh", 0.1), ("gasp", 0.6)])
C.noi("mit", "Chín trăm rưỡi lận đó!", cam="gian", giong="to", do=[*MT, "tay:mit:60,300/-60,300"], mit="gian@nhau", bo="ngo_ngac@nhau", lam_mit="jump")

D = Canh("D", "ghiChuBo", bo=None, mit=None, may="push", nhac="im")
D.im(2.0, tieng=[("whoosh", 0.0), ("tick", 0.7), ("tick", 1.2), ("ding", 1.6)])

E = Canh("E", "banTinh", do=[*PT, "dt:bo@bo", "tay:bo:-/110,240"], ao_mit="dam", may="still", nhac="nhe")
E.noi("bo", "Anh thấy cái mác từ nãy.", cam="vui", nghi=0.3, bo="tinh_bo@nhau", mit="hoang@nhau")

HB, HM = [200, 890, 0.88], [880, 890, 0.88]
F = Canh("F", "hienCau", do=["canCau", "hopAo@mit", OM], bo=None, mit=NGOAI_PHAI, ao_mit="dam", may="still", nhac="nhe", chuyen="fade")
F.im(0.9, mit_toi=HM, mit="cuoi_ngai@xuong", tieng=[("step", 0.1), ("step", 0.5)])
F.im(1.1, do=["canCau:lo!", "hopAo:dat@mit"], mit="ngo_ngac@trai", tieng=[("bonk", 0.0), ("boing", 0.2)])   # dat hop cai bich, chau cay rung nen can cau troi ra

G = Canh("G", "hienCau", do=["canCau:lo", "hopAo:dat@mit"], bo=HB, mit=HM, ao_mit="dam", may="still", nhac="nhe")
G.noi("mit", "Cần câu này nhiêu vậy chồng?", cam="nghi", mit="nghi_ngo@nhau", bo="hoang@nhau")
G.im(1.2, bo="hoang@len", mit="tinh_bo@nhau", mo_hoi="bo", gan="bo", tieng=[("tick", 0.1), ("gasp", 0.6)])
G.noi("bo", "...Có ba chục à.", cam="nung", nghi=0.2, bo="cuoi_ngai@len", mit="tinh_bo@nhau", mo_hoi="bo")
G.noi("mit", "Rẻ dữ vậy!", cam="vui", mit="cuoi@nhau", bo="cuoi_ngai@nhau")

H = Canh("H", "hienCau", do=["canCauSau:lo", "hopAo:yen", "dt:cao@mit", "tay:mit:-/190,250"], bo=HB, mit=[760, 940, 0.9], ao_mit="dam", may="still", nhac="len")
H.im(3.2, do=["canCauSau:lo", "hopAo:yen", "dt:cao@mit", "tay:mit:-/190,250", "tay:bo:150,250,60,290/230,170"], bo_toi=[340, 700, 0.88], bo="hoang@phai", mit="cuoi@phai", tieng=[("type", 0.0), ("whoosh", 0.3), ("freeze", 0.75), ("ding", 1.7)])

TAP = tap(A, B, C, D, E, F, G, H, hook="CÁI NÀY CÓ NĂM CHỤC À", cau_hoi="Gửi người hay khai", ru_gui="\"có năm chục à\" nè ♥",
          kieu_cuoi="giau do hut", kieu_ket="dung hinh", nhip=106)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
