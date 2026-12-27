"""Tap 41: Mot con muoi (KICH-BAN-TAP-38-42.md)."""
from kit import *

NB, NM = [300, 930, 0.92], [780, 930, 0.92]                     # nam
DB, DM = [320, 890, 0.92], [760, 890, 0.92]                     # dung tren nem
def toi(b, m, *x): return ["goiKe:2", "menXanh:1110", *x, "toi", f"matToi:{b}@bo", f"matToi:{m}@mit"]
GIO = "tay:bo:-/215,-20,190,150"

A = Canh("A", "giuongMuoi", do=[*toi("phai", "trai"), "voVe", "muoi:540_800"], bo=NB, mit=NM, may="still", nhac="im", am="night")
A.noi("bo", "Nó kìa!", cam="nghi", bo="hoang@nhau", mit="hoang@nhau", tieng=[("buzz", 0.0)])
B = Canh("B", "giuongMuoi", do=["nemDung", "depBo:cao@bo", "muoiDau:no@mit", GIO], bo=DB, mit=DM, may="still", nhac="len", chuyen="flash")
B.im(1.2, bo="quat@trai", mit="quat@phai", lam_bo="jump", lam_mit="jump", tieng=[("pop", 0.0), ("whoosh", 0.1), ("tick", 0.8)])
C = Canh("C", "giuongMuoi", do=[*toi("len", "len"), "voVe", "muoi:560_620"], bo=NB, mit=NM, may="still", nhac="im", am="night")
C.im(0.9, bo="hoang@len", mit="hoang@len", tieng=[("pop", 0.0), ("buzz", 0.3)])
C.noi("mit", "Ngay tai em nè!", cam="gian", do=[*toi("phai", "len"), "voVe", "muoi:560_620_600_860!"], mit="hoang@len", bo="hoang@nhau")
D = Canh("D", "giuongMuoi", do=["nemDung", "depBo:cao@bo", "muoiDau:tran@mit", GIO], bo=DB, mit=DM, may="still", nhac="nhe", chuyen="flash")
D.im(0.9, bo="quat@phai", mit="ngo_ngac@len", tieng=[("pop", 0.0), ("freeze", 0.2)])
D.im(1.1, bo="gian@phai", mit="tinh_bo@nhau", lam_mit="no", tieng=[("tick", 0.1), ("tick", 0.6)])
D.noi("mit", "Chồng thử coi.", cam="nghi", mit="gian@nhau", bo="hoang@phai", nghi=0.3)
D.im(1.0, do=["nemDung", "depBo:thap@bo", "hoiThoi", "muoiDau:tran@mit", "tay:bo:-/180,320"], bo="xin@phai", mit="tinh_bo@nhau", tieng=[("wind", 0.0)])
D.im(0.8, do=["nemDung", "depBo:thap@bo", "muoi:770_790_335_912!", "tay:bo:-/180,320"], bo="ngo_ngac@phai", mit="ngo_ngac@trai", tieng=[("whoosh", 0.0)])
D.im(0.8, do=["nemDung", "depBo:thap@bo", "muoiDau:mui@bo", "tay:bo:-/180,320", "tay:mit:-250,-60/-"], bo="hoang@xuong", mit="gian@nhau", tieng=[("tick", 0.2)])
D.im(0.8, do=["nemDung", "depBo:thap@bo", "saoDanh@bo", "muoi:330_900_540_520!", "tay:bo:-/180,320", "tay:mit:-420,70,-260,190/-"], bo="khoc", mit="quat@nhau", lam_bo="shiver", tieng=[("slap", 0.0), ("hit", 0.02)])
D.noi("bo", "Sao em hổng thổi?", cam="buon", do=["nemDung", "depBo:thap@bo", "muiDo@bo", "saoDanh@bo", "muoi:540_520", "tay:bo:-/180,320"], bo="buon@nhau", mit="ngo_ngac@nhau")
D.noi("mit", "Em quên.", cam="nung", mit="cuoi_ngai@len", bo="tinh_bo@nhau", nghi=0.3)
E = Canh("E", "sofaKhuya", do=["menXanh:1150_1480", "taySofa", "muiDo@bo"], bo=[310, 940, 0.92], mit=[770, 940, 0.92], may="still", nhac="nhe", am="night", chuyen="wipe")
E.im(0.9, bo="ngu", mit="ngu", tieng=[("snore", 0.1)])
E.im(0.9, do=["menXanh:1150_1480", "taySofa", "muiDo@bo", "voVe", "muoi:1180_500_540_760!"], bo="hoang@len", mit="hoang@len", tieng=[("buzz", 0.1)])
F = Canh("F", "trongTu", do=["muiDo@bo", "toi", "matToi:phai@bo", "matToi:trai@mit", "matNho:!"], bo=[290, 960, 0.92], mit=[790, 960, 0.92], may="still", nhac="im", am="night")
F.im(2.2, bo="hoang@nhau", mit="hoang@nhau", tieng=[("creak", 0.0), ("tick", 0.6), ("squeak", 1.05), ("freeze", 1.4)])
F.noi("mit", "Thôi, cho nó cái phòng!", cam="gian", do=["muiDo@bo", "toi", "matToi:trai@bo", "matToi:xuong@mit", "matNho:mo"], mit="gian@do", bo="hoang@do")
G = Canh("G", "hienMung", do=["menXanh:1180_1480", "muiDo@bo", "mung"], bo=[330, 960, 0.9], mit=[750, 960, 0.9], may="drift", nhac="nhe", am="night", chuyen="fade")
G.im(1.8, bo="cuoi@len", mit="cuoi@len", tieng=[("sparkle", 0.4)])
G.noi("bo", "Vậy là mình thắng rồi.", cam="vui", bo="cuoi@nhau", mit="cuoi@nhau", nghi=0.3)
H = Canh("H", "muoiNgu", bo=None, mit=None, may="push", nhac="nhe", am="night", chuyen="fade")
H.im(3.4, tieng=[("snore", 0.3), ("snore", 1.7)])

TAP = tap(A, B, C, D, E, F, G, H, hook="CÓ CON MUỖI TRONG PHÒNG", cau_hoi="Ai hay kêu bạn dậy bắt muỗi?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="chuyen nho xiu lam lon", kieu_ket="ke gay chuyen thang", nhip=108)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
