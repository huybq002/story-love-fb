"""Tap 47: Mua roi kia (KICH-BAN-TAP-43-47.md). Gan nhu khong loi."""
from kit import *

SB, SM = [270, 960, 0.86], [810, 960, 0.86]
OM = ["omBo@bo", "omMit@mit", "tay:bo:-150,320/150,320", "tay:mit:-150,320/150,320"]
A = Canh("A", "stMay", do=["dayDo:day", "may:li_540_600_92", "giotMui@bo"], bo=SB, mit=SM, may="still", nhac="len")
A.noi("bo", "Mưa rồi, gom đồ lẹ!", cam="gian", bo="hoang@len", mit="hoang@len", lam_bo="jump", tieng=[("splash", 0.0)])
A.im(0.7, do=["dayDo:giat!", "may:li_540_600_92_220", "tay:bo:-190,-120~,-230,90/190,-120~,230,90", "tay:mit:-190,-120~,-230,90/190,-120~,230,90"], bo="hoang@len", mit="hoang@len", lam_bo="hop", lam_mit="hop", tieng=[("whoosh", 0.0), ("whoosh", 0.3)])
A.im(0.9, do=["dayDo:trong", "may:li_540_600_92_220", *OM], bo_toi=[620, 960, 0.86], mit_toi=[1160, 960, 0.86], bo="hoang@phai", mit="hoang@phai", lam_bo="walk", lam_mit="walk", tieng=[("step", 0.0), ("step", 0.3), ("step", 0.6)])
KB, KM = [270, 880, 0.9], [810, 880, 0.9]
B = Canh("B", "khachNang", do=["dongDo:roi!"], bo=KB, mit=KM, may="still", nhac="nhe", chuyen="wipe")
B.im(1.3, bo="buon@xuong", mit="buon@xuong", lam_bo="nod", lam_mit="nod", tieng=[("slap", 0.15), ("sparkle", 0.7)])
B.noi("mit", "Ủa, nắng lại rồi kìa.", cam="nghi", mit="hoang@len", bo="ngo_ngac@len")
C = Canh("C", "stNang", do=["dayDo:day", "tay:mit:-190,-150,-230,90/-"], bo=SB, mit=SM, may="still", nhac="len", chuyen="wipe")
C.im(0.8, bo="cuoi@len", mit="cuoi@len", tieng=[("pop", 0.1)])
C2 = Canh("D", "stMay", do=["dayDo:day", "may:li>_540_600_92"], bo=SB, mit=SM, may="still", nhac="im")
C2.im(1.1, bo="ngo_ngac@len", mit="ngo_ngac@len", tieng=[("wind", 0.0), ("freeze", 0.55)])
def trong(t): return Canh(t, "khachNang", do=["omBo@bo", "omMit@mit", "tay:bo:-150,320/150,320", "tay:mit:-150,320/150,320", "tocRoi@bo", "tocRoi@mit"], bo=KB, mit=KM, may="still", nhac="len").im(0.5, bo="hoang@len", mit="hoang@len", lam_bo="shiver", tieng=[("ding", 0.0)])
def ngoai(t): return Canh(t, "stMay", do=["dayDo:trong", "may:li_540_600_92_220", *OM, "tocRoi@bo", "tocRoi@mit"], bo=SB, mit=SM, may="still", nhac="len").im(0.5, bo="gian@len", mit="gian@len", lam_mit="shiver", tieng=[("splash", 0.0)])
L = [trong("E"), ngoai("F"), trong("G"), ngoai("H")]
L[-1].noi("mit", "Nó canh mình đó chồng.", cam="gian", mit="nghi_ngo@len", bo="gian@len", do=["dayDo:trong", "may:li_540_600_92", *OM, "tocRoi@bo", "tocRoi@mit"], nghi=0.2)
CAN = "canCau43:430_1200_830_690"
S = Canh("I", "sauCua", do=[CAN, "tay:bo:-/200,300", "tay:mit:an/an"], bo=[255, 1000, 0.8], mit=[285, 640, 0.76], may="still", nhac="nhe", chuyen="wipe", tren="bo")
S.im(0.8, bo="nghi_ngo@phai", mit="nghi_ngo@phai", tieng=[("tick", 0.1), ("tick", 0.5)])
S.im(1.4, do=[CAN, "may:sang>_830_590_84_170", "tay:bo:-/200,300", "tay:mit:an/an"], bo="ngo_ngac@phai", mit="ngo_ngac@phai", tieng=[("whoosh", 0.0), ("sparkle", 0.5), ("splash", 0.8)])
GIU = [CAN, "may:cuoi_830_590_84_170", "tay:bo:-/200,300", "tay:mit:an/an"]
S.noi("bo", "Nó khoái vớ của anh.", cam="vui", do=GIU, bo="cuoi@phai", mit="ngo_ngac@phai")
S.im(1.2, bo="tinh_bo@len", mit="tinh_bo@xuong", do=GIU, lam_bo="nod", tieng=[("sparkle", 0.3)])
V = Canh("J", "vuonRau", do=["canCau43:350_1090_540_790", "may:cuoi_540_660_80_330", "roRau@mit", "tay:bo:-/240,280", "tay:mit:-/150,290"], bo=[190, 900, 0.76], mit=[885, 900, 0.76], may="still", nhac="len", chuyen="wipe")
V.im(2.6, bo="cuoi@trai", mit="cuoi@xuong", lam_bo="walk", lam_mit="walk", tieng=[("water", 0.1), ("pop", 0.6), ("pop", 1.0), ("pop", 1.4), ("pop", 1.8)])
GD = "tay:bo:-205,-40,-230,150/205,-40,230,150"
GD2 = "tay:mit:-205,-40,-230,150/205,-40,230,150"
G = Canh("K", "stNang", do=["gheNam", "coVo", "may:cuoi_548_606_70_150", "mepGhe", GD, GD2], bo=[250, 1000, 0.8], mit=[830, 1000, 0.8], may="still", nhac="nhe", chuyen="fade")
G.im(1.3, bo="cuoi", mit="cuoi", tieng=[("sparkle", 0.2)])
G.noi("mit", "Nó cũng dễ thương mà.", cam="nung", mit="cuoi", bo="cuoi")
G.im(1.4, do=["gheNam", "coVo", "may:huyt_548_606_70", "mepGhe", "notHuyt", "toiTroi:!", GD, GD2], bo="nghi_ngo@len", mit="nghi_ngo@len", tieng=[("whistle", 0.05)])
Z = Canh("L", "stMay", do=["bayMay", "coVo", *OM], bo=[250, 1000, 0.82], mit=[830, 1000, 0.82], may="still", nhac="len", am="rain")
Z.im(3.4, bo="khoc", mit="khoc", lam_bo="shiver", lam_mit="shiver", tieng=[("thunder", 0.1), ("splash", 0.9), ("boing", 1.6)])

TAP = tap(A, B, C, C2, *L, S, V, G, Z, hook="GOM ĐỒ LẸ, MƯA KÌA!", cau_hoi="Nhà bạn ai chạy ra gom đồ?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="bi dam may choc", kieu_ket="keo ca bay toi", nhip=112)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
