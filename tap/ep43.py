"""Tap 43: Gian trong mo (KICH-BAN-TAP-43-47.md). Ong Bo trong mo luon co dam may hong tren dau."""
from kit import *

KHOANH = "tay:mit:44,300,-150,320/-44,286,150,310"
KHOANH_BO = "tay:bo:44,300,-150,320/-44,286,150,310"
GB, GM = [245, 900, 0.88], [835, 900, 0.88]
A = Canh("A", "giuongSang43", do=["tuongGoi43", "tocRoi@bo", "boc@mit", KHOANH], bo=GB, mit=GM, may="still", nhac="len")
A.noi("bo", "Ủa, anh làm gì đâu?", cam="nghi", bo="hoang@nhau", mit="gian@phai", lam_bo="jump", tieng=[("bonk", 0.0)])
A.noi("mit", "Chồng ăn hết tô của em.", cam="gian", mit="gian@nhau", bo="ngo_ngac@nhau")
A.noi("bo", "Hồi nào?", cam="nghi", bo="ngo_ngac@len", mit="gian@phai")
A.noi("mit", "Trong mơ.", cam="gian", mit="gian@nhau", bo="tinh_bo@nhau", nghi=0.35)
M = Canh("B", "moMay", do=["mayDau@bo", "toHupBo@bo", "dua43@mit", "tay:bo:-128,300/128,300", "tay:mit:-120,300/-"], bo=[290, 880, 0.95], mit=[800, 880, 0.95], may="still", nhac="nhe", chuyen="flash")
M.im(1.1, bo="cuoi@xuong", mit="hoang@nhau", tieng=[("sparkle", 0.0), ("water", 0.2)])
M.im(0.9, do=["mayDau@bo", "to:290_1390_0_80_bong", "dua43@mit", "tay:bo:-60,320~/60,320~", "tay:mit:-120,300/-"], bo="cuoi@nhau", mit="khoc", lam_bo="hop", tieng=[("ding", 0.1), ("boing", 0.4)])
A2 = Canh("C", "giuongSang43", do=["tuongGoi43", "tocRoi@bo", "boc@mit", KHOANH], bo=GB, mit=GM, may="still", nhac="len")
A2.noi("mit", "Ăn xong còn cười nữa chớ!", cam="gian", mit="quat@nhau", bo="hoang@nhau", mo_hoi="bo", nghi=0.2)
B = Canh("D", "bepSang43", do=["to:560_1392_100_96_khoi", "tay:bo:-/150,430", KHOANH], bo=[270, 880, 0.95], mit=[820, 880, 0.95], may="still", nhac="nhe", chuyen="wipe")
B.im(0.8, bo="cuoi@nhau", mit="hoang@do", tieng=[("dish", 0.05)])
B.im(0.9, do=["to:560_1392_100_96_khoi", "muiThom", KHOANH], bo="xin@nhau", mit="gian@phai", tieng=[("sparkle", 0.1)])
B.noi("bo", "Anh đền tô này nè.", cam="nung", do=["to:560_1392_100_96_khoi", KHOANH], bo="xin@nhau", mit="nghi_ngo@do")
B.noi("mit", "Ông trong mơ mới phải đền.", cam="gian", mit="gian@phai", bo="ngo_ngac@nhau", nghi=0.2)
S = Canh("E", "sofaTrua", do=["gLong@bo", "tay:bo:-60,330/60,330", KHOANH], bo=[290, 890, 0.95], mit=[790, 890, 0.95], may="still", nhac="nhe", chuyen="wipe")
S.im(0.9, bo="cuoi@len", mit="nghi_ngo@nhau", lam_bo="nod", tieng=[("boing", 0.05)])
S.im(1.3, do=["gLong@bo", "ngay@bo", "ngay@mit", "tay:bo:-60,330/60,330", KHOANH], bo="ngu", mit="ngu", tieng=[("snore", 0.1)])
N = Canh("F", "moTrong", do=["boMo:cuoi_800_890_92", "gOm:cam@bo", "tay:bo:-60,320/an"], bo=[280, 880, 0.92], mit=None, may="still", nhac="len", chuyen="flash")
N.im(0.8, bo="gian@phai", tieng=[("sparkle", 0.0)])
N.im(1.1, do=["boMo:hoang_800_890_92", "gOm:dap!@bo", "tay:bo:-60,320/an"], bo="quat@phai", lam_bo="lean", tieng=[("whoosh", 0.05), ("bonk", 0.28)])
N.noi("bo", "Trả tô cho vợ tui!", cam="gian", do=["boMo:hoang_800_890_92", "gOm:cam@bo", "tay:bo:-60,320/an"], bo="quat@phai")
N2 = Canh("G", "moTrong", do=["boMo:xin_905_900_66", "to:540_1200_100_66", "tay:bo:-14,300/14,300", "tay:mit:-128,360/128,360"], bo=[175, 900, 0.66], mit=[540, 880, 0.72], may="still", nhac="nhe")
N2.im(2.2, bo="xin@xuong", mit="cuoi@xuong", lam_mit="nod", tieng=[("heart", 0.3), ("sparkle", 1.0)])
C = Canh("H", "sofaChieu", do=["tuongGoi43:sofa", "tay:mit:-190,-10,-230,130/190,-10,230,130"], bo=[245, 890, 0.9], mit=[835, 890, 0.9], may="still", nhac="nhe", chuyen="fade")
C.im(1.2, bo="gian@trai", mit="cuoi@len", do=["tuongGoi43:sofa", KHOANH_BO, "boc@bo", "tay:mit:-190,-10~,-230,130/190,-10~,230,130"], tieng=[("squeak", 0.1)])
C.noi("mit", "Ông đó xin lỗi em rồi.", cam="vui", do=["tuongGoi43:sofa", KHOANH_BO, "boc@bo"], mit="cuoi@len")
C.im(1.2, mit="hoang@nhau", bo="gian@trai", tieng=[("freeze", 0.0), ("tick", 0.6)])
C.noi("mit", "Ủa, em làm gì đâu?", cam="nghi", mit="ngo_ngac@nhau", bo="gian@trai")
C.noi("bo", "Vợ đút cho ổng ăn.", cam="nung", bo="buon@nhau", mit="cuoi_ngai@nhau", nghi=0.5)
Z = Canh("I", "bepNangChieu", do=["to:690_1395_90_90_khoi", "duaDut", "tay:mit:-250,190/17,388"], bo=[270, 960, 0.88], mit=[810, 960, 0.88], may="still", nhac="am", chuyen="fade")
Z.im(1.1, bo="ngo_ngac@phai", mit="cuoi@nhau", tieng=[("heart", 0.2)])
Z.im(2.6, do=["to:690_1395_90_90_khoi", "duaDut", "bongMo", "tay:mit:-250,190/17,388"], bo="cuoi@phai", mit="cuoi@nhau", puff="h", tieng=[("crush", 0.1), ("pop", 0.4), ("heart", 1.3)])

TAP = tap(A, M, A2, B, S, N, N2, C, Z, hook="ANH CÓ LÀM GÌ ĐÂU!", cau_hoi="Ai từng giận vì giấc mơ?", ru_gui="Kể nghe coi nè ♥",
          kieu_cuoi="ghen voi chinh minh", kieu_ket="doi cho cau dau", nhip=102)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
