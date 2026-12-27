"""Tap 46: Cho em mot mieng (KICH-BAN-TAP-43-47.md)."""
from kit import *

XB, XM = [262, 900, 0.8], [850, 900, 0.8]
A = Canh("A", "xeHuTieu43", bo=XB, mit=XM, may="still", nhac="len", am="night")
A.noi("mit", "Em hổng ăn đâu nha.", cam="nung", do=["tay:mit:-170,270~/170,270~"], mit="hoang@trai", bo="nghi_ngo@nhau", tieng=[("ding", 0.0)])
A.im(1.5, do=["haiNgon:!@bo", "tay:bo:an/-"], bo="tinh_bo@nhau", mit="ngay_tho@trai", tieng=[("pop", 0.2), ("ding", 0.8)])
BB, BM = [270, 880, 0.92], [810, 880, 0.92]
DUA = ["duaBo@bo", "tay:bo:-/205,260"]
B = Canh("B", "banNhua", do=["to:440_1385_100_86_khoi", *DUA], bo=BB, mit=BM, may="still", nhac="len", am="night", chuyen="wipe")
B.im(0.9, bo="cuoi@do", mit="ngay_tho@do", tieng=[("dish", 0.0)])
B.noi("mit", "Cho em một miếng thôi.", cam="nung", mit="xin@nhau", bo="ngo_ngac@nhau")
B.im(1.9, do=["to:690_1385_50_86", "soiDai@mit", *DUA, "tay:mit:-190,440/-"], mit="cuoi@xuong", bo="hoang@phai", tieng=[("squeak", 0.0), ("water", 0.3), ("squeak", 0.9)])
B.noi("bo", "Miếng của vợ dài dữ.", cam="nghi", bo="tinh_bo@nhau", mit="ngay_tho@nhau", do=["to:690_1385_50_86", *DUA])
B.im(0.8, do=["toHupMit@mit", *DUA, "tay:mit:-128,300/128,300"], mit="cuoi@xuong", bo="hoang@phai", tieng=[("water", 0.0)])
B.im(0.7, do=["to:690_1385_0_86_bong", *DUA], mit="cuoi@len", bo="buon@do", tieng=[("dish", 0.0), ("ding", 0.2)])
B.noi("mit", "Tại tô này ít quá đó.", cam="nung", mit="cuoi_ngai@nhau", bo="tinh_bo@nhau", nghi=0.15)
B.im(1.2, do=["to:690_1385_0_86", "toOmBo@bo", "tay:bo:-128,330/128,330"], bo="cuoi@nhau", mit="hoang@nhau", lam_bo="hop", tieng=[("whoosh", 0.0), ("sparkle", 0.4)])
B.noi("bo", "Anh kêu hai tô lận.", cam="vui", bo="cuoi@len", mit="hoang@nhau")
B.im(0.9, mit_toi=[740, 880, 0.92], mit="ngo_ngac@do", bo="nghi_ngo@nhau", tieng=[("creak", 0.05), ("sparkle", 0.4)])
B.noi("mit", "Cho em một miếng thôi.", cam="nung", mit="cuoi@nhau", bo="khoc", nghi=0.3)
C = Canh("C", "hemTrang", do=["bungXep@bo", "bungTron43@mit", "tay:mit:-120,300/120,300"], bo=[270, 900, 0.88], mit=[790, 900, 0.88], may="still", nhac="nhe", am="night", chuyen="fade")
C.im(1.0, bo="buon", mit="cuoi@len", lam_bo="walk", lam_mit="walk", tieng=[("step", 0.0), ("step", 0.4), ("creak", 0.6)])
C.im(1.0, bo="buon@xuong", mit="xin@nhau", lam_bo="walk", lam_mit="walk", tieng=[("creak", 0.0), ("step", 0.3)])
D = Canh("D", "bepMi", do=["to:400_1395_100_92_trung_khoi", "tay:mit:-300,430/-"], bo=[270, 880, 0.92], mit=[800, 880, 0.92], ao_mit="apron", may="still", nhac="am", am="night", chuyen="fade")
D.im(2.2, bo="khoc", mit="cuoi_ngai@nhau", tieng=[("dish", 0.05), ("heart", 0.8), ("sizzle", 1.2)])
D.noi("bo", "Vợ ăn chung hông?", cam="diu", do=["to:400_1395_100_92_trung_khoi", *DUA], bo="xin@nhau", mit="ngay_tho@do")
D.noi("mit", "Em hổng ăn đâu nha.", cam="nung", mit="hoang@do", bo="ngo_ngac@nhau", nghi=0.2)
D.im(0.8, bo="nghi_ngo@nhau", mit="ngay_tho@do", tieng=[("freeze", 0.0), ("tick", 0.4)])
D.im(0.9, do=["toOmBo:trung@bo", "tay:bo:-128,330/128,330"], bo_toi=[165, 880, 0.92], bo="hoang@nhau", mit="ngo_ngac@nhau", tieng=[("squeak", 0.0), ("step", 0.3), ("step", 0.6)])
Z = Canh("E", "bacThem", do=["toOmBo:trung@bo", "tay:bo:-128,330/128,330"], bo=[260, 940, 0.88], mit=None, may="still", nhac="nhe", am="night", chuyen="fade")
Z.im(3.4, do=["toOmBo:trung@bo", "duaDai", "tay:bo:-128,330/128,330"], bo="cuoi@xuong", tieng=[("crush", 0.2), ("squeak", 0.8), ("tick", 1.4), ("sparkle", 1.9)])

TAP = tap(A, B, C, D, Z, hook="EM HỔNG ĂN ĐÂU NHA", cau_hoi="Ai hay nói hổng ăn rồi ăn hết?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="an ke het phan", kieu_ket="doi dua dai tho toi", nhip=106)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
