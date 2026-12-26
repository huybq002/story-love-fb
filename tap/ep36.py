"""Tap 36: Mot soi mot ngan (KICH-BAN-TAP-33-37.md)."""
from kit import *

NB, NM = [310, 965, 0.95], [690, 830, 0.92]                     # Bo ngoi truoc, Mit dung sau
def ly(n, k="giu"): return ["gheDau:bo@bo", f"lyXu:{n}", f"nhip:{k}@mit", "tay:mit:an/-"]   # nho = nhip cham dau Bo roi giat len

A = Canh("A", "hienTre", do=ly("0-phai", "nho"), bo=NB, mit=NM, may="still", nhac="len", tren="bo")
A.noi("mit", "Bạc nè! Một ngàn!", cam="vui", mit="cuoi@nhau", bo="khoc@len", lam_bo="shiver", tieng=[("pop", 0.0)])
A.im(1.0, do=ly("1-phai!"), bo="buon@len", mit="cuoi@phai", tieng=[("ding", 0.3)])
A.im(0.6, do=ly("2-phai!", "nho"), bo="hoang@len", lam_bo="shiver", mit="cuoi@xuong", tieng=[("pop", 0.0), ("ding", 0.3)])
A.im(0.5, do=ly("3-phai!", "nho"), bo="hoang@len", lam_bo="shiver", tieng=[("pop", 0.0), ("ding", 0.3)])
A.im(0.5, do=ly("4-phai!", "nho"), bo="hoang@len", lam_bo="shiver", tieng=[("pop", 0.0), ("ding", 0.3)])
A.noi("bo", "Sao anh già lẹ vậy?", cam="buon", do=ly("4-phai"), bo="buon@xuong", mit="cuoi_ngai@len")
A.noi("mit", "Tại chồng hay cãi vợ đó.", cam="nung", mit="tinh_bo@nhau", bo="buon@xuong")
A.im(1.8, do=["gheDau:bo@bo", "lyXu:4-phai", "namToc@mit", "tay:mit:-/152,268,180,310"], bo="ngay_tho@trai", mit="cuoi_ngai@phai", gan=[600, 950, 1.3], tieng=[("tick", 0.3), ("tick", 0.8), ("squeak", 1.2)])

B = Canh("B", "hienTre", do=["gheDau:bo@bo", "lyXu:4-phai"], bo=[225, 930, 0.92], mit=[855, 880, 0.92], may="still", nhac="nhe")
B.noi("bo", "Đưa anh coi mấy sợi đó.", cam="nghi", bo="nghi_ngo@nhau", mit="hoang@nhau")
B.im(1.4, do=["gheDau:bo@bo", "lyXu:4-phai", "soiToc", "tay:bo:-/an"], bo="nghi_ngo@do", mit="hoang@len", mo_hoi="mit", tieng=[("sparkle", 0.1), ("tick", 0.8)])
B.noi("mit", "Mấy sợi này... sắp bạc.", cam="nung", mit="cuoi_ngai@len", bo="tinh_bo@nhau", mo_hoi="mit")

C = Canh("C", "hienMua", do=["doiGhe@bo", "doiGhe@mit", "lyOm@mit", "tay:bo:-160,-250,-330,60/160,-250,330,60", "tay:mit:-150,330/160,-250,330,60"], bo=[250, 930, 0.92], mit=[740, 930, 0.92], may="hand", nhac="len", am="rain")
C.im(1.4, bo_toi=[330, 930, 0.92], mit_toi=[800, 930, 0.92], bo="hoang@len", mit="hoang@phai", lam_bo="walk", lam_mit="walk", tieng=[("thunder", 0.0), ("step", 0.4), ("step", 0.8)])

DB, DM = [400, 780, 0.92], [740, 975, 0.95]                     # doi cho: Mit ngoi truoc, Bo dung sau
D = Canh("D", "phongTru", do=["gheDau:mit@mit", "lyXu:4-phai", "nhip:bo@bo", "tay:bo:-/240,-70,290,110"], bo=DB, mit=DM, may="still", nhac="len", am="rain", chuyen="wipe")
D.noi("bo", "Giờ tới lượt anh nhổ!", cam="vui", bo="cuoi@nhau", mit="hoang@len")
D.im(1.4, do=["gheDau:mit@mit", "lyXu:4-keo!", "nhip:bo@bo", "tay:bo:-140,360/240,-70,290,110"], bo="cuoi@xuong", mit="gian@trai", tieng=[("squeak", 0.1), ("tick", 0.7), ("tick", 0.95)])
VACH = ["gheDau:mit@mit", "lyXu:4-keo", "tocBac@mit", "nhip:tay@bo", "tay:bo:-/300,20,250,130"]
D.im(1.0, do=VACH, bo="cuoi@phai", mit="ngay_tho@phai", gan=[600, 880, 1.3], tieng=[("sparkle", 0.4)])
D.im(1.4, do=VACH, bo="buon@phai", mit="ngay_tho@phai", gan=[600, 880, 1.3], nhac="lang", tieng=[("tick", 0.3), ("heart", 0.8)])
D.noi("mit", "Có sợi nào hông chồng?", cam="nung", do=VACH, mit="ngay_tho@len", bo="buon@phai", nghi=0.3)
D.im(2.2, do=["gheDau:mit@mit", "lyXu:4-keo", "tay:bo:-/330,40~,250,130"], bo="thuong@phai", mit="ngay_tho@phai", gan=[600, 880, 1.3], nhac="am", tieng=[("squeak", 0.3), ("heart", 1.2)])
D.noi("bo", "Hổng có. Còn trẻ măng à.", cam="diu", giong="diu", nghi=0.4, do=["gheDau:mit@mit", "lyXu:4-keo"], bo="thuong@phai", mit="cuoi@trai")

E = Canh("E", "guongDem", do=["noCam@mit", "tocBac@mit", "tay:mit:-140,250/-"], bo=None, mit=[745, 890, 0.92], ao_mit="pj", may="drift", nhac="am", am="night", no="khong", chuyen="fade")
E.im(1.2, mit="ngo_ngac@len", tieng=[("pop", 0.1), ("sparkle", 0.5)])
E.im(1.0, mit="thuong@trai", tieng=[("snore", 0.1)])
E.noi("mit", "Chồng nói xạo dở ghê.", cam="diu", giong="diu", nghi=0.3, mit="cuoi_ngai@trai")

F = Canh("F", "giuongKhuya", do=["chanKhuya", "lyXu:3-phai", "tocBac@mit", "xuTay", "tay:mit:-250,320/-"], bo=[290, 900, 0.95], mit=[790, 870, 0.92], ao_bo="pj", ao_mit="pj", may="push", nhac="am", am="night", no="khong", chuyen="fade")
F.im(3.4, bo="ngu", mit="thuong@xuong", tieng=[("ding", 0.6), ("heart", 1.4), ("heart", 2.3)])

TAP = tap(A, B, C, D, E, F, hook="MỘT SỢI MỘT NGÀN NHA", cau_hoi="Ai đang nhổ tóc bạc cho bạn?", ru_gui="Gửi cho người đó nha ♥",
          kieu_cuoi="an gian bi bat", kieu_ket="do vat noi thay loi", nhip=94)
for _l in TAP:
    if _l.get("text"): _l["dien"] = True
    _l["lien"] = True
