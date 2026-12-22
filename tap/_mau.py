"""KICH BAN MAU (tap 19 "Noi doi la no keu", da duoc duyet va dung). Doc het chu giai truoc khi viet tap moi.
Khong chep lai tro may noi that: chi hoc cach dat nhip."""
from kit import *

# CANH A ---------------------------------------------------------------
# Mot dao cu duy nhat (may) tao ra ca tap. Nguoi xem hieu luat choi trong 3 giay dau.
A = Canh("A", "phongToi", do=["machine:off"], ao_bo="pj", ao_mit="pj", may="push", nhac="nhe")

# Cau 1 = luat choi, noi ngay giay 0. Khong chao, khong dan nhap. Hai nguoi co hai thai do NGUOC nhau: Mit gian, Bo ngo ngac.
A.noi("mit", "Máy này, nói dối là nó kêu.", mit="gian@nhau", bo="ngo_ngac@do")
# Bo tu tin -> nguoi xem biet truoc la Bo sap bi be mat (khan gia biet truoc nhan vat = to mo).
A.noi("bo", "Anh có gì mà sợ.", nghi=0, gan="bo", bo="nghi_ngo@nhau")
# Tra ngay lap tuc, KHONG LOI. Am thanh la cau tra loi. nghi=0 o cau truoc de tieng TE cat ngang.
A.im(0.8, may="shake", do=["machine:on"], bo="hoang@do", lam_bo="jump", tieng=["te"])

# Cau hoi ma nguoi xem nao cung tung gap = ly do de gui cho nguoi yeu.
A.noi("mit", "Em có mập lên hông?", do=["machine:off"], gan="mit", mit="ngay_tho@nhau")
# Nhip im DAI NHAT tap (1.4 giay) dat dung cho cang nhat: can canh, mo hoi, tich tac. Noi vao day la mat hai.
A.im(1.4, gan="bo", bo="hoang@thang", lam_bo="shiver", mo_hoi="bo", tieng=[("tick", 0.1), ("tick", 0.45), ("tick", 0.8), ("tick", 1.15)])
A.noi("bo", "Hông. Em vừa xinh.", nghi=0, bo="hoang@nhau")
# Ca hai cung nhin may. Nguoi xem doan se keu -> may lai bao THAT. Lat ky vong bang su diu dang.
A.im(1.1, bo="ngo_ngac@do", mit="ngo_ngac@do", tieng=[("tick", 0.2), ("tick", 0.6)])
A.im(0.9, do=["machine:ok"], mit="cuoi", bo="cuoi_ngai", lam_mit="hop", mo_hoi="", tieng=["ding"])

# DOI VAI: nguoi hoi thanh nguoi bi hoi. Moi tap can mot lan doi quyen luc.
A.noi("bo", "Tới lượt em. Em giận anh hông?", do=["machine:off"], gan="bo", bo="ngay_tho@nhau", mit="ngo_ngac")
A.noi("mit", "Hông. Em bình thường.", nghi=0, gan="mit", mit="tinh_bo@phai")
A.im(1.2, may="shake", do=["machine:on"], mit="hoang@do", bo="nghi_ngo@nhau", lam_mit="jump", tieng=["te", ("te", 0.42)])

# KHOANG LANG THAT: ly do gian la vi THUONG, khong phai vi loi lam. Giong diu, cau ngan, nghi dai sau cau dau nhat.
A.noi("bo", "Giận chuyện gì, nói anh nghe.", nghi=0.2, giong="diu", do=["machine:off"], bo="xin@nhau", mit="buon@do", lam_bo="lean")
A.noi("mit", "Hôm qua chồng ngủ trước em.", nghi=0.2, giong="diu", gan="mit", mit="buon@do")
A.noi("mit", "Em chưa kịp kể chuyện mà.", nghi=0.4, giong="diu", gan="mit", may="still", mit="xin@do")

# CANH B --------------------------------------------------------------- den bat sang = tinh cam am lai (boi canh ke chuyen thay loi)
B = Canh("B", "phongAm", do=["machine:off"], ao_bo="pj", ao_mit="pj", chuyen="fade", nhac="am")
B.im(1.0, bo="cuoi", mit="hoang@nhau", tieng=["tick"])
# Tinh yeu bang HANH DONG ("thuc de nghe"), khong noi "anh yeu em".
B.noi("bo", "Giờ kể đi. Anh thức.", nghi=0.3, giong="diu", bo_toi=[370, 870, 1.0], bo="ngay_tho@nhau", mit="ngay_tho@nhau", lam_bo="lean")
B.im(1.0, gan="mit", mit="cuoi", lam_mit="hop", tieng=[("heart", 0.1)])
# KET: do vat o cau 1 quay lai va noi thay long Mit. Khong them loi giai thich nao sau tieng TE.
B.noi("mit", "Hứ. Em hết thương chồng rồi.", nghi=0, mit="gian@phai", bo="xin@nhau", lam_mit="away")
B.im(1.5, may="shake", do=["machine:smoke"], mit="hoang@do", bo="ngo_ngac@do", lam_mit="jump", tieng=["te", ("te", 0.45), ("te", 0.9)])
B.im(2.7, may="push", mit="cuoi_ngai", bo="cuoi", lam_mit="lean", lam_bo="lean", tieng=["te", ("te", 0.45), ("sparkle", 0.9), ("te", 1.2)])

TAP = tap(A, B, hook="NÓI DỐI LÀ NÓ KÊU", cau_hoi='Gửi cho người hay nói "Em bình thường"', ru_gui="Bạn dám hỏi người ấy câu gì?",
          kieu_cuoi="may vach mat", kieu_ket="do vat noi thay", nhip=96)
