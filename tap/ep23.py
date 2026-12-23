"""Tap 23: Goi vo mai khong nghe (KICH-BAN-TAP-23.md, da duyet)."""
from kit import *

LAM = [300, 870, 1.0]
GIUONG = [790, 930, 1.0]

# CANH A: cho lam, goi va nhan mai
A = Canh("A", "choLam", do=["goiVo:17"], bo=LAM, mit=None, ao_bo="work", may="drift", nhac="len", am="rain")
A.noi("bo", "Vợ ơi, nghe máy đi.", bo="hoang@phai", lam_bo="shiver", tieng=[("ring", 0.0)])
A.im(1.0, bo="ngo_ngac@phai", tieng=[("beep", 0.1), ("beep", 0.55)])
A.noi("bo", "Em giận anh hả?", do=["tin:1!"], bo="xin@phai", tieng=[("ping", 0.0)])
A.im(1.0, do=["tin:1"], bo="nghi_ngo@phai", tieng=[("tick", 0.2), ("tick", 0.6)])
A.noi("bo", "Anh xin lỗi vụ hôm qua.", do=["tin:2!"], bo="buon@phai", tieng=[("ping", 0.0)])
A.noi("bo", "Vụ hôm kia luôn.", do=["tin:3!"], bo="xin@phai", lam_bo="nod", tieng=[("ping", 0.0)])

# CANH B: nguoi xem biet truoc, vo chi dang ngu
B = Canh("B", "phongMit", do=["khoKho", "dtIm"], bo=None, mit=GIUONG, ao_mit="pj", may="push", chuyen="fade", nhac="am", am="rain")
B.im(2.0, mit="cuoi", lam_mit="sleep", tieng=[("snore", 0.2), ("buzz", 1.1)])

# CANH C: cang lo cang khai
C = Canh("C", "choLam", do=["tin:4!"], bo=LAM, mit=None, ao_bo="work", may="push", chuyen="fade", nhac="len", am="rain")
C.noi("bo", "Anh ăn bánh flan của em.", bo="xin@phai", lam_bo="sink", tieng=[("ping", 0.0)])
C.im(1.2, do=["tin:4", "tay:bo:-/12,135~"], bo="buon@phai", lam_bo="shiver", mo_hoi="bo", tieng=[("tick", 0.2), ("tick", 0.6)])
C.noi("bo", "Anh còn giấu năm trăm ngàn.", do=["tin:5!"], bo="hoang@thang", tieng=[("ping", 0.0)])
C.noi("bo", "Trong chiếc vớ xanh. Trả lời đi!", do=["tin:6!"], giong="to", may="hand", bo="khoc@phai", lam_bo="jump", tieng=[("ping", 0.0)])

# CANH D: doi mua chay ve, vang mat mot chiec dep
D = Canh("D", "duongMua", do=["capDau", "depBay:!", "tay:bo:-188,-205,-270,90/188,-205,270,90"], bo=[540, 880, 1.0], mit=None, ao_bo="work", may="hand", chuyen="wipe", nhac="len", am="rain")
D.im(2.2, bo="hoang@thang", lam_bo="walk", tieng=[("thunder", 0.0), ("step", 0.2), ("splash", 0.5), ("step", 0.8), ("whoosh", 0.95), ("splash", 1.5)])

# CANH E: ve toi nha
E = Canh("E", "phongMit", do=["cuaMo", "uot", "depMot"], bo=TRAI, mit=GIUONG, ao_bo="work", ao_mit="pj", chuyen="flash", nhac="im", am="rain")
E.noi("bo", "Vợ! Vợ ơi!", giong="to", may="shake", bo="hoang@nhau", mit="cuoi", lam_bo="jump", tieng=[("hit", 0.0)])
E.im(1.6, mit="ngo_ngac@nhau", lam_mit="jump", bo="ngo_ngac@nhau", may="still", tieng=[("tick", 0.6), ("splash", 1.0)])
E.noi("mit", "Ủa, chồng về sớm vậy?", mit="ngo_ngac@nhau", bo="buon@nhau", lam_mit="lean")
E.noi("bo", "Anh tưởng em bị gì.", nghi=0.8, giong="diu", gan="bo", bo="khoc@nhau", nhac="am")
E.im(2.4, do=["cuaMo", "depMot@bo", "khanLau@bo", "tay:mit:-225,-170~,-260,60/-"], bo_toi=[420, 870, 1.0], may="push", bo="thuong@nhau", mit="xin@nhau", lam_mit="lean", tieng=[("whoosh", 0.1), ("heart", 0.9), ("heart", 1.7)])
E.noi("mit", "Tối qua em thức chờ chồng.", nghi=0.7, giong="diu", mit="xin@nhau", bo="ngo_ngac@nhau")
E.noi("bo", "Em ngủ tiếp đi. Anh canh.", nghi=0.6, giong="diu", bo="cuoi@nhau", mit="cuoi@nhau", lam_bo="lean")

# KET: doc tin nhan
E.im(2.0, do=["cuaMo", "depMot@bo", "khanLau@bo", "dtMit:!", "tay:mit:-55,295/105,300"], may="still", nhac="len", mit="ngo_ngac@do", bo="cuoi@nhau", tieng=[("ping", 0.2), ("ping", 0.6), ("ping", 1.0)])
E.noi("mit", "Chiếc vớ xanh nào vậy chồng?", nghi=0.4, do=["cuaMo", "depMot@bo", "khanLau@bo", "dtMit", "tay:mit:-55,295/105,300"], gan="mit", mit="nghi_ngo@trai")
E.im(3.4, do=["cuaMo", "depMot@bo", "khanLau@bo", "dtMit", "roDo", "tay:mit:-55,295/105,300"], may="still", bo="hoang@do", mit="tinh_bo@nhau", mo_hoi="bo", tieng=[("freeze", 0.0), ("tick", 0.8), ("tick", 1.4), ("boing", 2.1)])

TAP = tap(A, B, C, D, E, hook="GỌI VỢ 17 CUỘC KHÔNG NGHE", cau_hoi="Nhà bạn ai hay không nghe máy?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="lo qua tu khai", kieu_ket="phat hien muon", nhip=106)

# Giong dien nhu phim dai (tools/dien.py): moi cau doc nhieu lan, chon ban hop cam xuc nhat.
# theo thu tu cau thoai
for _i, _l in enumerate([l for l in TAP if l.get("text")]):
    _l.update(dien=True, mood=["hoang", "buon", "buon", "nghi", "buon", "hoang", "hoang", "hoang", "nung", "buon", "diu", "diu", "nghi"][_i])
