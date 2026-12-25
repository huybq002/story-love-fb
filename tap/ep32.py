"""Tap 32: Keo dau roi vo (KICH-BAN-TAP-29-32.md)."""
from kit import *

GO = "tay:mit:-60,300~/60,300~"                                  # Mit go may (may che ban tay)
A = Canh("A", "banLamViec", do=["nonLa:treo", "keo:trai", "tay:mit:an/an"], bo=[250, 870, 1.0], mit=[800, 890, 0.98], may="drift", nhac="len", am="hum")
A.noi("bo", "Vợ ơi, kéo đâu rồi?", cam="nung", bo="ngay_tho@nhau", mit="tinh_bo@xuong", tieng=[("type", 0.0)])
A.noi("mit", "Trên tủ, bên trái.", mit="tinh_bo@xuong", bo="ngay_tho@xuong", tieng=[("type", 0.3)])
A.im(0.8, bo="ngo_ngac@xuong", mit="tinh_bo@xuong", gan=[290, 1010, 1.25], tieng=[("tick", 0.2), ("tick", 0.6)])
A.im(1.0, do=["keo:trai", "nonLa:upTrai!", "tay:mit:an/an", "tay:bo:-/160,205"], bo="tinh_bo@nhau", mit="tinh_bo@xuong", tieng=[("whoosh", 0.0), ("slap", 0.42)])
A.noi("bo", "Hổng có vợ ơi!", cam="nung", giong="to", do=["keo:trai", "nonLa:upTrai", "tay:mit:an/an"], bo="cuoi_ngai@nhau", mit="tinh_bo@xuong", tieng=[("type", 0.0)])
A.noi("mit", "Bên trái của chồng đó.", mit="buon@xuong", bo="ngay_tho@len", tieng=[("type", 0.4)])

B = Canh("B", "gocTu", do=["keo:phai", "nonLa:upPhai"], bo=[290, 890, 1.0], mit=None, may="drift", nhac="len", chuyen="wipe")
B.im(1.4, bo="ngay_tho@len", lam_bo="nod", tieng=[("creak", 0.1), ("creak", 0.8)])
B.noi("bo", "Tìm nát nhà luôn rồi nè.", cam="nung", bo="cuoi_ngai@phai", lam_bo="nod")
B.im(0.8, do=["keo:phai", "nonLa:upPhai", "tay:bo:-/120,-180,250,60~"], bo="ngo_ngac@phai", tieng=[("step", 0.1), ("step", 0.5)])
B.im(1.0, mit_toi=[810, 870, 1.0], mit="buon@nhau", bo="ngay_tho@nhau", tieng=[("step", 0.0), ("step", 0.3)])
B.im(1.2, do=["keo:phai", "nonLa:lat!", "tay:mit:-140,236/-"], mit="tinh_bo@nhau", bo="cuoi_ngai@len", tieng=[("whoosh", 0.05), ("ding", 0.45)])
CAM = ["nonLa:lat", "keo:tay", "tay:mit:-140,236/130,256"]
B.noi("mit", "Ai đội nón cho cây kéo?", cam="nghi", do=CAM, mit="nghi_ngo@nhau", bo="cuoi_ngai@trai", mo_hoi="bo")
B.noi("bo", "Chắc nó sợ nắng.", cam="nung", bo="ngay_tho@len", mit="tinh_bo@nhau")
B.noi("mit", "Chồng cần kéo làm chi?", cam="nghi", mit="ngay_tho@nhau", bo="hoang@nhau")
B.im(1.6, do=[*CAM, "tay:bo:-150,290/150,290"], bo="hoang@xuong", mit="nghi_ngo@nhau", tieng=[("tick", 0.2), ("tick", 0.7), ("tick", 1.2)])
B.noi("bo", "...Từ sáng vợ chưa ngó anh.", cam="buon", giong="diu", nghi=0.5, do=CAM, bo="buon@xuong", mit="hoang@nhau", mo_hoi="", gan="bo", nhac="am")

C = Canh("C", "banMay", do=["baLy", "lapTop"], bo=[290, 880, 0.95], mit=[790, 870, 1.0], may="drift", nhac="am", chuyen="fade")
C.im(1.9, mit="hoang@do", bo="buon@xuong", tieng=[("heart", 0.8)])
C.im(1.1, do=["baLy", "lapTop:gap!", "tay:mit:-66,395/170,395"], mit="thuong@nhau", bo="ngo_ngac@nhau", tieng=[("slap", 0.4)])

D = Canh("D", "gocTuChieu", do=["keo:giua", "nonLa:upGiua!", "tay:mit:-190,170/-"], may="drift", nhac="am", chuyen="fade")
D.im(1.4, mit="ngay_tho@len", bo="ngo_ngac@do", tieng=[("whoosh", 0.0), ("slap", 0.42)])
D.noi("mit", "Ủa, kéo đâu mất tiêu rồi?", cam="nung", do=["keo:giua", "nonLa:upGiua"], mit="ngo_ngac@nhau", bo="ngo_ngac@nhau", nghi=0.2)
D.noi("bo", "Để anh tìm với vợ!", cam="vui", giong="to", bo="cuoi@nhau", mit="cuoi@nhau", lam_bo="hop")
D.im(3.2, bo_toi=[330, 900, 0.95], mit_toi=[750, 900, 0.95], may="push", bo="cuoi@nhau", mit="cuoi_ngai@nhau", lam_bo="lean", lam_mit="sneak", tieng=[("squeak", 0.2), ("heart", 1.0), ("sparkle", 1.7)])

TAP = tap(A, B, C, D, hook="ĐỒ NGAY TRƯỚC MẶT MÀ!", cau_hoi="Nhà bạn ai tìm đồ hoài hổng thấy?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="lam bo de duoc thuong", kieu_ket="doi thua de thuong", nhip=104)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True                                            # doi canh khong co nguoi (tay dang cam do)
