"""PHIM DAI 16:9 "NHÀ RÁI CÁ". Moi canh khai bao tren dong dau cua canh:
set, cam, cast={ten:[x,y,scale]} (hoac 6 gia tri neu di chuyen), cos={ten:trang phuc}, emo={ten:(mat,may)} (giu den khi doi),
anim={ten:walk|hop|shiver|sleep|nod|sneak}, flip=[ten], card, title, tr, cont (khong re-pop), arr=[ten moi vao], pop, hook, endq.
Nhan vat: bo, mit, tu (Ba Tu), ti (Cau Ti), lan, ha (Sep Ha), ba (Chu Ba), chu (ong chu tra sua, chi co giong qua dien thoai)."""
BASE = dict(rate="+0%", pitch="+0Hz", vol="+0%")
FLOOR = 800


def P(x, s=0.58):
    return [x, round(FLOOR - 420 * s), s]


def M(x0, x1, s=0.58):
    return [x0, round(FLOOR - 420 * s), s, x1, round(FLOOR - 420 * s), s]


def L(scene, who, text, pad=0.35, **kw):
    d = dict(scene=scene, who=who, text=text, pad=pad, **BASE)
    d.update(kw)
    return d


def Z(scene, dur, cap=None, pad=0.0, **kw):
    return dict(scene=scene, who="-", text="", dur=dur, pad=pad, cap=cap, **BASE, **kw)


AMBF = {("film1", "K1"): "hum", ("film1", "F1"): "hum", ("film1", "F2"): "hum", ("film1", "D1"): "night", ("film1", "N1"): "night", ("film1", "N2"): "night",
        ("film1", "T"): "night", ("film1", "B"): "traffic"}

E_NEUT, E_WORRY, E_ANG, E_WIDE, E_HAP = ("open", "none"), ("open", "worry"), ("angry", "angry"), ("wide", "worry"), ("happy", "up")

FILMS = {"film1": [
    # ---------------- MO DAU: hanh lang
    L("O", "mit", "Anh mua cái gì vậy?", 0.3, set="hall", cam="push", cast=dict(mit=P(620), bo=P(980)), cos=dict(mit="apron", bo="work"), emo=dict(mit=("open", "up"), bo=E_WORRY),
      hook="AI GỬI GÓI HÀNG NÀY?", tr="fade", sfx=[("knock", 0.0)], mood="nghi"),
    L("O", "bo", "Anh không mua gì hết!", 0.3, emo=dict(bo=E_WIDE), anim=dict(bo="shiver"), mood="hoang"),
    L("O", "mit", "Vậy sao nó ghi tên anh?", 0.3, emo=dict(mit=("half", "angry"))),
    L("O", "bo", "Gửi anh Bo. Người gửi: Lan. Lan nào?", 0.3, emo=dict(bo=E_WIDE), mood="hoang"),
    L("O", "mit", "Ừ. Lan nào?", 0.35, emo=dict(mit=E_ANG), mood="gian"),
    Z("O", 1.5, "(Thùng giấy rung lên: ting ting ♪)", sfx=[("ding", 0.2), ("ding", 0.6)], emo=dict(mit=E_WIDE, bo=E_WIDE)),
    Z("O2", 3.2, None, set="hall", cam="pull", cast=dict(mit=P(620), bo=P(980)), cos=dict(mit="apron", bo="work"), emo=dict(mit=E_ANG, bo=E_WORRY), cont=True,
      title=["NHÀ RÁI CÁ", "Tập 1 · Gói hàng không tên"], sfx=[("sparkle", 0.1)]),
    # ---------------- BEP
    L("K1", "bo", "Anh còn mười phút. Em đừng mở thùng nhé, có thể là bom.", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(430), mit=P(760)), cos=dict(bo="work", mit="apron"),
      emo=dict(bo=E_WORRY, mit=E_NEUT), card="BẾP NHÀ BO & MÍT · 7:50", tr="fade", anim=dict(bo="walk"), mood="hoang"),
    L("K1", "mit", "Bom mà có nhạc chuông hả?", 0.3, emo=dict(mit=("half", "up")), anim=dict(bo="")),
    L("K1", "bo", "Bom hiện đại.", 0.5, emo=dict(bo=E_HAP)),
    Z("K1", 2.2, "(Mít chỉnh cà vạt lệch cho chồng, rồi chỉnh luôn nút áo)", cast=dict(bo=P(560), mit=P(760)), emo=dict(bo=("happy", "none"), mit=("happy", "none")), pop=["♥", 660, 250], sfx=[("sparkle", 0.4)]),
    L("K1", "mit", "Hôm nay anh có việc gì to không?", 0.3, emo=dict(mit=("happy", "none"), bo=("happy", "none")), mood="diu"),
    L("K1", "bo", "Báo cáo cuối năm. Sếp giao hôm qua.", 0.3, emo=dict(bo=E_WORRY, mit=E_NEUT)),
    L("K1", "mit", "Cố lên. Có gì nói em nghe.", 0.5, emo=dict(mit=("happy", "none"), bo=("happy", "none")), mood="diu"),
    L("K2", "tu", "Nghe nói nhà này có khách lạ từ sáng sớm hả?", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(430), mit=P(760), tu=P(1700)), cos=dict(bo="work", mit="apron", tu="main"),
      emo=dict(tu=("wide", "up"), bo=E_WORRY, mit=E_NEUT), cont=True, arr=["tu"], sfx=[("pop", 0.0)]),
    L("K2", "mit", "Dạ con chào bà. Khách tên là cái thùng ạ.", 0.3, emo=dict(mit=("happy", "up"))),
    L("K2", "tu", "Bà thấy hết rồi. Sáng nay anh Sơn giao hàng đứng ngoài hành lang mười phút, nhìn cái nhãn xong tặc lưỡi: số phận oan trái!", 0.3, emo=dict(tu=("open", "up")), mood="vui"),
    L("K2", "bo", "Số phận gì ạ?", 0.3, emo=dict(bo=E_WIDE), mood="hoang"),
    L("K2", "tu", "Thì cái nhãn có tên người gửi là con gái đó. Bà nói thế thôi, bà không nói gì hết.", 0.4, emo=dict(tu=("happy", "up"), mit=("half", "angry")), anim=dict(tu="nod")),
    L("K3", "ti", "Chị ơi, nhà còn cơm không? Em đói từ hôm qua rồi.", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(430), mit=P(760), tu=P(1700), ti=P(1050)), cos=dict(bo="work", mit="apron", tu="main", ti="main"),
      emo=dict(ti=("half", "none")), cont=True, arr=["ti"], sfx=[("pop", 0.0)], mood="don"),
    L("K3", "mit", "Hôm qua em đâu có ở đây.", 0.3, emo=dict(mit=("half", "up"))),
    L("K3", "ti", "Cho nên em đói từ hôm qua. Ồ, quà gì to thế?", 0.3, emo=dict(ti=("wide", "up")), mood="vui"),
    L("K4", "bo", "Không ai được mở! Anh về sẽ mở cùng em!", 0.3, set="kitchen", cam="drift", cast=dict(bo=M(560, 120), mit=P(760), tu=P(1700), ti=P(1050)), cos=dict(bo="work", mit="apron", tu="main", ti="main"),
      emo=dict(bo=E_WIDE, mit=E_NEUT, tu=E_NEUT, ti=("wide", "up")), cont=True, anim=dict(bo="walk"), sfx=[("step", 0.3)], mood="hoang"),
    Z("K4", 1.3, "(Bo vấp ngưỡng cửa, chiếc giày bay ra hành lang)", emo=dict(mit=("happy", "up"), tu=("happy", "up"), ti=("happy", "up")), sfx=[("bonk", 0.2), ("cheer", 0.4)]),
    L("K4", "mit", "Ai là Lan vậy trời.", 0.6, emo=dict(mit=("half", "angry")), mood="gian"),
    # ---------------- MIT LAM VIEC
    Z("W", 1.2, "(Điện thoại reo)", set="desk", cam="push", cast=dict(mit=P(960, 0.64)), cos=dict(mit="home"), emo=dict(mit=("half", "worry")), card="MÍT LÀM VIỆC · 9:30", tr="fade", sfx=[("ring", 0.0)]),
    L("W", "chu", "Mít à, logo này trông giống cái bánh bao. Làm lại nhé, sáng mai tôi cần.", 0.3, phone=True, emo=dict(mit=("open", "worry")), mood="gian"),
    L("W", "mit", "Dạ vâng, bánh bao ạ. Em sửa ngay.", 0.4, emo=dict(mit=("open", "worry")), mood="don"),
    L("W", "mit", "Hạn của sếp tôi, hạn của ông chủ trà, mà trong bếp còn cái hộp tên Lan. Một ngày đẹp trời!", 0.5, emo=dict(mit=("half", "angry")), anim=dict(mit="shiver"), mood="gian"),
    # ---------------- VAN PHONG
    Z("F1", 1.6, "(Sếp Hà vội giấu miếng bánh quy sau tờ báo)", set="office", cam="drift", cast=dict(ha=P(760), bo=P(1330)), cos=dict(ha="main", bo="work"), emo=dict(ha=("wide", "none"), bo=E_WORRY),
      card="CÔNG TY · 10:00", tr="fade", sfx=[("squeak", 0.3)]),
    L("F1", "ha", "Bo. Báo cáo cuối năm, năm giờ chiều hôm nay tôi cần.", 0.3, emo=dict(ha=("half", "angry")), mood="lanh"),
    L("F1", "bo", "Dạ, hôm qua sếp nói là thứ sáu mà?", 0.3, emo=dict(bo=E_WIDE)),
    L("F1", "ha", "Hôm qua tôi nói vậy. Hôm nay là hôm nay.", 0.4, emo=dict(ha=("half", "angry")), mood="lanh"),
    L("F1", "bo", "Dạ vâng.", 0.5, emo=dict(bo=("down", "worry")), mood="don"),
    L("F2", "lan", "Bo ơi, bánh tới chưa?", 0.3, set="office2", cam="drift", cast=dict(bo=P(850), lan=P(1250)), cos=dict(bo="work", lan="main"), emo=dict(lan=("happy", "up"), bo=E_WORRY), cont=True, arr=["lan"], mood="vui"),
    L("F2", "bo", "Bánh nào ạ?", 0.3, emo=dict(bo=E_WIDE)),
    L("F2", "lan", "Cái bánh chị gửi cảm ơn em! Hôm trước em giúp chị làm bảng số liệu, chị đặt bánh rồi!", 0.3, mood="vui"),
    Z("F2", 1.2, "(Điện thoại Bo reo: Mít gọi video)", sfx=[("ring", 0.0)], emo=dict(bo=E_WIDE)),
    L("F2", "mit", "Anh Bo. Em hỏi: bên cạnh anh có ai không?", 0.3, phone=True, mood="nghi"),
    L("F2", "lan", "Chào em Mít nha! Chị Lan đây! Bánh có tới chưa em? Có mềm không? Có đẹp không?", 0.3, emo=dict(lan=("happy", "up"), bo=("wide", "worry")), anim=dict(lan="hop"), mood="vui"),
    L("F2", "mit", "Dạ tới rồi chị. Em cảm ơn chị. Em sẽ xử lý.", 0.4, phone=True, mood="gian"),
    L("F2", "bo", "Chị Lan, em nghĩ em vừa gặp rắc rối.", 0.3, emo=dict(bo=("down", "worry"), lan=("open", "up")), anim=dict(lan=""), mood="hoang"),
    L("F2", "lan", "Rắc rối gì? Chị chỉ gửi bánh thôi mà!", 0.6, emo=dict(lan=("wide", "up"))),
    # ---------------- TIEM TAP HOA
    L("G1", "tu", "Bây giờ là họp kín. Ai nói gì ở đây, hết buổi họp là xóa.", 0.3, set="grocery", cam="push", cast=dict(mit=P(480), ti=P(680), tu=P(1450)), cos=dict(mit="home", ti="main", tu="main"),
      emo=dict(tu=("half", "angry"), mit=E_WORRY, ti=E_NEUT), card="TIỆM TẠP HÓA BÀ TƯ · 12:00", tr="fade", mood="lanh"),
    L("G1", "mit", "Con chỉ muốn biết bên trong có gì.", 0.3, emo=dict(mit=E_WORRY)),
    L("G1", "ti", "Em xin mở. Em là người nhà, em có quyền.", 0.3, emo=dict(ti=("wide", "up")), anim=dict(ti="hop")),
    L("G1", "tu", "Cậu chưa ăn trưa thì cậu không được mở. Bà đã bảo.", 0.4, emo=dict(tu=("half", "angry")), anim=dict(ti=""), mood="lanh"),
    Z("G1", 1.4, "(Mít xé băng keo, từ từ mở nắp)", sfx=[("creak", 0.1)], emo=dict(mit=E_WIDE, ti=E_WIDE, tu=E_WIDE)),
    Z("G2", 1.6, "Bên trong là một chiếc bánh kem trái tim khổng lồ: CẢM ƠN BO ♥ LAN", set="grocery_cake", cam="push", cast=dict(mit=P(480), ti=P(680), tu=P(1500)), cos=dict(mit="home", ti="main", tu="main"),
      emo=dict(mit=("wide", "none"), ti=("wide", "none"), tu=("wide", "none")), cont=True, sfx=[("gasp", 0.0), ("hit", 0.2)]),
    L("G2", "tu", "Chết rồi.", 0.35, emo=dict(tu=E_WIDE), mood="hoang"),
    L("G2", "ti", "Anh Bo... không ngờ.", 0.35, emo=dict(ti=E_WIDE)),
    L("G2", "mit", "Em sẽ hỏi thẳng.", 0.3, emo=dict(mit=("half", "angry")), mood="gian"),
    L("G2", "tu", "Không, không hỏi thẳng. Con phải diễn. Phải để nó tự khai. Bà vẽ kế hoạch cho con đây: bắt cá.", 0.4, emo=dict(tu=("open", "up")), anim=dict(tu="nod")),
    L("G2", "ti", "Ngon thật.", 0.3, emo=dict(ti=("happy", "none")), sfx=[("pop", 0.0)], mood="vui"),
    L("G2", "mit", "Tí!", 0.25, emo=dict(mit=E_ANG), mood="gian"),
    L("G2", "ti", "Em nếm cho chị coi có độc không!", 0.4, emo=dict(ti=("happy", "up")), mood="vui"),
    Z("G2", 2.2, "(Chú Ba bảo vệ liếc vào cửa kính. Bà Tư đỏ mặt, giả vờ không thấy)", emo=dict(tu=("happy", "none")), sfx=[("sparkle", 0.4)], pop=["♥", 1840, 400]),
    # ---------------- BUA TOI
    L("D1", "mit", "Hôm nay em nấu cá kho. Anh ngồi đi.", 0.3, set="dining", cam="drift", cast=dict(mit=P(760, 0.62), bo=P(1200, 0.62)), cos=dict(mit="dress", bo="home"),
      emo=dict(mit=("happy", "up"), bo=("half", "worry")), card="TỐI · 19:30", tr="fade", mood="diu"),
    L("D1", "bo", "Em đẹp quá. Có chuyện gì hả?", 0.3, emo=dict(bo=("open", "worry"), mit=("happy", "up"))),
    L("D1", "mit", "Không có chuyện gì. Em chỉ muốn vợ chồng mình ăn bữa cơm thật dịu dàng.", 0.3, mood="diu"),
    L("D1", "bo", "Dịu dàng nghe hơi đáng sợ.", 0.3, emo=dict(bo=E_WORRY)),
    Z("D1", 2.4, "(Mít gắp cá đút cho Bo. Hai người nhìn nhau dưới ánh nến)", emo=dict(mit=("happy", "none"), bo=("happy", "none")), pop=["♥", 980, 360], sfx=[("sparkle", 0.3)]),
    L("D1", "bo", "Ngon quá. Cá kho của em là nhất.", 0.3, emo=dict(bo=("happy", "up"), mit=("happy", "none")), mood="vui"),
    L("D1", "mit", "Anh Bo. Anh có gì muốn nói với em không?", 0.3, emo=dict(mit=("half", "angry"), bo=("open", "none")), mood="gian"),
    L("D1", "bo", "Em đừng mở ngăn kéo thứ ba!", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), sfx=[("gasp", 0.0)], mood="hoang"),
    Z("D1", 1.4, "(Im lặng. Tiếng đồng hồ tích tắc)", sfx=[("tick", 0.1), ("tick", 0.7)], emo=dict(mit=("half", "none"), bo=("wide", "worry"))),
    L("D1", "mit", "Ngăn kéo thứ ba.", 0.4, emo=dict(mit=("half", "none")), mood="lanh"),
    L("D1", "bo", "Ý anh là ngăn kéo nào cũng được, trừ ngăn kéo thứ ba.", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), mood="hoang"),
    L("D1", "mit", "Em hiểu rồi. Anh ăn thêm cơm đi.", 0.4, emo=dict(mit=("happy", "none")), mood="gian"),
    L("D1", "bo", "Mình vừa làm gì vậy trời.", 0.6, emo=dict(bo=("down", "worry")), anim=dict(bo=""), mood="buon"),
    # ---------------- DEM
    Z("N1", 2.0, "(Nửa đêm. Bo ngáy khò khò vì kiệt sức)", set="bedroom", cam="drift", cast=dict(bo=P(560, 0.5), mit=M(1250, 1180, 0.56)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("open", "none")), anim=dict(bo="sleep", mit="sneak"), tr="fade", card="NỬA ĐÊM", sfx=[("snore", 0.1)]),
    L("N1", "mit", "Xin lỗi anh, em chỉ xem một chút thôi.", 0.4, emo=dict(mit=("open", "worry")), mood="don"),
    Z("N2", 1.2, "(Ngăn kéo thứ ba mở ra)", set="bedroom_open", cam="push", cast=dict(bo=P(520, 0.5), mit=P(1000, 0.58)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("wide", "none")), anim=dict(bo="sleep"), cont=True, sfx=[("creak", 0.0)]),
    L("N2", "mit", "Sổ tiết kiệm. Và biên nhận đặt cọc, tiệm Ánh Vàng, tháng mười hai nhận hàng.", 0.4, emo=dict(mit=("wide", "up")), mood="nghi"),
    L("N2", "mit", "Tiệm Ánh Vàng là tiệm gì vậy trời?", 0.5, emo=dict(mit=("open", "worry")), mood="nghi"),
    Z("N2", 2.2, "(Mít gấp biên nhận đúng nếp cũ, đóng ngăn kéo, đắp lại chăn cho Bo ♥)", emo=dict(mit=("happy", "none")), pop=["♥", 520, 300], sfx=[("creak", 0.2), ("sparkle", 1.2)]),
    # ---------------- SANG HOM SAU
    Z("H1", 1.2, "(Tiếng gõ cửa dồn dập)", set="hall_am", cam="shake", cast=dict(bo=P(560), mit=P(760), lan=P(1100), ha=P(1450)), cos=dict(bo="home", mit="apron", lan="main", ha="main"),
      emo=dict(bo=("half", "worry"), mit=E_NEUT, lan=("wide", "worry"), ha=("half", "none")), card="SÁNG HÔM SAU · 7:00", tr="fade", sfx=[("knock", 0.0), ("knock", 0.5)]),
    L("H1", "lan", "Bo ơi, chị xin lỗi, chị đặt nhầm địa chỉ!", 0.3, emo=dict(lan=("wide", "worry")), anim=dict(lan="hop"), cam="drift", mood="hoang"),
    L("H1", "bo", "Địa chỉ gì ạ?", 0.3, emo=dict(bo=E_WIDE)),
    L("H1", "lan", "Bánh sinh nhật sếp! Chị muốn gửi bánh đến công ty, mà ghi nhầm địa chỉ nhà em. Tiệm bánh còn in gộp hai tấm thiệp làm một!", 0.4, emo=dict(lan=("wide", "up"))),
    L("H1", "mit", "Bánh sinh nhật sếp ạ?", 0.3, emo=dict(mit=("wide", "up"))),
    L("H1", "ha", "Hôm nay là sinh nhật tôi. Không ai cần phải làm gì cả.", 0.4, emo=dict(ha=("down", "none")), mood="lanh"),
    L("H2", "ha", "Nhưng mà bánh của tôi đâu?", 0.3, set="hall_cake", cam="push", cast=dict(bo=P(560), mit=P(760), lan=P(1000), ha=P(1260), ti=P(1620, 0.5)), cos=dict(bo="home", mit="apron", lan="main", ha="main", ti="main"),
      emo=dict(ha=("half", "angry"), ti=("wide", "none")), cont=True, arr=["ti"], mood="lanh"),
    Z("H2", 1.4, "(Cả bọn mở nắp. Chiếc bánh đã mất một góc lớn, đúng chỗ chữ BO)", emo=dict(mit=("wide", "none"), lan=("wide", "none"), bo=("wide", "worry"), ha=("wide", "none")), sfx=[("gasp", 0.0)]),
    L("H2", "ha", "Ai ăn bánh sinh nhật của tôi?", 0.3, emo=dict(ha=("half", "angry")), mood="lanh"),
    L("H2", "ti", "Em nếm giúp xem có độc không!", 0.4, emo=dict(ti=("wide", "worry")), anim=dict(ti="shiver"), mood="hoang"),
    L("H2", "ha", "Ngon thật. Ai cắt mất tim của tôi?", 0.3, emo=dict(ha=("happy", "up")), mood="vui"),
    Z("H2", 1.4, "(Cả bọn cười ồ)", emo=dict(bo=("happy", "up"), mit=("happy", "up"), lan=("happy", "up"), ha=("happy", "up"), ti=("happy", "up")), sfx=[("cheer", 0.0)]),
    L("H2", "mit", "Em xin lỗi anh. Em ghen mà không hỏi.", 0.35, emo=dict(mit=("down", "worry"), bo=("open", "none")), mood="don"),
    L("H2", "bo", "Em ghen là chuyện tốt. Chứng tỏ em còn thương anh.", 0.35, emo=dict(bo=("happy", "none"), mit=("happy", "none")), mood="diu"),
    Z("H2", 1.8, "(Mít đấm nhẹ vào vai Bo, rồi tựa đầu vào vai chồng ♥)", pop=["♥", 660, 280], sfx=[("sparkle", 0.3)]),
    # ---------------- BAN CONG
    L("B", "mit", "Anh Bo. Em có chuyện muốn hỏi.", 0.3, set="balcony", cam="push", cast=dict(bo=P(820, 0.64), mit=P(1120, 0.64)), cos=dict(bo="home", mit="home"),
      emo=dict(bo=("happy", "none"), mit=("happy", "up")), card="HOÀNG HÔN · BAN CÔNG", tr="fade", mood="diu"),
    L("B", "bo", "Chuyện gì?", 0.3, emo=dict(bo=E_WORRY)),
    L("B", "mit", "Tiệm Ánh Vàng. Là tiệm gì vậy?", 0.4, emo=dict(mit=("happy", "up"), bo=("wide", "worry")), mood="nung"),
    Z("B", 1.5, "(Bo đứng hình)", emo=dict(bo=("wide", "worry"), mit=("happy", "up")), anim=dict(bo="shiver"), sfx=[("heart", 0.2)]),
    L("B", "mit", "Em sẽ chờ anh tự nói.", 0.5, emo=dict(mit=("happy", "up"), bo=("open", "worry")), anim=dict(bo=""), mood="diu"),
    L("B", "bo", "Cho anh thêm một chút thời gian nhé. Anh hứa là chuyện tốt.", 0.4, emo=dict(bo=("happy", "none"), mit=("happy", "none")), mood="diu"),
    L("B", "mit", "Dạ. Em tin anh.", 0.9, emo=dict(mit=("happy", "none"), bo=("happy", "none")), pop=["♥", 960, 300], mood="diu"),
    # ---------------- TAG
    Z("T", 1.8, "(Đêm. Chú Ba rón rén đặt bó hoa và lá thư lên quầy, rồi bước đi thật nhanh)", set="grocery_night", cam="drift", cast=dict(tu=P(1290, 0.6), ba=M(1000, 1780, 0.56)), cos=dict(tu="main", ba="main"),
      emo=dict(tu=("open", "none"), ba=("down", "worry")), anim=dict(ba="walk"), card="TIỆM TẠP HÓA · ĐÊM", tr="fade", sfx=[("step", 0.2)]),
    L("T", "tu", "Ơ, cái gì đây?", 0.4, emo=dict(tu=("wide", "up")), anim=dict(ba=""), mood="hoang"),
    L("T", "tu", "Gửi Tư. Hôm nay trời đẹp, anh muốn nói với em một câu. Ba.", 0.5, emo=dict(tu=("happy", "up")), mood="nung", sfx=[("sparkle", 3.0)], pop=["♥", 1290, 300]),
    L("T", "tu", "Cái ông già này!", 1.0, emo=dict(tu=("happy", "up")), mood="vui", endq="TẬP SAU: AI GỬI THƯ TÌNH CHO BÀ TƯ? Theo bạn, Bà Tư sẽ trả lời thế nào?"),
]}
