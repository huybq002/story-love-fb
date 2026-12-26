"""Tap 35: Dang gian ma me goi (KICH-BAN-TAP-33-37.md)."""
from kit import *

SB, SM = [230, 940, 0.92], [850, 940, 0.92]                      # hai dau sofa
OB, OM = [345, 940, 0.92], [735, 940, 0.92]                      # dinh sat vai
SUNG = "matSung@mit"
VAI = "tayOm@mit", "tay:bo:-/an"

A = Canh("A", "sofaToi", do=["tuongGoi:4", "dtBan:toi", SUNG], bo=SB, mit=SM, may="drift", nhac="nhe", am="night")
A.noi("bo", "Gối ơi, vợ anh đói chưa?", cam="nung", bo="gian@trai", mit="gian@phai")
A.noi("mit", "Gối nói hổng đói.", cam="gian", bo="buon@trai", mit="gian@phai")
A.im(1.2, do=["tuongGoi:5!", "dtBan:toi", SUNG, "tay:mit:-232,-160,-300,90/-"], mit="gian@trai", bo="hoang@len", tieng=[("whoosh", 0.1), ("pop", 0.4)])
A.im(1.4, do=["tuongGoi:5", "dtBan:reo", SUNG], bo="hoang@nhau", mit="hoang@nhau", lam_bo="jump", lam_mit="jump", nhac="im", tieng=[("ring", 0.1), ("ring", 0.8)])

B = Canh("B", "sofaToi", do=["goiRai", "goiKet:!", "tuongGoi:bay!", "dtBan:rung", SUNG, "tay:bo:-/190,140~", "tay:mit:-190,140~/-"], bo=SB, mit=SM, may="still", nhac="len", am="night")
B.im(1.4, bo_toi=OB, mit_toi=OM, bo="cuoi@nhau", mit="cuoi@nhau", tieng=[("whoosh", 0.0), ("hit", 0.3), ("ding", 1.0)])
B.noi("mit", "Dạ, tụi con đang vui lắm!", cam="vui", do=["goiRai", "goiKet", "dtBan:sang", SUNG], mit="cuoi@xuong", bo="cuoi@xuong")

C = Canh("C", "meVui", bo=None, mit=None, may="still", nhac="len")
C.noi("me", "Ôm cái coi mẹ tin.", cam="vui")

D = Canh("D", "sofaToi", do=["goiRai", "goiKet", "dtBan:sang", SUNG, *VAI, "tay:mit:-314,312~,-215,245/-"], bo=OB, mit=OM, may="still", nhac="len", am="night")
D.im(1.6, bo="hoang@len", mit="cuoi@xuong", lam_bo="shiver", tieng=[("creak", 0.1), ("squeak", 0.7)])
D.noi("bo", "Vợ con... hiền lắm mẹ.", cam="nung", bo="cuoi_ngai@xuong", mit="cuoi@xuong")

E = Canh("E", "meLo", bo=None, mit=None, may="push", nhac="nhe")
E.noi("me", "Sao mắt con sưng vậy?", cam="nghi", nghi=0.2)

F = Canh("F", "sofaToi", do=["goiRai", "goiKet", "dtBan:sang", SUNG, *VAI], bo=OB, mit=OM, may="still", nhac="im", am="night")
F.im(1.6, bo="ngo_ngac@nhau", mit="buon@xuong", gan=[560, 960, 1.4], tieng=[("tick", 0.4), ("tick", 0.9)])

G = Canh("G", "comToiQua", bo=None, mit=[770, 960, 0.95], may="drift", nhac="lang", am="rain", chuyen="fade")
G.im(2.0, mit="buon@trai", lam_mit="nod", tieng=[("tick", 0.2), ("tick", 0.8), ("tick", 1.4)])

LAU = "tayOm@mit", "tay:bo:210,95~,150,330/an"
GOC = [560, 960, 1.4]
H = Canh("H", "sofaToi", do=["goiRai", "goiKet", "dtBan:sang", SUNG, *VAI], bo=OB, mit=OM, may="still", nhac="am", am="night", chuyen="fade")
H.noi("mit", "Dạ... con mới xắt hành.", cam="buon", giong="diu", nghi=0.2, mit="cuoi_ngai@xuong", bo="buon@nhau")
H.im(2.2, do=["goiRai", "goiKet", "dtBan:sang", SUNG, *LAU], bo_toi=[365, 940, 0.92], mit_toi=[715, 940, 0.92], bo="thuong@nhau", mit="xin@nhau", gan=GOC, tieng=[("heart", 0.5), ("heart", 1.3)])
H.noi("bo", "Tại con về trễ đó mẹ.", cam="buon", giong="diu", nghi=0.3, do=["goiRai", "goiKet", "dtBan:sang", SUNG, *VAI], bo="buon@xuong", mit="ngo_ngac@nhau")

I = Canh("I", "meVui", bo=None, mit=None, may="still", nhac="am")
I.noi("me", "Ừ. Mẹ coi nồi cá đã.", cam="diu")

J = Canh("J", "manToi", bo=None, mit=None, may="still", nhac="im")
J.im(1.0, tieng=[("bonk", 0.0)])

K = Canh("K", "sofaToi", do=["goiRai", "goiKet", "dtBan:toi", SUNG, *VAI], bo=[365, 940, 0.92], mit=[715, 940, 0.92], may="still", nhac="am", am="night")
K.im(1.0, bo="thuong@nhau", mit="ngay_tho@xuong", tieng=[("tick", 0.5)])
K.noi("mit", "Mẹ tắt máy rồi kìa.", cam="nung", giong="diu", mit="ngay_tho@nhau", bo="ngay_tho@len")
K.noi("bo", "Mạng lag. Ôm thêm xíu nữa.", cam="nung", giong="diu", bo="thuong@nhau", mit="cuoi_ngai@nhau")
K.im(1.4, mit_toi=[704, 945, 0.92], mit="cuoi@nhau", bo="cuoi@nhau", lam_mit="lean", tieng=[("heart", 0.3), ("heart", 0.9)])
K.noi("me", "Mạng nhà mẹ tốt lắm.", cam="vui", do=["goiRai", "goiKet", "dtBan:sang", SUNG, *VAI], bo="hoang@xuong", mit="hoang@xuong", nhac="im")

L = Canh("L", "meVa", bo=None, mit=None, may="still", nhac="len")
L.im(0.9, tieng=[("ding", 0.1), ("squeak", 0.5)])

M = Canh("M", "sofaToi", do=["goiRai", "dtBan:sang", SUNG, "goiRoi@bo"], bo=OB, mit=OM, may="still", nhac="len", am="night")
M.im(2.8, bo="ngo_ngac@len", mit="cuoi@nhau", tieng=[("whoosh", 0.0), ("bonk", 0.3), ("boing", 0.5), ("tick", 1.6)])

TAP = tap(A, B, C, D, E, F, G, H, I, J, K, L, M, hook="ĐANG GIẬN MÀ MẸ GỌI", cau_hoi="Đang giận mà mẹ gọi, bạn làm sao?", ru_gui="Kể cho mình nghe nha ♥",
          kieu_cuoi="gia vo roi thanh that", kieu_ket="nguoi thu ba xen vao", nhip=98)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
