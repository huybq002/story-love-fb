"""Tap 40: Lui chut nua chong (KICH-BAN-TAP-38-42.md)."""
from kit import *

MAY = ["dtChup@bo", "tay:bo:-/200,215"]
A = Canh("A", "vuonHoa", do=[*MAY, "ong:dau@bo"], bo=[330, 890, 0.95], mit=[810, 890, 0.95], may="still", nhac="len")
A.noi("mit", "Lùi chút nữa chồng!", cam="vui", mit="cuoi@nhau", bo="ngay_tho@phai", lam_mit="hop", tieng=[("shutter", 0.0)])
A.im(1.3, do=[*MAY, "buiHoa@bo", "ong:bay!"], bo_toi=[230, 910, 0.95], bo="hoang@len", mit="ngo_ngac@nhau", tieng=[("step", 0.0), ("slap", 0.15), ("buzz", 0.35)])
R = Canh("B", "congVienChay", do=[*MAY, "ong:ruot", "tay:mit:-150,250~/150,250~"], bo=[330, 900, 0.92], mit=[770, 880, 0.92], may="hand", nhac="len")
R.im(1.3, bo="hoang@phai", mit="hoang@phai", lam_bo="walk", lam_mit="walk", tieng=[("whoosh", 0.0), ("step", 0.3), ("step", 0.6), ("step", 0.9)])
K = Canh("C", "congVien", do=MAY, bo=[400, 890, 0.92], mit=[840, 890, 0.92], may="still", nhac="len", chuyen="wipe")
K.noi("mit", "Chỗ này nè! Lùi chút nữa!", cam="vui", mit="cuoi@nhau", bo="xin@phai", lam_mit="hop")
K.im(1.7, do=[*MAY, "kemUp:!@bo"], bo_toi=[300, 890, 0.92], bo="hoang@len", mit="ngo_ngac@nhau", tieng=[("hit", 0.15), ("splash", 0.5), ("tick", 1.0)])
K.noi("mit", "Chồng ăn kem bằng đầu hả?", cam="vui", do=[*MAY, "kemUp@bo"], mit="ngay_tho@nhau", bo="buon@phai", nghi=0.2)
C = Canh("D", "mepCau", do=["dtChup@bo", "nuocNho@bo", "tay:bo:-/200,215"], bo=[420, 830, 0.9], mit=[850, 830, 0.9], may="still", nhac="nhe", chuyen="fade")
C.im(1.3, bo="tinh_bo@xuong", mit="ngo_ngac@len", tieng=[("water", 0.0), ("sparkle", 0.6)])
C.noi("mit", "Lùi chút nữa đi chồng.", cam="nung", mit="xin@nhau", bo="ngo_ngac@phai")
C.noi("bo", "Sau lưng anh là ao đó.", cam="nghi", bo="buon@trai", mit="xin@nhau")
C.noi("mit", "Chút xíu thôi mà.", cam="nung", mit="cuoi@nhau", bo="nghi_ngo@phai")
C.im(0.7, bo="cuoi@phai", mit="cuoi@nhau", tieng=[("heart", 0.0)], lam_mit="nod")
C.im(0.6, do=["dtRoi@bo", "tay:bo:-/an"], bo_toi=[110, 1560, 0.9], bo="hoang@phai", mit="cuoi@nhau", tieng=[("whoosh", 0.0), ("splash", 0.35)])
C2 = Canh("E", "mepCau", do=["tayNoi"], bo=None, mit=[760, 830, 0.92], may="still", nhac="len")
C2.im(1.0, mit="hoang@trai", tieng=[("splash", 0.0)])
C2.im(1.2, do=["tayNoi:yen", "tay:mit:-20,320~/20,330~"], mit="cuoi@trai", lam_mit="hop", tieng=[("shutter", 0.25)])
D = Canh("F", "phongSay", do=["khanDau@bo", "dtNem", "tay:mit:-300,30~,-190,170/-205,150~,-110,250"], bo=[400, 950, 0.9], mit=[740, 800, 0.92], may="still", nhac="am", am="night", chuyen="fade", tren="bo")
D.im(1.2, bo="khoc", mit="thuong@trai", lam_bo="shiver", tieng=[("sneeze", 0.3)])
D.noi("mit", "Ba trăm tấm, hổng tấm nào đẹp.", cam="nung", mit="buon@trai", bo="buon@xuong")
D.noi("bo", "Còn tấm cuối đó.", cam="diu", bo="xin@xuong", mit="ngo_ngac@xuong", nghi=0.2)
P = Canh("G", "anhCuoi", bo=None, mit=None, may="still", nhac="am")
P.im(2.4, tieng=[("shutter", 0.0), ("heart", 0.9), ("heart", 1.6)])
E = Canh("H", "phongSay", do=["khanDau@bo", "dtNem", "tay:mit:-300,30,-190,170/-205,150,-110,250"], bo=[400, 950, 0.9], mit=[740, 800, 0.92], may="still", nhac="am", am="night", tren="bo")
E.noi("mit", "Lùi chút nữa chồng.", cam="diu", giong="diu", mit="thuong@trai", bo="ngay_tho@xuong", nghi=0.35)
E.noi("bo", "Sau lưng anh là vợ mà.", cam="diu", giong="diu", bo="cuoi_ngai@phai", mit="cuoi_ngai@trai", nghi=0.5)
E.im(3.4, do=["khanOm:!", "dtNem", "tay:bo:an/an", "tay:mit:an/an"], bo_toi=[440, 1000, 0.9], mit_toi=[700, 820, 0.92], bo="cuoi", mit="cuoi@trai", tieng=[("squeak", 0.1), ("heart", 0.9), ("sneeze", 2.0)])

TAP = tap(A, R, K, C, C2, D, P, E, hook="LÙI CHÚT NỮA CHỒNG!", cau_hoi="Ai hay chụp hình cho bạn?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="lui toi het duong", kieu_ket="cau cu doi nghia", nhip=104)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
