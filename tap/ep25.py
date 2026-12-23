"""Tap 25: Ai cam dien thoai truoc (KICH-BAN-TAP-24-28.md)."""
from kit import *

A = Canh("A", "quanCaPhe", do=["nuoc", "haiDt"], may="drift", nhac="len", am="crowd")
A.noi("mit", "Ai cầm điện thoại trước trả tiền.", cam="vui", mit="nghi_ngo@nhau", bo="thuong@do", tieng=[("slap", 0.0)])
A.noi("bo", "Chơi luôn.", cam="vui", bo="tinh_bo@nhau", lam_bo="nod")
A.im(1.2, do=["nuoc", "haiDt:ting"], bo="thuong@nhau", mit="ngo_ngac@do", tieng=[("tick", 0.1), ("tick", 0.45), ("ping", 0.75)])
A.noi("mit", "Chắc hổng quan trọng đâu ha.", cam="nghi", do=["nuoc", "haiDt"], mit="cuoi_ngai@len", bo="tinh_bo@nhau")
A.im(1.2, do=["nuoc", "haiDt:ting"], mit="hoang@do", lam_mit="sink", mo_hoi="mit", tieng=[("ping", 0.1), ("ping", 0.45), ("creak", 0.8)])
A.noi("mit", "Chồng lật giùm em đi.", cam="nung", mit="xin@nhau", lam_mit="shiver")
A.noi("bo", "Anh đâu có dại.", cam="vui", bo="tinh_bo@nhau", lam_bo="no")
A.im(1.8, do=["nuoc", "haiDt:mui"], mit_toi=[680, 1100, 1.0], mit="hoang@xuong", bo="ngo_ngac@phai", mo_hoi="", tieng=[("squeak", 0.5), ("pop", 0.9), ("pop", 1.3)])
A.noi("bo", "Mũi cũng tính nha.", cam="nghi", do=["nuoc", "haiDt:mui"], bo="nghi_ngo@phai", mit="ngo_ngac@len")
A.noi("mit", "Mũi đâu phải tay!", cam="gian", do=["nuoc", "haiDt"], mit_toi=PHAI, mit="gian@nhau", lam_mit="jump")
A.im(1.2, do=["nuoc:uong", "haiDt:reo", "tay:bo:10,300/82,292"], bo="tinh_bo@trai", mit="ngo_ngac@do", tieng=[("ring", 0.0)])
A.noi("mit", "Sếp gọi kìa chồng!", cam="hoang", do=["nuoc:uong", "haiDt:reo", "tay:bo:10,300/82,292"], mit="hoang@nhau", lam_mit="hop", bo="tinh_bo@trai")
A.noi("bo", "Kệ sếp.", cam="lanh", bo="tinh_bo@thang", mit="ngo_ngac@nhau", gan="bo")
A.im(1.4, do=["nuoc", "haiDt:mitgiu", "mayTayMit", "tay:mit:-145,310,-190,300/-15,325"], mit="quat@do", bo="ngo_ngac@nhau", lam_mit="jump", tieng=[("ring", 0.0), ("whoosh", 0.7)])

B = Canh("B", "anhNgu", do=["khoaMay"], bo=None, mit=None, may="push", chuyen="flash", nhac="im")
B.im(1.8, tieng=[("shutter", 0.0), ("snore", 0.5)])

C = Canh("C", "quanCaPhe", do=["nuoc", "haiDt:mitgiu", "mayTayMit", "tay:mit:-145,310,-190,300/-15,325"], may="drift", chuyen="flash", nhac="am", am="crowd")
C.noi("mit", "Sao chồng để hình này?", cam="gian", mit="gian@nhau", bo="ngay_tho@nhau")
C.noi("bo", "Nhìn cho đỡ nhớ vợ.", cam="diu", giong="diu", nghi=0.7, bo="cuoi_ngai@nhau", mit="ngo_ngac@nhau", gan="bo")
C.im(2.2, may="push", mit="khoc@do", lam_mit="sink", bo="thuong@nhau", tieng=[("heart", 0.3), ("heart", 1.1)])
C.noi("bo", "Mà em cầm trước nha.", cam="vui", bo="tinh_bo@nhau", mit="khoc@nhau", lam_bo="lean", nhac="len")
C.im(1.4, do=["nuoc", "haiDt"], mit="ngo_ngac@thang", bo="cuoi@nhau", may="still", tieng=[("freeze", 0.0), ("creak", 0.7)])
C.im(1.6, do=["nuoc", "haiDt", "viTien:!", "tay:mit:an/-"], mit="tinh_bo@do", bo="ngo_ngac@do", lam_mit="lean", tieng=[("whoosh", 0.1), ("slap", 0.6), ("cash", 0.9)])
C.noi("mit", "Em trả rồi đó nha.", cam="vui", do=["nuoc", "haiDt", "viTien", "tay:mit:an/-"], mit="cuoi@nhau", lam_mit="hop", bo="ngo_ngac@nhau")
C.noi("bo", "Ai cầm điện thoại trước... anh trả.", cam="diu", nghi=0.6, bo="cuoi_ngai@nhau", mit="xin@nhau")
C.im(3.0, may="push", mit="cuoi", bo="cuoi@nhau", lam_bo="no", tieng=[("sparkle", 0.2), ("squeak", 1.0)])

TAP = tap(A, B, C, hook="AI CẦM ĐIỆN THOẠI TRƯỚC?", cau_hoi="Đi chơi, nhà bạn ai trả tiền?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="luat tu dat roi tu thua", kieu_ket="quay lai cau dau", nhip=108)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
