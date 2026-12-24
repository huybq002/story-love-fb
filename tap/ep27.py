"""Tap 27: Nho mai nha chong (KICH-BAN-TAP-24-28.md)."""
from kit import *

BO, MIT = [260, 870, 0.85], [600, 870, 0.82]   # chua cho cho cay mai ben phai

A = Canh("A", "nhaMai", do=["mai:0", "dtGame", "tay:bo:-76,365/147,365", "gio@mit", "tay:mit:-/146,317"], bo=BO, mit=MIT, may="drift", nhac="len")
A.noi("mit", "Chồng đừng quên mai nha.", cam="nung", mit="xin@nhau", bo="thuong@do", tieng=[("ding", 0.0)])
A.noi("bo", "Ừ, nhớ mà.", cam="lanh", bo="tinh_bo@do", lam_bo="nod", mit="cuoi@nhau", tieng=[("beep", 0.0)])
A.im(1.2, do=["mai:0", "gio@mit", "tay:mit:-/146,317"], mit_toi=NGOAI_PHAI, bo_toi=TRAI, bo="hoang@thang", lam_bo="shiver", may="push", tieng=[("step", 0.1), ("step", 0.45), ("tick", 0.8)])
A.noi("bo", "Mai là ngày gì?!", cam="hoang", giong="to", bo="hoang@nhau", lam_bo="jump", may="shake", mo_hoi="bo", tieng=[("hit", 0.0)])
A.im(1.6, do=["mai:1", "lichTrong", "tay:bo:-186,400,-206,240/186,400,206,240"], bo="khoc@do", may="still", tieng=[("slap", 0.1), ("slap", 0.5), ("slap", 0.9)])

B = Canh("B", "nhaMai", do=["mai:1"], bo=BO, mit=MIT, may="drift", nhac="len", chuyen="wipe")
B.noi("bo", "Vợ thích màu gì nè?", cam="nung", bo="cuoi_ngai@nhau", mit="ngay_tho@nhau", lam_bo="lean", mo_hoi="bo")
B.noi("mit", "Vàng đó. Chồng quên hả?", cam="nghi", mit="nghi_ngo@nhau", bo="hoang@nhau", lam_mit="lean")
B.im(0.6, bo_toi=NGOAI_TRAI, mit="ngo_ngac@trai", mo_hoi="", tieng=[("whoosh", 0.0)])

# chay di mua do
M1 = Canh("M1", "choTet", do=["aoVang@bo", "tay:bo:-/253,212"], bo=[400, 870, 1.0], mit=None, may="push", nhac="len", am="crowd", chuyen="wipe")
M1.im(1.1, bo="cuoi@phai", lam_bo="hop", tieng=[("step", 0.0), ("ding", 0.4)])
M2 = Canh("M2", "tiemBanh", bo=TRAI, mit=None, may="push", nhac="len", chuyen="wipe")
M2.im(1.1, bo="ngo_ngac@phai", lam_bo="lean", tieng=[("bell", 0.1), ("cash", 0.6)])

B2 = Canh("B2", "nhaMai", do=["mai:2"], bo=NGOAI_TRAI, mit=MIT, may="drift", nhac="len", chuyen="wipe")
B2.im(0.8, do=["mai:2", "aoVang@bo", "tay:bo:-/253,212"], bo_toi=BO, bo="cuoi@nhau", mit="ngo_ngac@do", tieng=[("step", 0.0), ("sparkle", 0.4)])
B2.noi("mit", "Trời, dễ thương dữ vậy?", cam="vui", mit="cuoi@nhau", lam_mit="hop", bo="cuoi@nhau")
B2.noi("bo", "Mai còn nữa.", cam="vui", bo="tinh_bo@nhau", lam_bo="nod")
B2.im(1.4, do=["mai:2", "banhKem:!", "tay:bo:-/an"], bo="cuoi@nhau", mit="ngo_ngac@do", tieng=[("whoosh", 0.1), ("bell", 0.6)])
B2.noi("mit", "Mai của tụi mình hả chồng?", cam="diu", do=["mai:2", "banhKem", "tay:bo:-/an"], mit="xin@nhau", bo="cuoi_ngai@nhau")
B2.noi("bo", "Ừ, của tụi mình.", cam="diu", giong="diu", nghi=0.7, bo="thuong@nhau", mit="khoc@nhau")
B2.im(2.2, do=["mai:2", "banhKem", "tay:bo:-/an"], mit_toi=[560, 880, 0.82], mit="khoc", bo="cuoi@nhau", lam_mit="lean", may="push", tieng=[("heart", 0.4), ("heart", 1.3)])

C = Canh("C", "nhaMai", do=["mai:3", "banhKem", "tay:bo:-/an"], bo=BO, mit=[560, 880, 0.82], may="still", nhac="im")
C.noi("mit", "Ủa... cây mai sao khô queo?", cam="nghi", mit="ngo_ngac@phai", bo="cuoi@nhau", tieng=[("freeze", 0.0)])
C.im(1.8, bo="hoang@phai", mit="tinh_bo@nhau", lam_bo="sneak", may="push", tieng=[("creak", 0.2), ("tick", 0.9), ("tick", 1.4)])
C.noi("bo", "Mai... là cây mai hả?", cam="buon", bo="khoc@nhau", mit="gian@nhau", may="still", mo_hoi="bo")
C.im(3.2, do=["mai:3!", "banhKem:che", "tay:bo:an/an"], bo="khoc@nhau", mit="gian@nhau", lam_mit="lean", tieng=[("slap", 0.9), ("whoosh", 1.2), ("boing", 1.8)])

TAP = tap(A, B, M1, M2, B2, C, hook="VỢ DẶN: NHỚ MAI NHA", cau_hoi="Bạn từng nghe lộn lời vợ dặn chưa?", ru_gui="Kể nghe coi ♥",
          kieu_cuoi="hieu lam hai nghia", kieu_ket="hieu ra phut chot", nhip=108)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
