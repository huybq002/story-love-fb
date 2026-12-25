"""Tap 30: Ngu roi (KICH-BAN-TAP-29-32.md)."""
from kit import *

GB, GM = [330, 930, 1.0], [750, 930, 1.0]                       # nam tren giuong nhin tu cuoi giuong

A = Canh("A", "giuongSang", do=["goiKe:2", "chanGiuong:1010"], bo=GB, mit=GM, may="drift", nhac="len", am="night")
A.noi("mit", "Chồng quên tắt đèn kìa.", cam="nung", do=["goiKe:2", "chanGiuong:1090,1010"], mit="nghi_ngo@len", bo="ngu")
A.noi("bo", "Anh ngủ rồi.", bo="ngu", mit="nghi_ngo@nhau", nghi=0.2)
A.noi("mit", "Ngủ mà trả lời hả?", cam="nghi", do=["goiKe:2", "chanGiuong:1110"], mit="ngo_ngac@nhau", bo="ngu")
A.noi("bo", "Nói mớ đó.", bo="ngu", mit="tinh_bo@nhau", lam_mit="nod")
A.im(1.6, do=["goiKe:1", "goiNem:!", "chanGiuong:1110", "tay:bo:-/150,-20~"], bo="ngu", mit="hoang@len", lam_mit="sink", tieng=[("whoosh", 0.05), ("hit", 0.5), ("bonk", 1.1)])
A.noi("mit", "Ngủ mà quăng gối hả?", cam="gian", do=["goiKe:1", "chanGiuong:1110"], mit="gian@nhau", bo="ngu")
A.noi("bo", "Mơ thấy ăn trộm.", bo="ngu", mit="nghi_ngo@nhau", lam_bo="nod")
A.im(1.4, mit="nghi_ngo@nhau", gan="mit", tieng=[("tick", 0.2), ("tick", 0.7), ("ding", 1.1)])

B = Canh("B", "mongPho", bo=None, mit=[790, 900, 0.95], may="drift", nhac="am", chuyen="flash")
B.noi("mit", "Em mơ thấy hai tô phở.", cam="nung", mit="ngu", lam_mit="nod", nghi=0.3, tieng=[("sparkle", 0.0)])

C = Canh("C", "giuongSang", do=["goiKe:1", "heMat@bo", "chanGiuong:1110"], bo=GB, mit=GM, may="still", nhac="len", am="night", chuyen="flash")
C.im(1.0, bo="ngu", mit="ngu", gan="bo", tieng=[("pop", 0.1)])
C.noi("bo", "...Có tô nào của anh hông?", cam="nung", bo="ngu", mit="ngu", nghi=0.2)
C.im(1.8, do=["goiKe:1", "haMieng@bo", "chanGiuong:1110"], bo="ngu", mit="cuoi@nhau", tieng=[("snore", 0.6), ("snore", 1.3)])
C.im(1.0, do=["goiKe:1", "haMieng@bo", "quangMat@bo", "chanGiuong:1110"], bo="ngu", mit="thuong@nhau", gan="bo", nhac="am", tieng=[("snore", 0.4)])
C.im(1.2, do=["goiKe:1", "haMieng@bo", "quangMat@bo", "chanGiuong:1085,1130", "tay:mit:-300,190/-130,205"], bo="ngu", mit="cuoi@do", tieng=[("whoosh", 0.1), ("heart", 0.7)])

D = Canh("D", "gocCongTac", do=["tay:mit:-280,-130,-190,120/-"], bo=None, mit=[790, 880, 1.0], ao_mit=None, may="still", nhac="am", am="night", chuyen="fade")
D.im(0.9, mit="ngay_tho@trai", mit_toi=[720, 880, 1.0], tieng=[("step", 0.0), ("creak", 0.3), ("tick", 0.8)])

F = Canh("F", "phongDem", do=["ghe", "bongToi"], bo=[270, 930, 0.95], mit=[960, 880, 0.95], may="still", nhac="im", am="night")
F.im(0.9, bo="ngu", mit="hoang@trai", lam_mit="sneak", mit_toi=[860, 880, 0.95], tieng=[("power", 0.0), ("step", 0.4)])
F.im(0.9, do=["ghe:va", "bongToi"], may="shake", bo="ngu", mit="khoc@xuong", lam_mit="jump", tieng=[("bonk", 0.0), ("hit", 0.02)])
F.noi("mit", "Ui da, cái ghế.", cam="buon", giong="diu", do=["ghe", "bongToi"], mit="khoc@xuong", bo="ngu", lam_mit="shiver", nghi=0.3)
F.im(2.4, do=["ghe", "bongToi:soi"], bo="ngu", mit="ngo_ngac@trai", nhac="am", tieng=[("pop", 0.1), ("sparkle", 0.6), ("heart", 1.5)])
F.im(1.2, mit_toi=[660, 880, 0.95], mit="cuoi@nhau", bo="ngu", lam_mit="sneak", tieng=[("step", 0.1), ("step", 0.5), ("step", 0.9)])

G = Canh("G", "giuongToi", do=["goiKe:1", "chanGiuong:1090", "bongToi:chan"], bo=GB, mit=GM, may="drift", nhac="am", am="night", chuyen="fade")
G.noi("mit", "Ngủ mà soi đèn hả?", cam="nung", giong="diu", mit="cuoi@nhau", bo="ngu", nghi=0.1)
G.im(1.6, mit="nghi_ngo@nhau", bo="ngu", tieng=[("tick", 0.2), ("tick", 0.7), ("tick", 1.2)])
G.noi("bo", "...Khò.", cam="vui", giong="diu", bo="ngu", mit="cuoi@nhau", nghi=0.4)
G.im(3.0, do=["goiKe:1", "chanGiuong:1090", "bongToi:tat", "matCuoi@bo", "matCuoi@mit"], bo="cuoi", mit="cuoi", tieng=[("tick", 0.0), ("heart", 0.9), ("heart", 1.7)])

TAP = tap(A, B, C, D, F, G, hook="AI TẮT ĐÈN ĐÂY?", cau_hoi="Nhà bạn ai phải đi tắt đèn?", ru_gui="Gửi cho người đó nè ♥",
          kieu_cuoi="cai cun toi cung", kieu_ket="im lang roi mot chu", nhip=92)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True                                            # doi canh khong co nguoi (tay dang cam do)
