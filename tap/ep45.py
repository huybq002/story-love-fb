"""Tap 45: Don mot chut thoi (KICH-BAN-TAP-43-47.md). Tu bep tro di Bo doi cai noi mop toi het tap."""
from kit import *

KC, ND = "khanCot@mit", "noiDoi@bo"
TB, CH = "tay:bo:-150,330/150,330", "choi@mit"
KB, KM = [250, 880, 0.92], [825, 880, 0.92]
A = Canh("A", "khachGon", do=["aoThung:ghe", "thungBo@bo", CH, KC, TB, "tay:mit:-/168,240"], bo=KB, mit=KM, may="still", nhac="len")
A.noi("bo", "Mình dọn chút xíu là xong.", cam="vui", bo="cuoi@nhau", mit="cuoi@len", lam_mit="nod", tieng=[("ding", 0.0)])
A.im(0.9, do=["aoThung:tay", "thungBo@bo", CH, KC, TB, "tay:mit:-300,90/168,240"], mit="nghi_ngo@do", bo="ngo_ngac@do", tieng=[("pop", 0.1)])
A.noi("mit", "Cái này bỏ được rồi.", cam="nung", mit="tinh_bo@do", bo="ngo_ngac@do")
A.noi("bo", "Áo anh mặc đi hỏi vợ.", cam="diu", do=["thungBo:ao@bo", CH, KC, TB, "tay:mit:-/168,240"], bo="buon@xuong", mit="hoang@nhau", nghi=0.3)
A.im(1.7, do=["aoThung:ghe", "thungBo@bo", CH, KC, TB, "tay:mit:-300,250~/168,240"], mit="cuoi_ngai@do", bo="cuoi@nhau", tieng=[("slap", 0.2), ("slap", 0.5), ("heart", 1.0)])
B = Canh("B", "bep45", do=["thungBo:dat", "noiMop@bo", KC, "tay:bo:-/110,280"], bo=[230, 880, 0.92], mit=[840, 880, 0.92], may="still", nhac="len", chuyen="wipe")
B.im(0.7, bo="nghi_ngo@do", mit="ngo_ngac@nhau", tieng=[("ding", 0.0)])
B.noi("bo", "Vậy cái này bỏ được rồi.", cam="vui", bo="tinh_bo@nhau", mit="hoang@nhau")
B.noi("mit", "Nồi đầu tiên của tụi mình đó!", cam="gian", mit="quat@nhau", bo="hoang@do", lam_mit="jump", nghi=0.15)
B.im(1.3, do=["thungBo:dat", "noiDoi:!@bo", KC, "tay:bo:-215,-150,-250,60/215,-150,250,60"], bo="cuoi@len", mit="cuoi@nhau", tieng=[("bonk", 0.25), ("ding", 0.35)])
GB, GM = [275, 960, 0.86], [805, 960, 0.86]
C = Canh("C", "gacMai", do=["donDo:1", ND, KC, "dieu@bo", "duGay@mit", "tay:bo:-/130,260", "tay:mit:-120,330/-"], bo=GB, mit=GM, may="still", nhac="len", chuyen="wipe")
C.im(0.9, bo="cuoi@do", mit="cuoi@do", lam_bo="nod", tieng=[("sparkle", 0.1)])
C.im(0.9, do=["donDo:2!", ND, KC, "dieu@bo", "duGay@mit", "tay:bo:-/130,260", "tay:mit:-120,330/-"], bo="cuoi@nhau", mit="cuoi@nhau", lam_mit="hop", tieng=[("pop", 0.1), ("squeak", 0.4)])
D = Canh("D", "gacToi", do=["donDo:2", ND, KC, "denCu:tat"], bo=GB, mit=GM, may="still", nhac="nhe")
D.noi("mit", "Đèn hư rồi, giữ chi vậy?", cam="nghi", mit="nghi_ngo@do", bo="ngay_tho@do")
D.im(1.2, do=["donDo:2", ND, KC, "denCu:chop!", "tay:bo:-/200,330~"], bo="nghi_ngo@do", mit="ngo_ngac@do", tieng=[("bonk", 0.1), ("buzz", 0.4), ("ding", 0.9)])
D.im(1.7, do=["donDo:2", "bongDoi:gan!", ND, KC, "denCu:sang"], bo_toi=[300, 960, 0.86], mit_toi=[780, 960, 0.86], bo="ngay_tho@len", mit="cuoi_ngai@len", tieng=[("sparkle", 0.1), ("heart", 0.9)])
D.noi("bo", "Hồi ở trọ, mình có nó.", cam="diu", giong="diu", do=["donDo:2", "bongDoi:gan", ND, KC, "denCu:sang"], bo="cuoi_ngai@len", mit="cuoi_ngai@nhau", nghi=0.7)
E = Canh("E", "khachNgap", do=["choi:len", ND, KC], bo=[245, 860, 0.86], mit=[835, 860, 0.86], may="still", nhac="len", chuyen="flash")
E.im(1.6, bo="hoang@phai", mit="hoang@trai", tieng=[("hit", 0.0), ("freeze", 0.4), ("tick", 1.0)])
E.noi("mit", "Phải bỏ một món chớ.", cam="gian", mit="buon@nhau", bo="xin@nhau")
E.im(0.8, bo="nghi_ngo@trai", mit="nghi_ngo@phai", tieng=[("tick", 0.1), ("tick", 0.4)])
E.im(0.9, bo="gian@do", mit="gian@do", tieng=[("freeze", 0.1)])
E.noi("bo", "Tại nó mà nhà bừa nè.", cam="gian", bo="quat@do", mit="nghi_ngo@do")
E.noi("mit", "Cái này bỏ được rồi.", cam="vui", mit="cuoi@do", bo="cuoi@do", nghi=0.35)
Z = Canh("F", "congBo", do=[ND, KC, "tay:bo:-/an", "tay:mit:an/-"], bo=[510, 790, 0.62], mit=[850, 790, 0.62], may="still", nhac="len", chuyen="fade")
Z.im(3.4, do=[ND, KC, "tay:bo:-/205,30~,190,200", "tay:mit:-/222,10~,210,200"], bo="cuoi@trai", mit="cuoi@trai", tieng=[("sparkle", 0.2), ("squeak", 0.8), ("wind", 1.8)])

TAP = tap(A, B, C, D, E, Z, hook="DỌN MỘT CHÚT THÔI MÀ", cau_hoi="Nhà bạn ai giữ đồ cũ kỹ nhất?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="cang don cang bua", kieu_ket="bo dung mon khong nen bo", nhip=104)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
