"""Tap 24: Mot phut tra no vo (KICH-BAN-TAP-24-28.md). Nen dang quanh toi 31/12."""
from kit import *

A = Canh("A", "banCong", do=["dongHo:59", "soNo:cuon", "tay:mit:10,232/160,232"], may="drift", nhac="len", am="night")
A.noi("mit", "Còn một phút. Nợ em năm món.", cam="nung", mit="nghi_ngo@nhau", bo="ngo_ngac@nhau", tieng=[("tick", 0.0), ("tick", 0.6)])
A.noi("bo", "Nợ gì?", cam="hoang", bo="hoang@nhau", mit="tinh_bo@nhau")
A.im(1.2, do=["dongHo:52", "soNo:!", "tay:mit:10,232/160,232"], bo="hoang@do", mit="cuoi@nhau", tieng=[("whoosh", 0.05), ("slap", 0.8)])
A.noi("mit", "Bóp vai em nè.", cam="nung", do=["dongHo:50", "soNo", "tay:mit:10,232/160,232"], mit="xin@nhau", bo="ngo_ngac@nhau", lam_mit="lean")
A.noi("bo", "Có liền!", cam="vui", do=["dongHo:48", "soNo", "tay:mit:10,232/160,232", "tay:bo:212,205~/258,185~"], bo_toi=[490, 880, 0.95], bo="cuoi@nhau", mit="cuoi@nhau", tieng=[("boing", 0.0)])
A.im(1.3, bo="cuoi@nhau", mit="cuoi", lam_mit="nod", tieng=[("squeak", 0.2), ("squeak", 0.8)])
A.noi("mit", "Còn bốn! Khen em đẹp đi.", cam="vui", do=["dongHo:41", "soNo", "tay:mit:10,232/160,232"], bo_toi=TRAI, mit="cuoi@nhau", lam_mit="hop", bo="thuong@nhau", tieng=[("ding", 0.0)])
A.noi("bo", "Đẹp nhất xóm!", cam="vui", giong="to", bo="cuoi@nhau", lam_bo="jump", mit="cuoi_ngai@nhau")
A.noi("mit", "Còn ba! Đổ rác.", cam="vui", do=["dongHo:33", "bichRac@bo", "tay:bo:-100,248/-"], mit="tinh_bo@nhau", bo="ngo_ngac@do", tieng=[("ding", 0.0)])

# chay xuong hem do rac roi chay ve
R = Canh("R", "hemDem", do=["dongHo:28", "bichRac@bo", "tay:bo:-100,248/-"], bo=NGOAI_TRAI, mit=None, may="hand", nhac="len", am="night", chuyen="wipe")
R.im(0.8, bo_toi=[430, 870, 1.0], bo="hoang@phai", tieng=[("whoosh", 0.0), ("step", 0.2), ("step", 0.5)])
R.im(0.8, do=["dongHo:24", "racThung"], bo="khoc@thang", mo_hoi="bo", lam_bo="hop", tieng=[("hit", 0.0), ("gasp", 0.4)])

A2 = Canh("A2", "banCong", do=["dongHo:19"], may="drift", nhac="len", am="night", chuyen="wipe")
A2.noi("mit", "Còn hai! Cõng em một vòng.", cam="nung", mit="xin@nhau", bo="hoang@nhau", mo_hoi="bo", lam_mit="hop", tieng=[("ding", 0.0)])

B = Canh("B", "sanThuong", do=["dongHo:15t", "omCo", "tay:bo:-223,250/223,250"], bo=[540, 990, 0.92], mit=[560, 690, 0.88], tren="bo", may="hand", nhac="len", am="night", chuyen="flash")
B.im(1.8, bo="khoc@thang", mit="cuoi", lam_bo="shiver", mo_hoi="bo", tieng=[("creak", 0.1), ("squeak", 0.7), ("creak", 1.2)])
B.noi("bo", "Vợ nặng hơn năm ngoái.", cam="buon", bo="buon@len", mit="nghi_ngo@xuong", lam_bo="shiver")
B.noi("mit", "Nói lại coi?", cam="gian", giong="to", mit="gian@xuong", bo="hoang@len", lam_mit="jump", tieng=[("hit", 0.0)])
B.noi("bo", "Nhẹ như bông gòn!", cam="hoang", bo="cuoi_ngai@len", mit="tinh_bo@thang", lam_bo="hop")

C = Canh("C", "banCong", do=["dongHo:09"], mit=PHAI, may="drift", nhac="am", am="night", chuyen="fade")
C.im(1.4, bo="khoc@xuong", lam_bo="sink", mo_hoi="bo", mit="ngay_tho@nhau", tieng=[("hit", 0.2), ("gasp", 0.6)])
C.noi("mit", "Món cuối. Thức đón giao thừa.", cam="diu", do=["dongHo:05"], mit="xin@nhau", bo="tinh_bo@thang", mo_hoi="")
C.im(1.4, do=["dongHo:03"], bo="cuoi", lam_bo="sleep", mit="ngo_ngac@nhau", tieng=[("snore", 0.1), ("snore", 0.8)])
C.im(2.2, do=["dongHo:00", "phaoHoa", "chanDoi:!"], bo_toi=[350, 890, 1.0], mit_toi=[690, 890, 1.0], bo="cuoi", mit="thuong@nhau", lam_bo="sleep", lam_mit="lean", nhac="am", tieng=[("thunder", 0.0), ("sparkle", 0.3), ("cheer", 0.6)])
C.noi("mit", "Năm nay chồng cực rồi ha.", cam="diu", giong="diu", nghi=0.8, do=["phaoHoa", "chanDoi"], mit="cuoi_ngai@trai", gan="mit")
C.im(2.2, do=["phaoHoa", "chanDoi"], mit_toi=[660, 900, 1.0], mit="cuoi", bo="cuoi", lam_bo="sleep", tieng=[("heart", 0.6), ("heart", 1.4)])
C.noi("bo", "...Thương.", cam="diu", giong="thi_tham", nghi=0.8, gan="bo", bo="cuoi")
C.im(3.0, do=["phaoHoa", "chanDoi"], may="push", mit="cuoi_ngai@trai", bo="cuoi", lam_bo="sleep", tieng=[("sparkle", 0.3), ("heart", 1.2)])

TAP = tap(A, R, A2, B, C, hook="MỘT PHÚT TRẢ NỢ VỢ", cau_hoi="Năm nay bạn còn nợ ai lời hứa?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="dem nguoc", kieu_ket="im lang roi mot chu", nhip=112)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
