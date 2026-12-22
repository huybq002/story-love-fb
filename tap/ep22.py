"""Tap 22: Nam nay khoi qua (KICH-BAN-TAP-22.md, da duyet)."""
from kit import *

# nho hon mot chut de hop qua sau lung lo ra
BO, MIT = [305, 890, 0.9], [775, 890, 0.9]

# CANH A: hai nguoi hua khong qua, hop cu loi dan
A = Canh("A", "phongNoel", do=["quaBo:lo", "quaTo:no"], bo=BO, mit=MIT, ao_bo="home", ao_mit="home", may="push", nhac="len", am="night")
A.noi("mit", "Năm nay khỏi quà nha chồng.", mit="ngay_tho@nhau", bo="cuoi_ngai@nhau", lam_mit="lean")
A.noi("bo", "Ừ, khỏi. Tốn tiền lắm.", bo="cuoi@nhau", mit="cuoi@nhau", lam_bo="nod")
A.im(1.0, do=["quaBo:day!", "quaTo:no"], mit="cuoi@len", bo="hoang@trai", lam_bo="away", may="still", tieng=[("squeak", 0.0), ("boing", 0.35)])
A.noi("mit", "Cái gì hồng hồng sau lưng?", mit="nghi_ngo@trai", bo="hoang@nhau", lam_bo="jump")
A.noi("bo", "Đuôi anh đó.", gan="bo", bo="ngay_tho@len")
A.soi("mit", 0.9, mat="nghi_ngo@nhau", lam_mit="lean")
A.noi("mit", "Đuôi chồng thắt nơ hả?", gan="mit", mit="quat@nhau", lam_mit="nod")
A.im(1.0, do=["quaNho:ban!", "quaTo:no"], may="still", bo="buon@do", mit="tinh_bo@do", lam_bo="sink", tieng=[("bonk", 0.4)])
A.noi("mit", "Chồng thất hứa. Em giận luôn.", mit="gian@nhau", bo="xin@nhau", lam_mit="no")
A.im(1.0, do=["quaNho:ban", "quaTo:roi!"], may="shake", mit="gian@phai", bo="ngo_ngac@phai", lam_mit="away", tieng=[("whoosh", 0.0), ("hit", 0.22)])
A.im(1.1, may="still", bo="ngo_ngac@len", mit="hoang@nhau", lam_bo="jump", tieng=[("freeze", 0.0), ("tick", 0.6), ("tick", 0.9)])
A.noi("bo", "Cái gì bự sau lưng vợ?", bo="ngo_ngac@nhau", mit="hoang@nhau", may="push")
A.noi("mit", "Đuôi em đó.", gan="mit", mit="ngay_tho@len")
A.soi("bo", 0.9, mat="nghi_ngo@nhau", lam_bo="lean")

# CANH B: mo qua, lo ra hai nguoi mua cho nhau cai gi
B = Canh("B", "phongNoel", do=["quaNho:ban", "quaTo:lo"], bo=BO, mit=MIT, ao_bo="home", ao_mit="home", chuyen="fade", nhac="am", am="night")
B.im(2.0, do=["quaNho:tang!", "quaTo:lo"], bo="thuong@nhau", mit="ngo_ngac@do", tieng=[("slap", 0.45), ("sparkle", 0.6)])
B.noi("bo", "Đêm nào chân vợ cũng lạnh.", nghi=0.8, giong="diu", bo="xin@nhau", mit="xin@do", lam_bo="lean")
B.im(2.2, do=["quaNho:tang", "quaChan:mo!"], may="still", mit="cuoi@nhau", bo="ngo_ngac@do", lam_mit="hop", tieng=[("whoosh", 0.0), ("slap", 0.5), ("sparkle", 0.7)])
B.noi("mit", "Chồng toàn nằm hở lưng đó.", nghi=0.8, giong="diu", may="still", mit="xin@nhau", bo="ngo_ngac@nhau", lam_mit="lean")
B.im(2.8, do=["chan:keo!"], may="push", bo="thuong@nhau", mit="cuoi@nhau", lam_bo="lean", lam_mit="lean", tieng=[("whoosh", 0.0), ("whoosh", 1.35), ("heart", 2.0)])
B.im(1.8, do=["chan:keo", "dienThoai:reo"], may="hand", bo="hoang@do", mit="hoang@do", lam_mit="jump", lam_bo="jump", tieng=["ring", ("ring", 0.9)])
B.noi("mit", "Dạ mẹ, tụi con hổng mua gì.", nghi=0.7, do=["chan:keo", "dienThoai:MẸ"], mit="cuoi_ngai@thang", bo="hoang@nhau")
B.im(3.6, may="push", bo="cuoi_ngai@thang", mit="cuoi_ngai@nhau", lam_bo="nod", tieng=[("pop", 0.3)])

TAP = tap(A, B, hook="NĂM NAY KHỎI QUÀ NHA", cau_hoi="Nhà bạn ai hay lén mua quà?", ru_gui="Gửi cho người hay bảo khỏi quà nha ♥",
          kieu_cuoi="noi mot dang lam mot neo", kieu_ket="nguoi thu ba xen vao", nhip=104)
