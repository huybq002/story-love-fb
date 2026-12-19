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


AMBF = {("film1", "K1"): "hum", ("film1", "F1"): "hum", ("film1", "F2"): "hum", ("film1", "D0"): "night", ("film1", "D1"): "night", ("film1", "D2"): "night", ("film1", "N1"): "night", ("film1", "N2"): "night",
        ("film1", "T"): "night", ("film1", "B"): "traffic"}

def PR(k, **kw):
    return dict(k=k, **kw)


E_NEUT, E_WORRY, E_ANG, E_WIDE, E_HAP = ("open", "none"), ("open", "worry"), ("angry", "angry"), ("wide", "worry"), ("happy", "up")

FILMS = {"film1": [
    # ---------------- MO DAU: hanh lang (Mit buoc ra tu cua, Bo ngam banh mi, mot chiec giay)
    L("O", "mit", "Anh mua cái gì vậy?", 0.3, set="hall", cam="push", cast=dict(mit=P(340), bo=P(1000)), go=dict(mit=P(700)), mv=1.0, cos=dict(mit="apron", bo="work"),
      emo=dict(mit=("open", "up"), bo=E_WORRY), hook="AI GỬI GÓI HÀNG NÀY?", tr="fade", sfx=[("knock", 0.0)], mood="nghi",
      props=[PR("bread", on="bo", dx=70, dy=100), PR("shoe", on="bo", dx=-120, dy=270, rot=-25, s=0.8)]),
    L("O", "bo", "Anh không mua gì hết!", 0.3, emo=dict(bo=E_WIDE), anim=dict(bo="shiver"), mood="hoang"),
    L("O", "mit", "Vậy sao nó ghi tên anh?", 0.3, emo=dict(mit=("half", "angry")), go=dict(bo=P(1150)), anim=dict(bo=""), mv=1.0,
      props=[PR("shoe", on="bo", dx=-120, dy=270, rot=-25, s=0.8)]),
    L("O", "bo", "Gửi anh Bo. Người gửi: Lan. Lan nào?", 0.3, emo=dict(bo=E_WIDE), mood="hoang"),
    L("O", "mit", "Ừ. Lan nào?", 0.35, emo=dict(mit=E_ANG), go=dict(mit=P(900)), mood="gian"),
    Z("O", 1.5, "(Thùng giấy rung lên: ting ting ♪)", sfx=[("ding", 0.2), ("ding", 0.6)], emo=dict(mit=E_WIDE, bo=E_WIDE), anim=dict(bo="shiver", mit="shiver")),
    Z("O2", 3.2, None, set="hall", cam="pull", cast=dict(mit=P(900), bo=P(1150)), cos=dict(mit="apron", bo="work"), emo=dict(mit=E_ANG, bo=E_WORRY), cont=True,
      title=["NHÀ RÁI CÁ", "Tập 1 · Gói hàng không tên"], sfx=[("sparkle", 0.1)]),
    # ---------------- BEP
    L("K1", "bo", "Anh còn mười phút. Em đừng mở thùng nhé, có thể là bom.", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(300), mit=P(700)), go=dict(bo=P(520)), mv=1.4,
      cos=dict(bo="work", mit="apron"), emo=dict(bo=E_WORRY, mit=E_NEUT), card="BẾP NHÀ BO & MÍT · 7:50", tr="fade", mood="hoang",
      props=[PR("lunch", on="mit", dx=100, dy=270)]),
    L("K1", "mit", "Bom mà có nhạc chuông hả?", 0.3, emo=dict(mit=("half", "up")), go=dict(bo=P(400)), mv=1.0),
    L("K1", "bo", "Bom hiện đại.", 0.5, emo=dict(bo=E_HAP), go=dict(bo=P(470)), mv=0.8),
    Z("K1", 1.6, "(Mít dúi hộp cơm vào tay chồng)", go=dict(mit=P(600)), mv=0.8, emo=dict(bo=("happy", "none"), mit=("happy", "none")),
      props=[PR("lunch", on="bo", dx=-110, dy=270)], sfx=[("pop", 0.6)]),
    Z("K1", 2.0, "(Mít chỉnh cà vạt lệch cho chồng, rồi chỉnh luôn nút áo)", emo=dict(bo=("happy", "none"), mit=("happy", "none")),
      props=[PR("lunch", on="bo", dx=-110, dy=270), PR("heart", on="bo", dx=60, dy=-230, s=1)], sfx=[("sparkle", 0.4)]),
    L("K1", "mit", "Hôm nay anh có việc gì to không?", 0.3, emo=dict(mit=("happy", "none"), bo=("happy", "none")), mood="diu"),
    L("K1", "bo", "Báo cáo cuối năm. Sếp giao hôm qua.", 0.3, emo=dict(bo=E_WORRY, mit=E_NEUT), props=[PR("lunch", on="bo", dx=-110, dy=270)]),
    L("K1", "mit", "Cố lên. Có gì nói em nghe.", 0.5, emo=dict(mit=("happy", "none"), bo=("happy", "none")), mood="diu"),
    L("K2", "tu", "Nghe nói nhà này có khách lạ từ sáng sớm hả?", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(470), mit=P(600), tu=[2150, 556, 0.58]), go=dict(tu=P(1750)), mv=1.0,
      cos=dict(bo="work", mit="apron", tu="main"), emo=dict(tu=("wide", "up"), bo=E_WORRY, mit=E_NEUT), cont=True,
      props=[PR("basket", on="tu", dx=-110, dy=270, s=0.9), PR("lunch", on="bo", dx=-110, dy=270)], sfx=[("pop", 0.0)]),
    L("K2", "mit", "Dạ con chào bà. Khách tên là cái thùng ạ.", 0.3, emo=dict(mit=("happy", "up"))),
    L("K2", "tu", "Bà thấy hết rồi. Sáng nay anh Sơn giao hàng đứng ngoài hành lang mười phút, nhìn cái nhãn xong tặc lưỡi: số phận oan trái!", 0.3, emo=dict(tu=("open", "up")), mood="vui"),
    L("K2", "bo", "Số phận gì ạ?", 0.3, emo=dict(bo=E_WIDE), mood="hoang"),
    L("K2", "tu", "Thì cái nhãn có tên người gửi là con gái đó. Bà nói thế thôi, bà không nói gì hết.", 0.4, emo=dict(tu=("happy", "up"), mit=("half", "angry")), anim=dict(tu="nod"),
      go=dict(tu=P(1500)), mv=1.0),
    L("K3", "ti", "Chị ơi, nhà còn cơm không? Em đói từ hôm qua rồi.", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(470), mit=P(600), tu=P(1500), ti=[2150, 556, 0.58]), go=dict(ti=P(1300)), mv=1.0,
      cos=dict(bo="work", mit="apron", tu="main", ti="main"), emo=dict(ti=("half", "none")), cont=True, mood="don",
      props=[PR("backpack", on="ti", dx=-100, dy=230), PR("basket", on="tu", dx=-110, dy=270, s=0.9), PR("lunch", on="bo", dx=-110, dy=270)]),
    L("K3", "mit", "Hôm qua em đâu có ở đây.", 0.3, emo=dict(mit=("half", "up"))),
    L("K3", "ti", "Cho nên em đói từ hôm qua. Ồ, quà gì to thế?", 0.3, emo=dict(ti=("wide", "up")), go=dict(ti=P(1250)), mv=0.8, mood="vui"),
    L("K4", "bo", "Không ai được mở! Anh về sẽ mở cùng em!", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(470), mit=P(600), tu=P(1500), ti=P(1250)), go=dict(bo=[-250, 556, 0.58]), mv=1.6,
      cos=dict(bo="work", mit="apron", tu="main", ti="main"), emo=dict(bo=E_WIDE, mit=E_NEUT, tu=E_NEUT, ti=("wide", "up")), cont=True, sfx=[("step", 0.3)], mood="hoang",
      props=[PR("bag", on="bo", dx=-120, dy=290), PR("basket", on="tu", dx=-110, dy=270, s=0.9)]),
    Z("K4", 1.5, "(Bo vấp ngưỡng cửa, chiếc giày bay ra hành lang)", emo=dict(mit=("happy", "up"), tu=("happy", "up"), ti=("happy", "up")),
      props=[PR("shoe", at=[140, 760], to=[900, 700], arc=-330, spin=500, s=0.9)], sfx=[("bonk", 0.2), ("cheer", 0.4)]),
    L("K4", "mit", "Ai là Lan vậy trời.", 0.6, emo=dict(mit=("half", "angry")), mood="gian", props=[]),
    # ---------------- MIT LAM VIEC
    Z("W", 1.2, "(Điện thoại reo)", set="desk", cam="push", cast=dict(mit=P(960, 0.64)), cos=dict(mit="home"), emo=dict(mit=("half", "worry")), card="MÍT LÀM VIỆC · 9:30", tr="fade",
      sfx=[("ring", 0.0)], props=[PR("phone", at=[1180, 520], rot=8)], scr="call", scrn="Ông chủ quán trà", scrw="chu"),
    L("W", "chu", "Mít à, logo này trông giống cái bánh bao. Làm lại nhé, sáng mai tôi cần.", 0.3, phone=True, emo=dict(mit=("open", "worry")), mood="gian",
      props=[], scr="call", scrn="Ông chủ quán trà", scrw="chu"),
    L("W", "mit", "Dạ vâng, bánh bao ạ. Em sửa ngay.", 0.4, emo=dict(mit=("open", "worry")), mood="don", scr="call", scrn="Ông chủ quán trà", scrw="chu"),
    L("W", "mit", "Hạn của sếp tôi, hạn của ông chủ trà, mà trong bếp còn cái hộp tên Lan. Một ngày đẹp trời!", 0.5, emo=dict(mit=("half", "angry")), anim=dict(mit="shiver"), mood="gian",
      props=[PR("paper", on="mit", dx=-130, dy=250, txt="BAO?", s=0.9)]),
    # ---------------- VAN PHONG
    Z("F1", 1.6, "(Sếp Hà vội giấu miếng bánh quy sau tờ báo)", set="office_boss", cam="drift", cast=dict(ha=P(760), bo=P(1380)), cos=dict(ha="main", bo="work"), emo=dict(ha=("wide", "none"), bo=E_WORRY),
      card="CÔNG TY · 10:00", tr="fade", sfx=[("squeak", 0.3)], props=[PR("news", on="ha", dx=0, dy=110, s=0.8), PR("cookie", on="ha", dx=60, dy=100)]),
    L("F1", "ha", "Bo. Báo cáo cuối năm, năm giờ chiều hôm nay tôi cần.", 0.3, emo=dict(ha=("half", "angry")), mood="lanh", go=dict(bo=P(1280)), mv=1.2,
      props=[PR("folder", at=[900, 620], to=[1230, 740], arc=-60, s=1.1)]),
    L("F1", "bo", "Dạ, hôm qua sếp nói là thứ sáu mà?", 0.3, emo=dict(bo=E_WIDE), props=[PR("folder", on="bo", dx=-110, dy=250, s=1.1)]),
    L("F1", "ha", "Hôm qua tôi nói vậy. Hôm nay là hôm nay.", 0.4, emo=dict(ha=("half", "angry")), mood="lanh"),
    L("F1", "ha", "Và nhớ, báo cáo này quyết định ai lên làm trưởng nhóm.", 0.4, emo=dict(ha=("half", "angry"), bo=("wide", "worry")), mood="lanh"),
    L("F1", "bo", "Dạ vâng.", 0.5, emo=dict(bo=("down", "worry")), mood="don"),
    L("F2", "lan", "Bo ơi, bánh tới chưa?", 0.3, set="office", cam="drift", cast=dict(bo=P(1590), lan=P(700)), go=dict(lan=P(1020)), mv=1.2, cos=dict(bo="work", lan="main"),
      emo=dict(lan=("happy", "up"), bo=E_WORRY), cont=True, mood="vui", props=[PR("mail", on="lan", dx=-110, dy=260), PR("folder", at=[1460, 626], s=1.0)]),
    L("F2", "bo", "Bánh nào ạ?", 0.3, emo=dict(bo=E_WIDE)),
    L("F2", "lan", "Cái bánh chị gửi cảm ơn em! Hôm trước em giúp chị làm bảng số liệu, chị đặt bánh rồi!", 0.3, mood="vui"),
    Z("F2", 1.2, "(Điện thoại Bo reo: Mít gọi video)", sfx=[("ring", 0.0)], emo=dict(bo=E_WIDE),
      props=[], scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "mit", "Anh Bo. Em hỏi: bên cạnh anh có ai không?", 0.3, phone=True, mood="nghi", scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "lan", "Chào em Mít nha! Chị Lan đây! Bánh có tới chưa em? Có mềm không? Có đẹp không?", 0.3, emo=dict(lan=("happy", "up"), bo=("wide", "worry")), anim=dict(lan="hop"),
      go=dict(lan=P(1230)), mv=0.6, mood="vui", scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "mit", "Dạ tới rồi chị. Em cảm ơn chị. Em sẽ xử lý.", 0.4, phone=True, mood="gian", scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "bo", "Chị Lan, em nghĩ em vừa gặp rắc rối.", 0.3, emo=dict(bo=("down", "worry"), lan=("open", "up")), anim=dict(lan=""), mood="hoang", props=[]),
    L("F2", "lan", "Rắc rối gì? Chị chỉ gửi bánh thôi mà!", 0.6, emo=dict(lan=("wide", "up"))),
    # ---------------- TIEM TAP HOA
    L("G1", "tu", "Bây giờ là họp kín. Ai nói gì ở đây, hết buổi họp là xóa.", 0.3, set="grocery", cam="push", cast=dict(mit=P(480), ti=P(680), tu=P(1450), ba=P(1790, 0.5)),
      cos=dict(mit="home", ti="main", tu="main", ba="main"), emo=dict(tu=("half", "angry"), mit=E_WORRY, ti=E_NEUT, ba=("down", "none")), card="TIỆM TẠP HÓA BÀ TƯ · 12:00", tr="fade", mood="lanh",
      props=[PR("news", on="ba", dx=0, dy=100, s=0.55)]),
    L("G1", "mit", "Con chỉ muốn biết bên trong có gì.", 0.3, emo=dict(mit=E_WORRY)),
    L("G1", "ti", "Em xin mở. Em là người nhà, em có quyền.", 0.3, emo=dict(ti=("wide", "up")), anim=dict(ti="hop")),
    L("G1", "tu", "Cậu chưa ăn trưa thì cậu không được mở. Bà đã bảo.", 0.4, emo=dict(tu=("half", "angry")), anim=dict(ti=""), mood="lanh"),
    Z("G1", 1.4, "(Mít xé băng keo, từ từ mở nắp)", sfx=[("creak", 0.1)], emo=dict(mit=E_WIDE, ti=E_WIDE, tu=E_WIDE), go=dict(mit=P(800)), mv=0.8,
      props=[PR("tape", on="mit", dx=-110, dy=270), PR("news", on="ba", dx=0, dy=100, s=0.55)]),
    Z("G2", 1.6, "Bên trong là một chiếc bánh kem trái tim khổng lồ: CẢM ƠN BO ♥ LAN", set="grocery_cake", cam="push", cast=dict(mit=P(800), ti=P(680), tu=P(1450), ba=P(1790, 0.5)),
      cos=dict(mit="home", ti="main", tu="main", ba="main"), emo=dict(mit=("wide", "none"), ti=("wide", "none"), tu=("wide", "none"), ba=("down", "none")), cont=True,
      sfx=[("gasp", 0.0), ("hit", 0.2)], props=[PR("news", on="ba", dx=0, dy=100, s=0.55)]),
    L("G2", "tu", "Chết rồi.", 0.35, emo=dict(tu=E_WIDE), mood="hoang"),
    L("G2", "ti", "Anh Bo... không ngờ.", 0.35, emo=dict(ti=E_WIDE)),
    L("G2", "mit", "Em sẽ hỏi thẳng.", 0.3, emo=dict(mit=("half", "angry")), mood="gian"),
    L("G2", "tu", "Không, không hỏi thẳng. Con phải diễn. Phải để nó tự khai. Bà vẽ kế hoạch cho con đây: bắt cá.", 0.4, emo=dict(tu=("open", "up")), anim=dict(tu="nod"),
      props=[PR("paper", on="tu", dx=-130, dy=240, txt="KẾ HOẠCH BẮT CÁ", s=1.3)]),
    L("G3", "ti", "Ngon thật.", 0.3, set="grocery_cake2", cam="push", cast=dict(mit=P(800), ti=P(1000), tu=P(1450), ba=P(1790, 0.5)), cos=dict(mit="home", ti="main", tu="main", ba="main"),
      emo=dict(mit=E_WORRY, ti=("happy", "none"), tu=E_NEUT, ba=("down", "none")), cont=True, sfx=[("pop", 0.0)], mood="vui",
      props=[PR("fork", on="ti", dx=120, dy=130, s=0.9)]),
    L("G3", "mit", "Tí!", 0.25, emo=dict(mit=E_ANG), mood="gian"),
    L("G3", "ti", "Em nếm cho chị coi có độc không!", 0.4, emo=dict(ti=("happy", "up")), mood="vui"),
    Z("G3", 2.4, "(Mít kéo tấm vải phủ lên bánh. Chú Ba liếc vào, Bà Tư đỏ mặt giả vờ không thấy)", emo=dict(tu=("happy", "none"), ba=("open", "none")), sfx=[("sparkle", 0.4)],
      props=[PR("cloth", at=[1090, 690], s=1.0)], pop=["♥", 1840, 400]),
    # ---------------- BUA TOI
    Z("D0", 2.4, "(Bo bước vào, mệt lử, cặp nặng, tay ôm xấp hồ sơ)", set="dining", cam="drift", cast=dict(mit=P(760, 0.62), bo=[-200, 540, 0.62]), go=dict(bo=P(1200, 0.62)), mv=2.2,
      cos=dict(mit="dress", bo="home"), emo=dict(mit=("happy", "up"), bo=("half", "worry")), card="TỐI · 19:30", tr="fade", sfx=[("step", 0.2)],
      props=[PR("bag", on="bo", dx=-120, dy=290), PR("folder", on="bo", dx=120, dy=250, s=1.0)]),
    L("D1", "mit", "Hôm nay em nấu cá kho. Anh ngồi đi.", 0.3, set="dining", cam="drift", cast=dict(mit=P(760, 0.62), bo=P(1200, 0.62)), cos=dict(mit="dress", bo="home"),
      emo=dict(mit=("happy", "up"), bo=("half", "worry")), cont=True, mood="diu", props=[]),
    L("D1", "bo", "Em đẹp quá. Có chuyện gì hả?", 0.3, emo=dict(bo=("open", "worry"), mit=("happy", "up"))),
    L("D1", "mit", "Không có chuyện gì. Em chỉ muốn vợ chồng mình ăn bữa cơm thật dịu dàng.", 0.3, mood="diu"),
    L("D1", "bo", "Dịu dàng nghe hơi đáng sợ.", 0.3, emo=dict(bo=E_WORRY)),
    Z("D1", 2.4, "(Mít gắp cá đút cho Bo. Hai người nhìn nhau dưới ánh nến)", emo=dict(mit=("happy", "none"), bo=("happy", "none")), pop=["♥", 980, 360], sfx=[("sparkle", 0.3)],
      props=[PR("chop", at=[880, 600], to=[1110, 600], arc=-70, s=1.0)]),
    L("D1", "bo", "Ngon quá. Cá kho của em là nhất.", 0.3, emo=dict(bo=("happy", "up"), mit=("happy", "none")), mood="vui", props=[]),
    L("D1", "mit", "Anh Bo. Anh có gì muốn nói với em không?", 0.3, emo=dict(mit=("half", "angry"), bo=("open", "none")), mood="gian"),
    L("D1", "bo", "Em đừng mở ngăn kéo thứ ba!", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), sfx=[("gasp", 0.0)], mood="hoang"),
    Z("D1", 1.4, "(Im lặng. Tiếng đồng hồ tích tắc)", sfx=[("tick", 0.1), ("tick", 0.7)], emo=dict(mit=("half", "none"), bo=("wide", "worry"))),
    L("D1", "mit", "Ngăn kéo thứ ba.", 0.4, emo=dict(mit=("half", "none")), mood="lanh"),
    L("D1", "bo", "Ý anh là ngăn kéo nào cũng được, trừ ngăn kéo thứ ba.", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), mood="hoang"),
    L("D1", "mit", "Em hiểu rồi. Anh ăn thêm cơm đi.", 0.4, emo=dict(mit=("happy", "none")), mood="gian"),
    Z("D2", 2.4, "(Mít mỉm cười, dọn bát, đi vào bếp. Tiếng nước chảy)", set="dining", cam="drift", cast=dict(mit=P(760, 0.62), bo=P(1200, 0.62)), go=dict(mit=[-300, 540, 0.62]), mv=2.0,
      cos=dict(mit="dress", bo="home"), emo=dict(mit=("happy", "none"), bo=("half", "worry")), cont=True, sfx=[("water", 1.2)], props=[PR("plates", on="mit", dx=-100, dy=270)]),
    L("D2", "bo", "Mình vừa làm gì vậy trời.", 0.6, emo=dict(bo=("down", "worry")), anim=dict(bo="shiver"), mood="buon", props=[]),
    # ---------------- DEM
    Z("N1", 2.2, "(Nửa đêm. Bo ngáy khò khò vì kiệt sức)", set="bedroom", cam="drift", cast=dict(bo=P(560, 0.5), mit=P(330, 0.5)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("half", "none")), anim=dict(bo="sleep", mit="sleep"), tr="fade", card="NỬA ĐÊM", sfx=[("snore", 0.1)], props=[PR("zzz", on="bo", dx=100, dy=-120)]),
    L("N1", "mit", "Xin lỗi anh, em chỉ xem một chút thôi.", 0.4, emo=dict(mit=("open", "worry")), anim=dict(mit="sneak"), go=dict(mit=P(1000, 0.56)), mv=2.4, mood="don"),
    Z("N2", 1.4, "(Mít bật đèn pin điện thoại, mở ngăn kéo thứ ba)", set="bedroom_open", cam="push", cast=dict(bo=P(560, 0.5), mit=P(1000, 0.56)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("wide", "none")), anim=dict(bo="sleep", mit=""), cont=True, sfx=[("creak", 0.0)],
      props=[PR("torch", on="mit", dx=-130, dy=260, rot=-30, s=0.9), PR("zzz", on="bo", dx=100, dy=-120)]),
    L("N2", "mit", "Sổ tiết kiệm. Và biên nhận đặt cọc, tiệm Ánh Vàng, tháng mười hai nhận hàng.", 0.4, emo=dict(mit=("wide", "up")), mood="nghi"),
    L("N2", "mit", "Tiệm Ánh Vàng là tiệm gì vậy trời?", 0.5, emo=dict(mit=("open", "worry")), mood="nghi"),
    Z("N2", 2.6, "(Mít gấp biên nhận đúng nếp cũ, đóng ngăn kéo, rón rén về đắp lại chăn cho Bo ♥)", emo=dict(mit=("happy", "none")), pop=["♥", 520, 300], go=dict(mit=P(760, 0.56)), mv=1.8,
      sfx=[("creak", 0.2), ("sparkle", 1.8)], props=[PR("zzz", on="bo", dx=100, dy=-120), PR("blanket", at=[560, 690], s=0.6)]),
    # ---------------- SANG HOM SAU
    Z("H1", 1.2, "(Tiếng gõ cửa dồn dập)", set="hall_am", cam="shake", cast=dict(bo=P(330), mit=P(150), lan=P(1100), ha=P(1450)), cos=dict(bo="home", mit="apron", lan="main", ha="main"),
      emo=dict(bo=("half", "worry"), mit=E_NEUT, lan=("wide", "worry"), ha=("half", "none")), card="SÁNG HÔM SAU · 7:00", tr="fade", sfx=[("knock", 0.0), ("knock", 0.5)]),
    L("H1", "lan", "Bo ơi, chị xin lỗi, chị đặt nhầm địa chỉ!", 0.3, emo=dict(lan=("wide", "worry")), anim=dict(lan="hop"), cam="drift", go=dict(bo=P(650)), mv=1.0, mood="hoang"),
    L("H1", "bo", "Địa chỉ gì ạ?", 0.3, emo=dict(bo=E_WIDE), anim=dict(lan="")),
    L("H1", "lan", "Bánh sinh nhật sếp! Chị đặt hai cái bánh: bánh nhỏ cảm ơn em, và bánh lớn tổ chức bất ngờ cho sếp sáng nay. Tiệm in gộp hai tấm thiệp, rồi giao nhầm bánh của sếp về nhà em!", 0.4, emo=dict(lan=("wide", "up"))),
    L("H1", "mit", "Bánh sinh nhật sếp ạ?", 0.3, emo=dict(mit=("wide", "up")), go=dict(mit=P(480)), mv=1.0),
    L("H1", "ha", "Hôm nay là sinh nhật tôi. Cả phòng cứ thì thầm về một cái bánh, nên tôi đi theo chị Lan tới đây.", 0.4, emo=dict(ha=("down", "none")), mood="lanh"),
    L("H2", "ha", "Nhưng mà bánh của tôi đâu?", 0.3, set="hall", cam="push", cast=dict(bo=P(520), mit=P(740), lan=P(960), ha=P(1180), ti=P(1480, 0.5)), cos=dict(bo="home", mit="apron", lan="main", ha="main", ti="main"),
      emo=dict(ha=("half", "angry"), ti=("wide", "none")), cont=True, mood="lanh"),
    Z("H3", 1.4, "(Cả bọn mở nắp. Chiếc bánh đã mất một góc lớn, đúng chỗ chữ BO)", set="hall_cake", cam="push", cast=dict(bo=P(520), mit=P(740), lan=P(960), ha=P(1180), ti=P(1450, 0.5), tu=P(1860, 0.45)),
      cos=dict(bo="home", mit="apron", lan="main", ha="main", ti="main", tu="main"), cont=True,
      emo=dict(mit=("wide", "none"), lan=("wide", "none"), bo=("wide", "worry"), ha=("wide", "none"), ti=("open", "none"), tu=("wide", "none")), sfx=[("gasp", 0.0)]),
    L("H3", "ha", "Ai ăn bánh sinh nhật của tôi?", 0.3, emo=dict(ha=("half", "angry")), mood="lanh"),
    L("H3", "ti", "Em nếm giúp xem có độc không!", 0.4, emo=dict(ti=("wide", "worry")), anim=dict(ti="shiver"), mood="hoang"),
    L("H3", "ha", "Ngon thật. Ai cắt mất tim của tôi?", 0.3, emo=dict(ha=("happy", "up")), mood="vui"),
    Z("H3", 1.4, "(Cả bọn cười ồ)", emo=dict(bo=("happy", "up"), mit=("happy", "up"), lan=("happy", "up"), ha=("happy", "up"), ti=("happy", "up"), tu=("happy", "up")), sfx=[("cheer", 0.0)], anim=dict(ti="")),
    L("H3", "ha", "À Bo, báo cáo của cậu nộp lúc bốn giờ năm mươi chín. Tôi đã đọc, cũng không tệ.", 0.3, emo=dict(ha=("open", "up"), bo=("wide", "up")), mood="lanh"),
    L("H3", "bo", "Dạ, em cảm ơn sếp!", 0.4, emo=dict(bo=("happy", "up")), anim=dict(ti=""), mood="vui"),
    L("H3", "mit", "Em xin lỗi anh. Em ghen mà không hỏi.", 0.35, emo=dict(mit=("down", "worry"), bo=("open", "none")), go=dict(mit=P(640)), mv=0.8, mood="don"),
    L("H3", "bo", "Em ghen là chuyện tốt. Chứng tỏ em còn thương anh.", 0.35, emo=dict(bo=("happy", "none"), mit=("happy", "none")), mood="diu"),
    Z("H3", 1.8, "(Mít đấm nhẹ vào vai Bo, rồi tựa đầu vào vai chồng ♥)", go=dict(mit=P(590)), mv=0.6, pop=["♥", 560, 280], sfx=[("sparkle", 0.3)]),
    L("H3", "mit", "Mà này, nhìn trái tim bị cắt mất một góc, em nghĩ ra logo cho quán trà rồi!", 0.3, emo=dict(mit=("wide", "up"), bo=("open", "none")), mood="vui"),
    L("H3", "bo", "Vậy anh hy sinh một cái bánh cho nghệ thuật nhé.", 0.6, emo=dict(bo=("happy", "up")), mood="vui"),
    # ---------------- BAN CONG
    L("B", "mit", "Anh Bo. Em có chuyện muốn hỏi.", 0.3, set="balcony", cam="push", cast=dict(bo=P(820, 0.64), mit=P(1120, 0.64)), cos=dict(bo="home", mit="home"),
      emo=dict(bo=("happy", "none"), mit=("happy", "up")), card="HOÀNG HÔN · BAN CÔNG", tr="fade", mood="diu"),
    L("B", "bo", "Chuyện gì?", 0.3, emo=dict(bo=E_WORRY)),
    L("B", "mit", "Tiệm Ánh Vàng. Là tiệm gì vậy?", 0.4, emo=dict(mit=("happy", "up"), bo=("wide", "worry")), mood="nung"),
    Z("B", 1.5, "(Bo đứng hình)", emo=dict(bo=("wide", "worry"), mit=("happy", "up")), anim=dict(bo="shiver"), sfx=[("heart", 0.2)]),
    L("B", "mit", "Em sẽ chờ anh tự nói.", 0.5, emo=dict(mit=("happy", "up"), bo=("open", "worry")), anim=dict(bo=""), mood="diu"),
    L("B", "bo", "Cho anh thêm một chút thời gian nhé. Anh hứa là chuyện tốt.", 0.4, emo=dict(bo=("happy", "none"), mit=("happy", "none")), go=dict(mit=P(960, 0.64)), mv=1.0, mood="diu"),
    L("B", "mit", "Dạ. Em tin anh.", 0.5, emo=dict(mit=("happy", "none"), bo=("happy", "none")), pop=["♥", 900, 300], mood="diu"),
    L("B", "bo", "Anh thương em nhất trên đời.", 0.4, emo=dict(bo=("happy", "up"), mit=("happy", "none")), go=dict(bo=P(900, 0.64)), mv=1.0, mood="diu"),
    L("B", "mit", "Em cũng vậy. Mà tháng mười hai là em hết kiên nhẫn đó nha.", 0.9, emo=dict(mit=("happy", "up"), bo=("wide", "worry")), pop=["♥", 1000, 300], mood="nung"),
    # ---------------- TAG
    Z("T", 2.2, "(Đêm. Chú Ba rón rén bước vào, đặt bó hoa và lá thư lên quầy, rồi vội vã bỏ đi)", set="grocery_night", cam="drift", cast=dict(tu=P(1500, 0.6), ba=[300, 556, 0.56]), go=dict(ba=P(1150, 0.56)), mv=1.6,
      cos=dict(tu="main", ba="main"), emo=dict(tu=("half", "none"), ba=("down", "worry")), card="TIỆM TẠP HÓA · ĐÊM", tr="fade", sfx=[("step", 0.2)],
      props=[PR("flowers", on="ba", dx=110, dy=230, s=0.9), PR("letter", on="ba", dx=-110, dy=260, s=0.8)]),
    Z("T", 1.6, None, go=dict(ba=[2150, 556, 0.56]), mv=1.4, anim=dict(ba="walk"), emo=dict(tu=("half", "none"), ba=("down", "worry")),
      props=[PR("flowers", at=[1180, 480], s=1.0), PR("letter", at=[1290, 500], s=0.9)]),
    L("T", "tu", "Ơ, cái gì đây?", 0.4, emo=dict(tu=("wide", "up")), mood="hoang",
      props=[PR("flowers", at=[1180, 480], s=1.0), PR("letter", at=[1290, 500], s=0.9)]),
    L("T", "tu", "Gửi Tư. Hôm nay trời đẹp, anh muốn nói với em một câu. Ba.", 0.5, emo=dict(tu=("happy", "up")), mood="nung", sfx=[("sparkle", 3.0)], pop=["♥", 1500, 300],
      props=[PR("letter", on="tu", dx=-100, dy=250, s=1.0), PR("flowers", at=[1180, 480], s=1.0)]),
    L("T", "tu", "Cái ông già này!", 1.0, emo=dict(tu=("happy", "up")), mood="vui", endq="TẬP SAU: AI GỬI THƯ TÌNH CHO BÀ TƯ? Theo bạn, Bà Tư sẽ trả lời thế nào?"),
]}


# ---- am thanh hanh dong: tieng buoc khi di chuyen, tieng dat do, mo cua...
_EXTRA = {"O:Anh mua cái gì": [("creak", 0.0)], "F1:Bo. Báo cáo": [("slap", 1.6)], "G3:(Mít kéo": [("whoosh", 0.1)], "N2:(Mít bật": [("tick", 0.3)],
          "G1:(Mít xé": [("squeak", 0.2), ("whoosh", 0.7)], "D1:(Mít gắp": [("pop", 1.2)], "T:(Đêm.": [("creak", 0.0)]}
for _l in FILMS["film1"]:
    sfx = list(_l.get("sfx", []))
    if _l.get("go") and not any(n == "step" for n, _ in sfx) and _l["who"] != "-" or (_l.get("go") and _l["who"] == "-" and not any(n == "step" for n, _ in sfx)):
        sfx.append(("step", 0.1))
    key = _l["scene"] + ":" + (_l["text"] or _l.get("cap") or "")[:12]
    for k, v in _EXTRA.items():
        if key.startswith(k[:k.index(":") + 1]) and key[len(k.split(":")[0]) + 1:].startswith(k.split(":", 1)[1][:10]):
            sfx += v
    if sfx: _l["sfx"] = sfx
