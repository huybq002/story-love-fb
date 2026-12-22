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


AMBF = {("film1", "N3"): "night", ("film1", "K1h"): "hum", ("film1", "K1"): "hum", ("film1", "F1"): "hum", ("film1", "F2"): "hum", ("film1", "D0"): "night", ("film1", "D1"): "night", ("film1", "D2"): "night", ("film1", "N1"): "night", ("film1", "N2"): "night",
        ("film1", "T"): "night", ("film1", "B"): "traffic"}

def PR(k, **kw):
    return dict(k=k, **kw)


E_NEUT, E_WORRY, E_ANG, E_WIDE, E_HAP = ("open", "none"), ("open", "worry"), ("angry", "angry"), ("wide", "worry"), ("happy", "up")

FILMS = {"film1": [
    # ---------------- MO DAU: hanh lang (Mit buoc ra tu cua, Bo ngam banh mi, mot chiec giay)
    L("O", "mit", "Ủa chồng ơi, mua gì mà to dữ vậy nè?", 0.3, set="hall", cam="push", cast=dict(mit=P(340), bo=P(1000)), go=dict(mit=P(700)), mv=1.0, cos=dict(mit="apron", bo="work"),
      emo=dict(mit=("open", "up"), bo=E_WORRY), hook="AI GỬI GÓI HÀNG NÀY?", tr="fade", sfx=[("knock", 0.0)], mood="nghi",
      props=[PR("bread", on="bo", dx=100, dy=280, s=0.9)]),
    L("O", "bo", "Hổng có à nha! Anh hổng có mua gì hết trơn.", 0.3, emo=dict(bo=E_WIDE), anim=dict(bo="shiver"), mood="hoang"),
    L("O", "mit", "Vậy sao nó ghi tên anh? Khai mau kẻo em giận đó.", 0.3, emo=dict(mit=("half", "angry")), go=dict(bo=P(1150)), anim=dict(bo=""), mv=1.0,
      ),
    L("O", "bo", "Gửi anh Bo. Người gửi: Lan. Lan nào ta?", 0.3, emo=dict(bo=E_WIDE), mood="hoang"),
    L("O", "mit", "Ừa. Lan nào ta? Ông xã hay lắm à nha.", 0.35, emo=dict(mit=E_ANG), go=dict(mit=P(900)), mood="gian"),
    Z("O", 1.5, "(Thùng giấy rung lên: ting ting ♪)", sfx=[("ding", 0.2), ("ding", 0.6)], emo=dict(mit=E_WIDE, bo=E_WIDE), anim=dict(bo="shiver", mit="shiver")),
    Z("O2", 3.2, None, set="hall", cam="pull", cast=dict(mit=P(900), bo=P(1150)), cos=dict(mit="apron", bo="work"), emo=dict(mit=E_ANG, bo=E_WORRY), cont=True,
      title=["NHÀ RÁI CÁ", "Tập 1 · Gói hàng không tên"], sfx=[("sparkle", 0.1)]),
    # ---------------- BEP
    L("K1", "bo", "Anh còn mười phút hà. Vợ đừng mở thùng nghen, lỡ là bom.", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(300), mit=P(700)), go=dict(bo=P(520)), mv=1.4,
      cos=dict(bo="work", mit="apron"), emo=dict(bo=E_WORRY, mit=E_NEUT), card="BẾP NHÀ BO & MÍT · 7:50", tr="fade", mood="hoang",
      props=[PR("lunch", on="mit", dx=100, dy=270)]),
    L("K1", "mit", "Bom gì mà kêu ting ting như chuông gió vậy trời?", 0.3, emo=dict(mit=("half", "up")), go=dict(bo=P(400)), mv=1.0),
    L("K1", "bo", "Bom thời thượng đó bà xã.", 0.5, emo=dict(bo=E_HAP), go=dict(bo=P(470)), mv=0.8),
    Z("K1", 1.6, "(Mít dúi hộp cơm vào tay chồng)", go=dict(mit=P(600)), mv=0.8, emo=dict(bo=("happy", "none"), mit=("happy", "none")),
      props=[PR("lunch", on="bo", dx=-110, dy=270)], sfx=[("pop", 0.6)]),
    L("K1h", "mit", "Cúi xuống đây em coi nào. Chồng em đẹp trai mà cà vạt thì ham chơi.", 0.3, set="kitchen", cam="push", cf=[620, 520], cz=1.4, cast=dict(bo=P(500), mit=P(660)), cos=dict(bo="work", mit="apron"),
      emo=dict(bo=("happy", "none"), mit=("happy", "up")), cont=True, lean=dict(bo=6, mit=-4), mood="nung",
      props=[PR("lunch", on="bo", dx=-110, dy=270)], sfx=[("sparkle", 1.6)]),
    L("K1h", "mit", "Hôm nay có chuyện gì to hông chồng?", 0.3, emo=dict(mit=("happy", "none"), bo=("happy", "none")), mood="diu"),
    L("K1h", "bo", "Báo cáo cuối năm. Sếp giao hôm qua.", 0.3, emo=dict(bo=E_WORRY, mit=E_NEUT), lean=dict(bo=0, mit=0)),
    L("K1h", "mit", "Cố lên nha. Tối về kể em nghe, em thưởng một cái ôm.", 0.4, emo=dict(mit=("happy", "none"), bo=("happy", "none")), lean=dict(bo=4, mit=-4), mood="nung"),
    L("K1h", "bo", "Thưởng trước được hông vợ?", 0.3, emo=dict(bo=("happy", "up"), mit=("happy", "none")), mood="nung"),
    Z("K1h", 2.2, "(Hai vợ chồng ôm nhau một cái thật chặt)", go=dict(bo=P(560), mit=P(640)), mv=0.8, lean=dict(bo=9, mit=-9), emo=dict(bo=("happy", "none"), mit=("happy", "none")),
      props=[PR("heart", on="bo", dx=60, dy=-230, s=1.2), PR("heart", on="mit", dx=-40, dy=-260, s=1.0)], sfx=[("sparkle", 0.3)]),
    L("K2", "tu", "Trời đất ơi, nghe đồn nhà này có khách lạ từ sáng sớm hà?", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(560), mit=P(640), tu=[2150, 556, 0.58]), go=dict(tu=P(1750)), mv=1.0,
      cos=dict(bo="work", mit="apron", tu="main"), emo=dict(tu=("wide", "up"), bo=E_WORRY, mit=E_NEUT), cont=True,
      props=[PR("basket", on="tu", dx=-110, dy=270, s=0.9), PR("lunch", on="bo", dx=-110, dy=270)], sfx=[("pop", 0.0)]),
    L("K2", "mit", "Dạ con chào bà. Khách tên là cái thùng ạ.", 0.3, emo=dict(mit=("happy", "up"))),
    L("K2", "tu", "Bà thấy hết trơn. Thằng Sơn giao hàng đứng ngoài cửa mười phút, nhìn cái nhãn xong lắc đầu: chuyện này lớn rồi!", 0.3, emo=dict(tu=("open", "up")), mood="vui"),
    L("K2", "bo", "Chuyện gì lớn ạ?", 0.3, emo=dict(bo=E_WIDE), mood="hoang"),
    L("K2", "tu", "Thì tên người gửi là con gái đó. Bà nói vậy thôi, bà hổng nói gì hết đó nghen.", 0.4, emo=dict(tu=("happy", "up"), mit=("half", "angry")), anim=dict(tu="nod"),
      go=dict(tu=P(1500)), mv=1.0),
    L("K3", "ti", "Chị ơi, nhà còn cơm hông? Em đói muốn xỉu ngang từ hôm qua rồi.", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(560), mit=P(640), tu=P(1500), ti=[2150, 556, 0.58]), go=dict(ti=P(1300)), mv=1.0,
      cos=dict(bo="work", mit="apron", tu="main", ti="main"), emo=dict(ti=("half", "none")), cont=True, mood="don",
      props=[PR("backpack", on="ti", dx=-100, dy=230), PR("basket", on="tu", dx=-110, dy=270, s=0.9), PR("lunch", on="bo", dx=-110, dy=270)]),
    L("K3", "mit", "Hôm qua em đâu có ở đây.", 0.3, emo=dict(mit=("half", "up"))),
    L("K3", "ti", "Cho nên em đói từ hôm qua. Ồ, quà gì to thế?", 0.3, emo=dict(ti=("wide", "up")), go=dict(ti=P(1250)), mv=0.8, mood="vui"),
    L("K4", "bo", "Không ai được mở! Anh về mở chung với vợ!", 0.3, set="kitchen", cam="drift", cast=dict(bo=P(560), mit=P(640), tu=P(1500), ti=P(1250)), go=dict(bo=[-250, 556, 0.58]), mv=1.6,
      cos=dict(bo="work", mit="apron", tu="main", ti="main"), emo=dict(bo=E_WIDE, mit=E_NEUT, tu=E_NEUT, ti=("wide", "up")), cont=True, sfx=[("step", 0.3)], mood="hoang",
      props=[PR("bag", on="bo", dx=-120, dy=290), PR("basket", on="tu", dx=-110, dy=270, s=0.9)]),
    Z("K4", 1.5, "(Bo vấp ngưỡng cửa, loạng choạng chạy ra hành lang)", emo=dict(mit=("happy", "up"), tu=("happy", "up"), ti=("happy", "up")),
      sfx=[("bonk", 0.2), ("cheer", 0.4)]),
    L("K4", "mit", "Ai là Lan vậy trời. Ghen thiệt chứ chơi đâu.", 0.6, emo=dict(mit=("half", "angry")), mood="gian", props=[]),
    # ---------------- MIT LAM VIEC
    Z("W", 1.2, "(Điện thoại reo)", set="desk", cam="push", cast=dict(mit=P(960, 0.64)), cos=dict(mit="home"), emo=dict(mit=("half", "worry")), card="MÍT LÀM VIỆC · 9:30", tr="fade",
      sfx=[("ring", 0.0)], props=[PR("phone", at=[1180, 520], rot=8)], scr="call", scrn="Ông chủ quán trà", scrw="chu"),
    L("W", "chu", "Cô Mít ơi, cái logo này nhìn y chang cái bánh bao. Làm lại giùm tôi, mai tôi cần.", 0.3, phone=True, emo=dict(mit=("open", "worry")), mood="gian",
      props=[], scr="call", scrn="Ông chủ quán trà", scrw="chu"),
    L("W", "mit", "Dạ, bánh bao hả... dạ, em sửa liền.", 0.4, emo=dict(mit=("open", "worry")), mood="don", scr="call", scrn="Ông chủ quán trà", scrw="chu"),
    L("W", "mit", "Hết nước chấm luôn. Hạn ông chủ trà, mà trong bếp còn cái hộp tên Lan. Chuyện gì đến cũng đến cùng lúc!", 0.5, emo=dict(mit=("half", "angry")), anim=dict(mit="shiver"), mood="gian",
      props=[PR("paper", on="mit", dx=-130, dy=250, txt="BAO?", s=0.9)]),
    # ---------------- VAN PHONG
    Z("F1", 1.6, "(Sếp Hà vội giấu miếng bánh quy sau tờ báo)", set="office_boss", cam="drift", cast=dict(ha=P(760), bo=P(1380)), cos=dict(ha="main", bo="work"), emo=dict(ha=("wide", "none"), bo=E_WORRY),
      card="CÔNG TY · 10:00", tr="fade", sfx=[("squeak", 0.3)], props=[PR("news", on="ha", dx=0, dy=110, s=0.8), PR("cookie", on="ha", dx=60, dy=100)]),
    L("F1", "ha", "Bo. Báo cáo cuối năm, năm giờ chiều nay tôi cần.", 0.3, emo=dict(ha=("half", "angry")), mood="lanh", go=dict(bo=P(1280)), mv=1.2,
      props=[PR("folder", at=[900, 620], to=[1230, 740], arc=-60, s=1.1)]),
    L("F1", "bo", "Dạ sếp, hôm qua sếp nói thứ sáu mà?", 0.3, emo=dict(bo=E_WIDE), props=[PR("folder", on="bo", dx=-110, dy=330, s=0.8)]),
    L("F1", "ha", "Hôm qua là hôm qua. Hôm nay là hôm nay. Nước chảy chỗ trũng, việc chảy về người giỏi.", 0.4, emo=dict(ha=("half", "angry")), mood="lanh"),
    L("F1", "ha", "Nhớ nhé, báo cáo này quyết định ai làm trưởng nhóm.", 0.4, emo=dict(ha=("half", "angry"), bo=("wide", "worry")), mood="lanh"),
    L("F1", "bo", "Dạ em hiểu sếp.", 0.5, emo=dict(bo=("down", "worry")), mood="don"),
    L("F2", "lan", "Bo ơi, bánh tới chưa em?", 0.3, set="office", cam="drift", cast=dict(bo=P(1590), lan=P(700)), go=dict(lan=P(1020)), mv=1.2, cos=dict(bo="work", lan="main"),
      emo=dict(lan=("happy", "up"), bo=E_WORRY), cont=True, mood="vui", props=[PR("mail", on="lan", dx=-110, dy=260), PR("folder", at=[1460, 626], s=1.0)]),
    L("F2", "bo", "Dạ? Bánh nào chị?", 0.3, emo=dict(bo=E_WIDE)),
    L("F2", "lan", "Hôm trước em giúp chị làm bảng số liệu, chị cảm ơn bằng bánh nè!", 0.3, mood="vui"),
    Z("F2", 1.2, "(Điện thoại Bo reo: Mít gọi video)", sfx=[("ring", 0.0)], emo=dict(bo=E_WIDE),
      props=[], scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "mit", "Anh Bo ơi, bên cạnh anh có ai hông á?", 0.3, phone=True, mood="nghi", scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "lan", "Chào em Mít nha! Chị Lan đây! Bánh có mềm hông, có đẹp hông em?", 0.3, emo=dict(lan=("happy", "up"), bo=("wide", "worry")), anim=dict(lan="hop"),
      go=dict(lan=P(1230)), mv=0.6, mood="vui", scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "mit", "Dạ tới rồi chị. Em cảm ơn chị nhiều lắm. Em sẽ xử lý cho chị.", 0.4, phone=True, mood="gian", scr="video", scrn="Mít ♥", scrw="mit"),
    L("F2", "bo", "Chị Lan ơi, em nghe mùi giông bão.", 0.3, emo=dict(bo=("down", "worry"), lan=("open", "up")), anim=dict(lan=""), mood="hoang", props=[]),
    L("F2", "lan", "Giông bão gì, chị gửi bánh chớ có gửi sấm đâu!", 0.6, emo=dict(lan=("wide", "up"))),
    # ---------------- TIEM TAP HOA
    L("G1", "tu", "Giờ họp kín nghen. Ra khỏi cửa là quên hết trơn.", 0.3, set="grocery", cam="push", cast=dict(mit=P(480), ti=P(680), tu=P(1450), ba=P(1790, 0.5)),
      cos=dict(mit="home", ti="main", tu="main", ba="main"), emo=dict(tu=("half", "angry"), mit=E_WORRY, ti=E_NEUT, ba=("down", "none")), card="TIỆM TẠP HÓA BÀ TƯ · 12:00", tr="fade", mood="lanh",
      props=[PR("news", on="ba", dx=0, dy=100, s=0.55)]),
    L("G1", "mit", "Con chỉ muốn biết trong thùng có gì thôi.", 0.3, emo=dict(mit=E_WORRY)),
    L("G1", "ti", "Cho em mở đi, em là người nhà mà.", 0.3, emo=dict(ti=("wide", "up")), anim=dict(ti="hop")),
    L("G1", "tu", "Chưa ăn trưa thì hổng được mở. Bà đã bảo.", 0.4, emo=dict(tu=("half", "angry")), anim=dict(ti=""), mood="lanh"),
    Z("G1", 1.4, "(Mít xé băng keo, từ từ mở nắp)", sfx=[("creak", 0.1)], emo=dict(mit=E_WIDE, ti=E_WIDE, tu=E_WIDE), go=dict(mit=P(800)), mv=0.8,
      props=[PR("tape", on="mit", dx=-110, dy=270), PR("news", on="ba", dx=0, dy=100, s=0.55)]),
    Z("G2", 1.6, "Bên trong là một chiếc bánh kem trái tim khổng lồ: CẢM ƠN BO ♥ LAN", set="grocery_cake", cam="push", cf=[1090, 640], cz=1.35, cast=dict(mit=P(800), ti=P(680), tu=P(1450), ba=P(1790, 0.5)),
      cos=dict(mit="home", ti="main", tu="main", ba="main"), emo=dict(mit=("wide", "none"), ti=("wide", "none"), tu=("wide", "none"), ba=("down", "none")), cont=True,
      sfx=[("gasp", 0.0), ("hit", 0.2)], props=[PR("news", on="ba", dx=0, dy=100, s=0.55)]),
    L("G2", "tu", "Chết rồi.", 0.35, emo=dict(tu=E_WIDE), mood="hoang"),
    L("G2", "ti", "Anh Bo... hổng ngờ nha.", 0.35, emo=dict(ti=E_WIDE)),
    L("G2", "mit", "Để con hỏi thẳng.", 0.3, emo=dict(mit=("half", "angry")), mood="gian"),
    L("G2", "tu", "Hỏi thẳng là cá nó chạy mất. Muốn bắt cá phải thả mồi. Bà vẽ kế hoạch cho con đây.", 0.4, emo=dict(tu=("open", "up")), anim=dict(tu="nod"),
      props=[PR("paper", on="tu", dx=-130, dy=240, txt="KẾ HOẠCH BẮT CÁ", s=1.3)]),
    L("G3", "ti", "Ngon thiệt.", 0.3, set="grocery_cake2", cam="push", cast=dict(mit=P(800), ti=P(1000), tu=P(1450), ba=P(1790, 0.5)), cos=dict(mit="home", ti="main", tu="main", ba="main"),
      emo=dict(mit=E_WORRY, ti=("happy", "none"), tu=E_NEUT, ba=("down", "none")), cont=True, sfx=[("pop", 0.0)], mood="vui",
      props=[PR("fork", on="ti", dx=120, dy=130, s=0.9)]),
    L("G3", "mit", "Tí!", 0.25, emo=dict(mit=E_ANG), mood="gian"),
    L("G3", "ti", "Em nếm giùm chị coi có độc hông!", 0.4, emo=dict(ti=("happy", "up")), mood="vui"),
    Z("G3", 2.4, "(Mít kéo tấm vải phủ lên bánh. Chú Ba liếc vào, Bà Tư đỏ mặt giả vờ không thấy)", emo=dict(tu=("happy", "none"), ba=("open", "none")), sfx=[("sparkle", 0.4)],
      props=[PR("cloth", at=[1090, 690], s=1.0)], pop=["♥", 1840, 400]),
    # ---------------- BUA TOI
    Z("D0", 2.4, "(Bo bước vào, mệt lử, cặp nặng, tay ôm xấp hồ sơ)", set="dining", cam="drift", cast=dict(mit=P(760, 0.62), bo=[-200, 540, 0.62]), go=dict(bo=P(1200, 0.62)), mv=2.2,
      cos=dict(mit="dress", bo="home"), emo=dict(mit=("happy", "up"), bo=("half", "worry")), card="TỐI · 19:30", tr="fade", sfx=[("step", 0.2)],
      props=[PR("bag", on="bo", dx=-120, dy=290), PR("folder", on="bo", dx=120, dy=320, s=0.8)]),
    L("D1", "mit", "Chồng ơi, ngồi xuống đi, em nấu cá kho tộ nè. Hôm nay em hiền như cục bột luôn đó nha.", 0.3, set="dining", cam="push", cf=[980, 540], cz=1.25, cast=dict(mit=P(760, 0.62), bo=P(1200, 0.62)), cos=dict(mit="dress", bo="home"),
      emo=dict(mit=("happy", "up"), bo=("half", "worry")), cont=True, mood="diu", props=[]),
    L("D1", "bo", "Hiền như cục bột hả? Sao anh nghe lạnh sống lưng vậy nè.", 0.3, emo=dict(bo=("open", "worry"), mit=("happy", "up"))),
    L("D1", "mit", "Có chuyện gì đâu. Em chỉ muốn vợ chồng mình ăn bữa cơm dịu dàng thôi mà.", 0.3, mood="diu"),
    L("D1", "bo", "Dịu dàng nghe còn sợ hơn nữa.", 0.3, emo=dict(bo=E_WORRY)),
    L("D1", "mit", "Há miệng ra nào, a. Ngon hông chồng?", 0.8, emo=dict(mit=("happy", "none"), bo=("happy", "none")), pop=["♥", 980, 360], sfx=[("sparkle", 0.3)], lean=dict(mit=6, bo=-6), mood="nung",
      props=[PR("chop", at=[880, 600], to=[1110, 600], arc=-70, s=1.0)]),
    L("D1", "bo", "Ngon dữ. Vợ anh nấu ăn nhất xóm.", 0.3, emo=dict(bo=("happy", "up"), mit=("happy", "none")), mood="vui", props=[]),
    L("D1", "mit", "Vậy chồng có gì muốn khai với vợ hông?", 0.3, emo=dict(mit=("half", "angry"), bo=("open", "none")), mood="gian"),
    L("D1", "bo", "Ngăn kéo thứ ba! Em đừng có mở nha!", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), sfx=[("gasp", 0.0)], mood="hoang"),
    Z("D1", 1.4, "(Im lặng. Tiếng đồng hồ tích tắc)", sfx=[("tick", 0.1), ("tick", 0.7)], emo=dict(mit=("half", "none"), bo=("wide", "worry"))),
    L("D1", "mit", "Ngăn kéo thứ ba.", 0.4, emo=dict(mit=("half", "none")), mood="lanh"),
    L("D1", "bo", "Ý anh là ngăn nào cũng được, chừa ngăn thứ ba cho anh nhờ.", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), mood="hoang"),
    L("D1", "mit", "Dạ, em hiểu rồi. Chồng ăn thêm cơm đi cho có sức.", 0.4, emo=dict(mit=("happy", "none")), mood="gian"),
    Z("D2", 2.4, "(Mít mỉm cười, dọn bát, đi vào bếp. Tiếng nước chảy)", set="dining", cam="drift", cast=dict(mit=P(760, 0.62), bo=P(1200, 0.62)), go=dict(mit=[-300, 540, 0.62]), mv=2.0,
      cos=dict(mit="dress", bo="home"), emo=dict(mit=("happy", "none"), bo=("half", "worry")), cont=True, sfx=[("water", 1.2)], props=[PR("plates", on="mit", dx=-100, dy=270)]),
    L("D2", "bo", "Chết anh rồi, tự đào mồ chôn mình.", 0.6, emo=dict(bo=("down", "worry")), anim=dict(bo="shiver"), mood="buon", props=[]),
    # ---------------- DEM
    Z("N1", 2.2, "(Nửa đêm. Bo ngáy khò khò vì kiệt sức)", set="bedroom", cam="drift", cast=dict(bo=P(560, 0.5), mit=P(330, 0.5)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("half", "none")), anim=dict(bo="sleep", mit="sleep"), tr="fade", card="NỬA ĐÊM", sfx=[("snore", 0.1)], props=[PR("zzz", on="bo", dx=100, dy=-120)]),
    L("N1", "mit", "Xin lỗi chồng, vợ xem xíu thôi hà.", 0.4, emo=dict(mit=("open", "worry")), anim=dict(mit="sneak"), go=dict(mit=P(1000, 0.56)), mv=2.4, mood="don"),
    Z("N2", 1.4, "(Mít bật đèn pin điện thoại, mở ngăn kéo thứ ba)", set="bedroom_open", cam="push", cast=dict(bo=P(560, 0.5), mit=P(1000, 0.56)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("wide", "none")), anim=dict(bo="sleep", mit=""), cont=True, sfx=[("creak", 0.0)],
      props=[PR("torch", on="mit", dx=-130, dy=260, rot=-30, s=0.9), PR("zzz", on="bo", dx=100, dy=-120)]),
    L("N2", "mit", "Sổ tiết kiệm. Và biên nhận đặt cọc, tiệm Ánh Vàng, tháng mười hai nhận hàng.", 0.4, emo=dict(mit=("wide", "up")), mood="nghi"),
    L("N2", "mit", "Tiệm Ánh Vàng là tiệm gì vậy trời, chồng giấu em chuyện gì đây?", 0.5, emo=dict(mit=("open", "worry")), mood="nghi"),
    Z("N2", 2.0, "(Mít gấp biên nhận đúng nếp cũ, đóng ngăn kéo, rón rén quay về giường)", emo=dict(mit=("open", "worry")), go=dict(mit=P(760, 0.56)), mv=1.6,
      sfx=[("creak", 0.2)], props=[PR("zzz", on="bo", dx=100, dy=-120)]),
    L("N3", "mit", "Ngủ ngon nha chồng yêu. Mai vợ tính sổ, từ từ.", 0.8, set="bedroom", cam="push", cf=[620, 560], cz=1.4, cast=dict(bo=P(560, 0.5), mit=P(700, 0.56)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("happy", "none")), anim=dict(bo="sleep"), lean=dict(mit=-12), cont=True, mood="nung", pop=["♥", 600, 330],
      props=[PR("zzz", on="bo", dx=100, dy=-120), PR("blanket", at=[560, 690], s=0.6), PR("heart", on="bo", dx=0, dy=-230, s=1.2)], sfx=[("pop", 0.6), ("sparkle", 1.4)]),
    # ---------------- SANG HOM SAU
    Z("H1", 1.2, "(Tiếng gõ cửa dồn dập)", set="hall_am", cam="shake", cast=dict(bo=P(330), mit=P(150), lan=P(1100), ha=P(1450)), cos=dict(bo="home", mit="apron", lan="main", ha="main"),
      emo=dict(bo=("half", "worry"), mit=E_NEUT, lan=("wide", "worry"), ha=("half", "none")), card="SÁNG HÔM SAU · 7:00", tr="fade", sfx=[("knock", 0.0), ("knock", 0.5)]),
    L("H1", "lan", "Bo ơi, chị lạy em, chị đặt nhầm địa chỉ rồi!", 0.3, emo=dict(lan=("wide", "worry")), anim=dict(lan="hop"), cam="drift", go=dict(bo=P(650)), mv=1.0, mood="hoang"),
    L("H1", "bo", "Địa chỉ gì ạ?", 0.3, emo=dict(bo=E_WIDE), anim=dict(lan="")),
    L("H1", "lan", "Bánh sinh nhật sếp! Chị đặt hai cái bánh: bánh nhỏ cảm ơn em, và bánh lớn tổ chức bất ngờ cho sếp sáng nay. Tiệm in gộp hai tấm thiệp, rồi giao nhầm bánh của sếp về nhà em!", 0.4, emo=dict(lan=("wide", "up"))),
    L("H1", "mit", "Bánh sinh nhật sếp ạ?", 0.3, emo=dict(mit=("wide", "up")), go=dict(mit=P(480)), mv=1.0),
    L("H1", "ha", "Hôm nay sinh nhật tôi. Cả phòng thì thầm về cái bánh, nên tôi đi theo chị Lan coi sao.", 0.4, emo=dict(ha=("down", "none")), mood="lanh"),
    L("H2", "ha", "Nhưng mà bánh của tôi đâu?", 0.3, set="hall", cam="push", cast=dict(bo=P(520), mit=P(740), lan=P(960), ha=P(1180), ti=P(1480, 0.5)), cos=dict(bo="home", mit="apron", lan="main", ha="main", ti="main"),
      emo=dict(ha=("half", "angry"), ti=("wide", "none")), cont=True, mood="lanh"),
    Z("H3", 1.4, "(Cả bọn mở nắp. Chiếc bánh đã mất một góc lớn, đúng chỗ chữ BO)", set="hall_cake", cam="push", cast=dict(bo=P(520), mit=P(740), lan=P(960), ha=P(1180), ti=P(1450, 0.5), tu=P(1860, 0.45)),
      cos=dict(bo="home", mit="apron", lan="main", ha="main", ti="main", tu="main"), cont=True,
      emo=dict(mit=("wide", "none"), lan=("wide", "none"), bo=("wide", "worry"), ha=("wide", "none"), ti=("open", "none"), tu=("wide", "none")), sfx=[("gasp", 0.0)]),
    L("H3", "ha", "Ai ăn bánh sinh nhật của tôi?", 0.3, emo=dict(ha=("half", "angry")), mood="lanh"),
    L("H3", "ti", "Dạ... em nếm giùm sếp coi có độc hông.", 0.4, emo=dict(ti=("wide", "worry")), anim=dict(ti="shiver"), mood="hoang"),
    L("H3", "ha", "Ngon thiệt. Mà ai khoét mất trái tim của tôi vậy?", 0.3, emo=dict(ha=("happy", "up")), mood="vui"),
    Z("H3", 1.4, "(Cả bọn cười ồ)", emo=dict(bo=("happy", "up"), mit=("happy", "up"), lan=("happy", "up"), ha=("happy", "up"), ti=("happy", "up"), tu=("happy", "up")), sfx=[("cheer", 0.0)], anim=dict(ti="")),
    L("H3", "ha", "À Bo, báo cáo của cậu nộp lúc bốn giờ năm mươi chín. Tôi đã đọc, cũng không tệ.", 0.3, emo=dict(ha=("open", "up"), bo=("wide", "up")), mood="lanh"),
    L("H3", "bo", "Dạ, em cảm ơn sếp!", 0.4, emo=dict(bo=("happy", "up")), anim=dict(ti=""), mood="vui"),
    L("H3", "mit", "Em xin lỗi chồng. Tại em ghen mà hổng chịu hỏi, em dở ghê.", 0.35, emo=dict(mit=("down", "worry"), bo=("open", "none")), go=dict(mit=P(640)), mv=0.8, mood="don"),
    L("H3", "bo", "Vợ ghen là vợ còn thương. Anh sướng muốn xỉu luôn đó.", 0.35, emo=dict(bo=("happy", "none"), mit=("happy", "none")), mood="diu"),
    Z("H3", 1.8, "(Mít đấm nhẹ vào vai Bo, rồi tựa đầu vào vai chồng ♥)", go=dict(mit=P(590)), mv=0.6, pop=["♥", 560, 280], sfx=[("sparkle", 0.3)]),
    L("H3", "mit", "Xí, nịnh hoài. Mà nè, cái trái tim cụt góc này em nghĩ ra logo rồi!", 0.3, emo=dict(mit=("wide", "up"), bo=("open", "none")), mood="vui"),
    L("H3", "bo", "Vậy anh hy sinh cái bánh cho nghệ thuật, vợ ha.", 0.6, emo=dict(bo=("happy", "up")), mood="vui"),
    # ---------------- BAN CONG
    L("B", "mit", "Chồng ơi, cho em hỏi xíu.", 0.3, set="balcony", cam="push", cf=[980, 520], cz=1.25, cast=dict(bo=P(820, 0.64), mit=P(1120, 0.64)), cos=dict(bo="home", mit="home"),
      emo=dict(bo=("happy", "none"), mit=("happy", "up")), card="HOÀNG HÔN · BAN CÔNG", tr="fade", mood="diu"),
    L("B", "bo", "Dạ, hỏi đi vợ.", 0.3, emo=dict(bo=E_WORRY)),
    L("B", "mit", "Tiệm Ánh Vàng là tiệm gì dạ?", 0.4, emo=dict(mit=("happy", "up"), bo=("wide", "worry")), mood="nung"),
    Z("B", 1.5, "(Bo đứng hình)", emo=dict(bo=("wide", "worry"), mit=("happy", "up")), anim=dict(bo="shiver"), sfx=[("heart", 0.2)]),
    L("B", "mit", "Thôi, em chờ. Chờ chồng tự khai mới đáng yêu.", 0.5, emo=dict(mit=("happy", "up"), bo=("open", "worry")), anim=dict(bo=""), mood="diu"),
    L("B", "bo", "Cho anh xin thêm xíu thời gian nghen. Anh hứa chuyện tốt, tốt như cá kho của vợ.", 0.4, emo=dict(bo=("happy", "none"), mit=("happy", "none")), go=dict(mit=P(960, 0.64)), mv=1.0, mood="diu"),
    L("B", "mit", "Xạo ghê. Mà em tin.", 0.5, emo=dict(mit=("happy", "none"), bo=("happy", "none")), pop=["♥", 900, 300], mood="diu"),
    L("B", "bo", "Anh thương vợ nhất trần đời.", 0.4, lean=dict(bo=7, mit=-7), emo=dict(bo=("happy", "up"), mit=("happy", "none")), go=dict(bo=P(900, 0.64)), mv=1.0, mood="diu"),
    L("B", "mit", "Em cũng vậy. Nhưng tháng mười hai là em hết kiên nhẫn đó nha chồng.", 0.9, emo=dict(mit=("happy", "up"), bo=("wide", "worry")), pop=["♥", 1000, 300], mood="nung"),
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
    L("T", "tu", "Cái ông già này. Tình trong như đã, mặt ngoài còn e.", 1.0, emo=dict(tu=("happy", "up")), mood="vui", endq="TẬP SAU: AI GỬI THƯ TÌNH CHO BÀ TƯ? Theo bạn, Bà Tư sẽ trả lời thế nào?"),
]}


# ---- am thanh hanh dong: tieng buoc khi di chuyen, tieng dat do, mo cua...
_EXTRA = {"O:Ủa chồng ơi": [("creak", 0.0)], "F1:Bo. Báo cáo": [("slap", 1.6)], "G3:(Mít kéo": [("whoosh", 0.1)], "N2:(Mít bật": [("tick", 0.3)],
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


# ======================= TAP 2: "Chien dich Ca Can Cau" (storyboard: STORYBOARD-NHA-RAI-CA-MUA-1.md)
SH = lambda: PR("shades", on="mit", dx=0, dy=0, s=1.0)
FILMS["film2"] = [
    # ---- S1 bep sang
    L("S1", "mit", "Chồng ơi, ba ngày rồi nha. Em hỏi nhẹ xíu thôi hen, tiệm Ánh Vàng là tiệm gì á?", 0.3, set="kitchen2", cam="push", cf=[960, 540], cz=1.25, cast=dict(bo=P(520), mit=P(960)), cos=dict(bo="work", mit="apron"),
      emo=dict(mit=("half", "up"), bo=E_WORRY), hook="BA NGÀY RỒI, MÍT HẾT KIÊN NHẪN!", tr="fade", card="SÁNG HÔM SAU · NHÀ BO VÀ MÍT", mood="nung", props=[SH(), PR("binoc", on="mit", dx=60, dy=-5, rot=90, s=0.7)]),
    L("S1", "bo", "Tiệm sửa đồng hồ! Đồng hồ anh chạy chậm lắm vợ.", 0.3, emo=dict(bo=E_WIDE), anim=dict(bo="shiver"), mood="hoang"),
    L("S1", "mit", "Đồng hồ đeo tay hay đồng hồ treo tường?", 0.3, emo=dict(mit=("half", "angry")), mood="nghi"),
    Z("S1", 3.4, "(Điện thoại Bo sáng lên. Mít liếc ngược qua ống nhòm)", emo=dict(mit=("wide", "up"), bo=("wide", "worry")), sfx=[("ping", 0.2), ("ping", 0.9)], lean=dict(mit=-6), scr="msg", scrn="Lan: 9h quán trà sữa nha, em gửi tiền bánh.|Bác Vàng: 10h30 chú ghé tiệm nhé."),
    L("S1", "bo", "Đồng hồ... tình yêu. Anh đi làm nha vợ yêu!", 0.3, emo=dict(bo=("wide", "worry")), go=dict(bo=[-300, 556, 0.58]), mv=0.9, anim=dict(bo="walk"), sfx=[("step", 0.2)], mood="hoang"),
    L("S1", "mit", "Chín giờ quán trà sữa. Mười giờ rưỡi Ánh Vàng. Cá chưa cắn câu thì mình đi câu.", 0.6, emo=dict(mit=("happy", "angry")), anim=dict(bo=""), lean=dict(mit=-6), mood="gian"),
    # ---- S0 tap hoa sang: noi thang canh cuoi tap 1
    L("S0", "tu", "Ông Ba, đứng lại. Hoa đẹp lắm. Mà ông muốn nói câu gì vậy?", 0.3, set="grocery2", cam="push", cast=dict(tu=P(850), ba=P(1350), mit=[-250, 556, 0.58]), cos=dict(tu="main", ba="main", mit="home"),
      emo=dict(tu=("happy", "up"), ba=("wide", "worry")), tr="fade", card="TẠP HÓA · 8:00", mood="nung",
      props=[PR("letter", on="tu", dx=-110, dy=260, s=0.8), PR("news", on="ba", dx=0, dy=100, s=0.55), PR("flowers", at=[1130, 560], s=1.3)]),
    L("S0", "ba", "Câu gì đâu. Tôi mua rau.", 0.3, emo=dict(ba=("down", "worry"), tu=("half", "none")), anim=dict(ba="shiver"), mood="hoang"),
    L("S0", "tu", "Ông mua rau mà cầm báo ngược?", 0.3, emo=dict(tu=("half", "angry"), ba=("wide", "worry")), mood="nghi"),
    L("S0", "ba", "Ngược cho nó đỡ mỏi.", 0.4, emo=dict(ba=("down", "worry")), anim=dict(ba=""), mood="don"),
    L("S0", "tu", "Cái ông già này. Rau thì có. Câu thì để mai.", 0.5, emo=dict(tu=("happy", "up"), ba=("happy", "none")), pop=["♥", 850, 360], mood="vui"),
    L("S0", "mit", "Bà Tư, Chú Ba, ở lại nghen. Con gọi Tí rồi mình họp kín.", 0.3, cast=dict(tu=P(850), ba=P(1350), mit=[-250, 556, 0.58]), go=dict(mit=P(300)), cos=dict(mit="home"),
      emo=dict(mit=("half", "angry"), tu=("wide", "none"), ba=E_NEUT), cont=True, sfx=[("step", 0.1)], mood="gian", props=[PR("news", on="ba", dx=0, dy=100, s=0.55), PR("flowers", at=[1130, 560], s=1.3)]),
    L("S0", "tu", "Thư quảng cáo bột giặt thôi! Họp gì vậy con?", 0.5, emo=dict(tu=("wide", "worry")), anim=dict(tu="hop"), mood="hoang", props=[]),
    # ---- S2 tap hoa: hop biet doi
    L("S2", "mit", "Chiến dịch Cá Cắn Câu. Quy tắc một: hổng ai được nói chuyện. Quy tắc hai: hổng ai được ăn.", 0.3, set="grocery2", cam="push", cast=dict(mit=P(560), tu=P(1000), ti=P(1250), ba=P(1500)),
      cos=dict(mit="home", tu="main", ti="main", ba="main"), emo=dict(mit=("half", "angry"), tu=E_NEUT, ti=("wide", "up"), ba=("down", "none")), tr="fade", card="TẠP HÓA · HỌP KÍN",
      props=[PR("board", at=[420, 420], s=1.2), PR("news", on="ba", dx=0, dy=100, s=0.55), PR("bun", on="ti", dx=110, dy=250, s=1.0)], mood="gian"),
    L("S2", "mit", "Chín giờ quán trà sữa, mười giờ rưỡi tiệm Ánh Vàng. Mình tới trước, bắt tại trận.", 0.3, emo=dict(mit=("half", "angry")), mood="gian"),
    L("S2", "ti", "Vậy em xin rút lui.", 0.25, emo=dict(ti=("wide", "worry")), go=dict(ti=P(1450)), mv=0.5, mood="hoang"),
    L("S2", "mit", "Tí, về chỗ.", 0.25, emo=dict(mit=E_ANG), go=dict(ti=P(1250)), mv=0.5, mood="gian"),
    L("S2", "tu", "Theo dõi người ta hổng đẹp. Mà thôi, bà đi cho đủ bộ. Ở nhà cũng có người làm bà nhức đầu.", 0.3, emo=dict(tu=("half", "none"), ba=("wide", "worry")), mood="lanh"),
    L("S2", "ba", "Tôi chỉ đi hóng thôi. Đừng ghi tên tôi.", 0.3, emo=dict(ba=("down", "worry")), anim=dict(ba="shiver"), mood="hoang"),
    L("S2", "ba", "Tí ơi, bà đi thì tôi đi. Bà ở nhà tôi hổng yên tâm.", 0.25, emo=dict(ba=("down", "worry"), ti=("wide", "up")), mood="don"),
    L("S2", "mit", "Chú Ba, chú cầm báo ngược nè.", 0.3, emo=dict(mit=("half", "none")), anim=dict(ba=""), mood="nghi"),
    L("S2", "ba", "Ngược mới kín.", 0.3, emo=dict(ba=("open", "none")), mood="don"),
    L("S2", "ti", "Em xin làm biệt đội Mắt Cá Chép. Em đói nên em tỉnh táo hơn.", 0.6, emo=dict(ti=("happy", "up")), anim=dict(ti="hop"), mood="vui"),
    # ---- S3 pho: bam duoi
    Z("S3", 2.2, "(Bo đi bộ huýt sáo. Cả biệt đội lén lút theo sau)", set="street", cam="panR", cast=dict(bo=P(300), mit=P(120, 0.5), tu=P(-40, 0.5), ba=P(-200, 0.5), ti=P(-360, 0.5)),
      go=dict(bo=P(1250), mit=P(700, 0.5), tu=P(560, 0.5), ba=P(420, 0.5), ti=P(280, 0.5)), mv=2.1, anim=dict(bo="walk", mit="sneak", tu="sneak", ba="sneak", ti="sneak"),
      cos=dict(bo="work", mit="home", tu="main", ti="main", ba="main"), emo=dict(bo=("happy", "none"), mit=("half", "angry"), tu=E_NEUT, ti=E_NEUT, ba=E_NEUT), tr="fade", card="PHỐ · 8:40",
      sfx=[("step", 0.1)], props=[PR("news", on="ba", dx=0, dy=100, s=0.55)]),
    L("S3", "bo", "Sao hôm nay phố nhiều cột điện dữ vậy ta?", 0.4, cam="drift", anim=dict(bo="", mit="", tu="", ba="", ti=""),
      emo=dict(bo=("open", "worry"), mit=("wide", "worry"), tu=("wide", "worry"), ba=("wide", "worry"), ti=("wide", "worry")), cont=True, mood="nghi",
      props=[PR("news", on="ba", dx=0, dy=100, s=0.55), PR("bun", on="ti", dx=110, dy=250, s=1.0)]),
    Z("S3f", 1.3, "(Cả đội hóa tượng. Bánh bao của Tí lơ lửng giữa không trung)", set="street", cam="push", cf=[900, 540], cz=1.18, cast=dict(bo=P(1250), mit=P(700, 0.5), tu=P(560, 0.5), ba=P(420, 0.5), ti=P(280, 0.5)),
      cos=dict(bo="work", mit="home", tu="main", ti="main", ba="main"), emo=dict(bo=("wide", "worry"), mit=("wide", "none"), tu=("wide", "none"), ba=("wide", "none"), ti=("wide", "none")), sfx=[("freeze", 0.0), ("gasp", 0.1)],
      props=[PR("news", on="ba", dx=0, dy=100, s=0.55), PR("bun", on="ti", dx=110, dy=250, s=1.0)]),
    L("S3g", "ba", "Bà Tư, tay bà lạnh quá.", 0.3, set="street", cam="drift", cast=dict(bo=P(1250), mit=P(700, 0.5), tu=P(560, 0.5), ba=P(420, 0.5), ti=P(280, 0.5)), cos=dict(bo="work", mit="home", tu="main", ti="main", ba="main"),
      go=dict(ba=P(500, 0.5)), mv=0.4, emo=dict(ba=("down", "worry"), tu=("happy", "up"), mit=("wide", "worry"), ti=("wide", "worry"), bo=("open", "none")), mood="hoang", pop=["♥", 520, 340],
      props=[PR("bush", on="tu", dx=-30, dy=250, s=1.4)]),
    L("S3g", "tu", "Ông Ba, tay ông run quá. Ông sợ gì vậy?", 0.4, emo=dict(tu=("happy", "up"), ba=("wide", "worry")), anim=dict(ba="shiver"), mood="nung", props=[PR("bush", on="tu", dx=-30, dy=250, s=1.4)]),
    L("S3g", "ti", "Chị ơi em khát.", 0.25, emo=dict(ti=("down", "none")), anim=dict(ba=""), mood="don"),
    L("S3g", "mit", "Nín.", 0.2, emo=dict(mit=E_ANG), mood="gian"),
    L("S3g", "ti", "Dạ... nín khát.", 0.5, emo=dict(ti=("down", "worry")), mood="don"),
    L("S3g", "chu", "Cô Mít ơi, cái logo bánh bao tới đâu rồi cô?", 0.3, phone=True, emo=dict(mit=("wide", "worry")), mood="gian", scr="call", scrn="Ông chủ trà sữa", scrw="chu", props=[]),
    L("S3g", "mit", "Dạ con đang sửa, đợi con xíu! Con hơi bận theo... đi chợ.", 0.4, emo=dict(mit=("open", "worry")), mood="hoang", scr="call", scrn="Ông chủ trà sữa", scrw="chu"),
    # ---- S4 quan tra sua
    L("S4", "lan", "Bo ơi, trả tiền cái bánh to hả? Cảm ơn nha, chị ứng giùm em hơi nhiều đó.", 0.3, set="teashop", cam="push", cast=dict(lan=P(700), bo=P(1150)), cos=dict(lan="main", bo="work"),
      emo=dict(lan=("happy", "up"), bo=E_WORRY), tr="fade", card="QUÁN TRÀ SỮA · 9:00", mood="vui", props=[PR("cup", on="lan", dx=110, dy=260, s=1.0)]),
    L("S4", "bo", "Dạ chị. Chuyện cái bánh trái tim hôm trước, chị đừng nói vợ em nha. Vợ em ghen dữ lắm.", 0.3, emo=dict(bo=("down", "worry")), mood="don",
      props=[PR("cup", on="lan", dx=110, dy=260, s=1.0), PR("paper", on="bo", dx=-130, dy=260, txt="TIỀN BÁNH", s=0.9)]),
    Z("S4b", 1.6, "(Ngoài cửa kính: cả đội nhìn vào, chỉ thấy Bo đưa phong bì và miệng Bo mấp máy)", set="teashop_out", cam="push", cast=dict(mit=P(380), tu=P(640), ba=P(1100), ti=P(1360), lan=[2250, 556, 0.58]),
      cos=dict(mit="home", tu="main", ba="main", ti="main", lan="main"), emo=dict(mit=("wide", "angry"), tu=("wide", "worry"), ba=("wide", "none"), ti=("wide", "up")), sfx=[("gasp", 0.2)], props=[PR("cup", on="mit", dx=110, dy=250, s=1.0)]),
    L("S4b", "mit", "Đưa phong bì. Đừng nói vợ. Nghe chưa, bà Tư?", 0.3, emo=dict(mit=("half", "angry")), anim=dict(mit="shiver"), mood="gian", sfx=[("crush", 1.9)], props=[PR("cup", on="mit", dx=110, dy=250, s=1.0)]),
    L("S4b", "tu", "Nghe rồi. Chết, bà cũng ghen giùm con luôn.", 0.3, emo=dict(tu=("angry", "angry")), mood="gian", props=[]),
    L("S4b", "ti", "Anh Bo... hổng ngờ nha.", 0.3, emo=dict(ti=("down", "worry")), mood="don"),
    L("S4b", "ba", "Nóng quá cá hôi đó. Ngồi xuống.", 0.5, emo=dict(ba=("open", "none")), mood="lanh"),
    L("S4b", "lan", "Ủa Mít, mấy người đi dạo hả? Vô uống trà sữa đi, Bo mời!", 0.3, go=dict(lan=P(1650)), mv=0.8, cont=True,
      emo=dict(lan=("happy", "up"), mit=("wide", "worry"), tu=("wide", "none"), ba=("wide", "worry"), ti=("wide", "none")), sfx=[("bell", 0.1)], mood="vui", props=[]),
    L("S4c", "mit", "Dạ em đi dạo thôi mà chồng. Em nhớ chồng quá nên em đi theo á.", 0.3, set="teashop", cast=dict(bo=P(900), mit=P(1350), lan=P(500)), go=dict(mit=P(1300)), mv=0.7, cos=dict(bo="work", mit="home", lan="main"),
      emo=dict(mit=("happy", "worry"), bo=("wide", "worry"), lan=("happy", "none")), lean=dict(mit=6), mood="nung", props=[]),
    L("S4c", "bo", "Vợ đi một mình hả? ...Vợ đi với cả xóm.", 0.4, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), mood="hoang"),
    L("S4c", "mit", "Chồng ơi, mình đi dạo ngang tiệm Ánh Vàng cho vui hen?", 0.3, emo=dict(mit=("happy", "up"), bo=("wide", "worry")), mood="nung"),
    L("S4c", "bo", "Hả! Ờ... tiệm đó xa lắm vợ.", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), mood="hoang"),
    L("S4c", "mit", "Em đi bộ giỏi lắm nha chồng.", 0.3, emo=dict(mit=("happy", "angry")), anim=dict(bo=""), mood="gian"),
    L("S4c", "mit", "Mà cái phong bì lúc nãy là gì vậy chồng?", 0.3, emo=dict(mit=("half", "up"), bo=("wide", "worry")), mood="nghi"),
    L("S4c", "bo", "Tiền bánh trái tim chứ gì, vợ!", 0.3, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), mood="hoang"),
    L("S4c", "mit", "...À. Vậy hả.", 0.3, emo=dict(mit=("down", "worry"), bo=("open", "worry")), anim=dict(bo=""), mood="don"),
    L("S4c", "lan", "Em ghen nhầm rồi, Mít ơi.", 0.6, emo=dict(lan=("happy", "up"), mit=("down", "worry")), mood="vui"),
    # ---- S5 tiem Anh Vang
    L("S5a", "ba", "Tiệm Vàng Ánh Vàng. Nhận đặt làm theo yêu cầu.", 0.3, set="goldshop_out", cam="push", cast=dict(mit=P(480), tu=P(760), ba=P(1050), ti=P(1500)), cos=dict(mit="home", tu="main", ba="main", ti="main"),
      emo=dict(mit=("wide", "up"), tu=("half", "none"), ba=("open", "none"), ti=("wide", "none")), tr="fade", mood="lanh"),
    L("S5a", "mit", "Tiệm vàng. Chồng em mua vàng cho ai trời?", 0.3, emo=dict(mit=("half", "angry")), mood="nghi"),
    L("S5a", "ti", "Mua vàng cho Lan thì Lan giàu hơn em rồi.", 0.4, emo=dict(ti=("down", "none")), mood="vui"),
    L("S5b", "vang", "Chú Bo, cỡ nhẫn của cô nhà mình, chú đo chưa? Chưa đo là hổng làm được đâu nha.", 0.3, set="goldshop", cam="push", cast=dict(bo=P(560), vang=P(1300), ba=[-250, 556, 0.58]), cos=dict(bo="work", vang="main", ba="main"),
      emo=dict(bo=("wide", "worry"), vang=E_NEUT), mood="lanh", sfx=[("bell", 0.0)], props=[PR("ringbox", at=[1150, 690], s=1.0)]),
    L("S5b", "bo", "Dạ bác, cho con thêm thời gian. Vợ con tinh lắm.", 0.4, emo=dict(bo=("down", "worry")), anim=dict(bo="shiver"), mood="hoang", props=[PR("ringbox", at=[1150, 690], s=1.0)]),
    L("S5b", "vang", "Chú lấy cái kẹp cá này làm quà tạm nghen. Cho vợ chú đỡ nghi.", 0.3, emo=dict(vang=("happy", "up"), bo=("open", "worry")), mood="vui", props=[PR("hairclip", at=[900, 640], s=1.4)]),
    L("S5b", "bo", "Dạ cảm ơn bác. Quà tạm, vợ vui là được.", 0.4, emo=dict(bo=("happy", "worry")), mood="diu", props=[PR("hairclip", on="bo", dx=-120, dy=260, s=1.2)]),
    L("S5b", "ba", "Bác thợ, cái nhẫn nhỏ nhất bao nhiêu? Tôi hỏi giùm một người bạn.", 0.3, go=dict(ba=P(250)), mv=0.8, cont=True, emo=dict(ba=("down", "worry"), vang=("half", "up")), mood="don"),
    L("S5b", "vang", "Mùa này hai ông cùng đặt hàng. Ông chọn đi.", 0.5, emo=dict(vang=("happy", "up"), bo=("wide", "worry"), ba=("wide", "worry")), mood="vui"),
    Z("S5c", 1.3, "(Bo nhét vội cái kẹp cá vào túi áo rồi bước ra, cười gượng)", set="goldshop_out", cam="push", cast=dict(mit=P(700), bo=P(1100), tu=P(420), ti=P(1500)), cos=dict(mit="home", bo="work", tu="main", ti="main"), emo=dict(bo=("wide", "worry"), mit=("half", "none")), sfx=[("pop", 0.3)], props=[]),
    L("S5c", "mit", "Chồng ơi, chồng đi mua gì vậy? Hổng cho em biết hả?", 0.3,
      cos=dict(mit="home", bo="work", tu="main", ti="main"), emo=dict(mit=("down", "up"), bo=("wide", "worry"), tu=("half", "none"), ti=("down", "none")), lean=dict(mit=6), mood="nung", props=[]),
    L("S5c", "bo", "Cho anh xin ít xíu thôi nghen vợ. Chuyện tốt, tốt như cá kho của vợ.", 0.3, emo=dict(bo=("happy", "worry"), mit=("happy", "none")), lean=dict(bo=-5), mood="diu"),
    L("S5c", "bo", "Đừng giận nha, vợ yêu.", 0.4, emo=dict(bo=("happy", "up"), mit=("happy", "none")), mood="diu", pop=["♥", 900, 340]),
    L("S5c", "tu", "Thằng này có tật giật mình.", 0.3, emo=dict(tu=("half", "angry")), mood="lanh"),
    L("S5c", "ti", "Dạ, em cũng có tật... đói.", 0.6, emo=dict(ti=("down", "none")), mood="don"),
    # ---- S6 toi, nha
    L("S6", "bo", "Vợ ơi, quà tạm thôi nha. Mở đi vợ.", 0.3, set="dining", cam="push", cf=[980, 540], cz=1.2, cast=dict(mit=P(760, 0.62), bo=P(1200, 0.62)), cos=dict(mit="dress", bo="home"),
      emo=dict(bo=("happy", "worry"), mit=("happy", "up")), tr="fade", card="TỐI · BỮA CƠM NẾN", mood="diu", props=[PR("hairclip", at=[960, 640], s=1.4)]),
    L("S6", "mit", "Hứ. Kẹp tóc cá. Cũng dễ thương nè.", 0.35, emo=dict(mit=("happy", "none")), mood="nung", props=[PR("hairclip", on="mit", dx=-170, dy=-120, s=1.2)]),
    L("S6", "bo", "Quà thiệt, tháng mười hai anh mới đưa.", 0.3, emo=dict(bo=("happy", "none")), mood="diu"),
    L("S6", "mit", "Tháng mười hai. Em đếm ngày rồi á nha.", 0.4, emo=dict(mit=("happy", "up")), mood="nung"),
    L("S6", "mit", "Mà em còn bản logo bánh bao chưa xong. Cả ngày đi theo chồng, bài vở xếp hàng.", 0.3, emo=dict(mit=("down", "worry")), mood="don"),
    L("S6", "bo", "Để anh phụ vợ. Anh vẽ bánh bao dở ẹc, nhưng anh pha trà ngon.", 0.4, emo=dict(bo=("happy", "up")), mood="diu", props=[]),
    L("S6", "bo", "Anh hổng giỏi nói lời hay. Nhưng cái gì anh giấu cũng là vì vợ, nghen.", 0.5, emo=dict(bo=("happy", "none"), mit=("happy", "none")), lean=dict(bo=-6, mit=6), mood="diu", pop=["♥", 980, 340]),
    L("S6", "mit", "Biết rồi. Nhưng chồng giấu dở ẹc, em thấy hết trơn.", 0.5, emo=dict(mit=("happy", "up"), bo=("wide", "worry")), mood="nung"),
    Z("S6", 1.6, "(Bo bật cười. Mít đấm nhẹ vào vai chồng)", emo=dict(mit=("happy", "up"), bo=("happy", "up")), sfx=[("hit", 0.2), ("sparkle", 0.5)], pop=["♥", 1000, 300], props=[]),
    L("S6c", "mit", "Hổng được gọi. Chờ chồng tự khai mới đáng yêu.", 0.8, set="bedroom", cam="push", cf=[760, 560], cz=1.3, cast=dict(bo=P(560, 0.5), mit=P(760, 0.56)), cos=dict(bo="pj", mit="pj"),
      emo=dict(bo=("half", "none"), mit=("happy", "none")), anim=dict(bo="sleep"), tr="fade", card="ĐÊM", mood="nung", props=[PR("zzz", on="bo", dx=100, dy=-120), PR("phone", on="mit", dx=-120, dy=250, s=0.7)]),
    # ---- S6b tap hoa chieu hom do: Ba - Tu
    L("S6b", "ba", "Thư hay lắm. Câu của ông là câu gì? Nói đi, ông già.", 0.3, set="grocery2", cam="push", cast=dict(ba=P(900), tu=P(1550)), cos=dict(ba="main", tu="main"),
      emo=dict(ba=("wide", "worry"), tu=("happy", "up")), tr="fade", card="TẠP HÓA · CHIỀU", mood="hoang", props=[PR("note", on="ba", dx=-120, dy=250, s=1.0)]),
    L("S6b", "ba", "Tôi... tôi...", 0.35, emo=dict(ba=("down", "worry")), anim=dict(ba="shiver"), mood="hoang", props=[PR("note", on="ba", dx=-120, dy=250, s=1.0)]),
    L("S6b", "tu", "Từ từ. Bà chờ.", 0.7, emo=dict(tu=("happy", "up")), anim=dict(ba=""), pop=["♥", 1550, 330], mood="nung", props=[]),
    # ---- S7 sang som: hook tap 3
    L("S7", "ti", "Chị Mít ơi, có hàng gửi anh Bo nè. Ting ting nữa nè chị.", 0.3, set="hall2", cam="push", cast=dict(ti=P(1400), mit=P(700), bo=P(330, 0.5)), cos=dict(ti="main", mit="apron", bo="pj"),
      emo=dict(ti=("happy", "up"), mit=("open", "none"), bo=("half", "none")), tr="fade", card="SÁNG HÔM SAU · 6:30", sfx=[("knock", 0.0), ("ding", 0.8)], mood="vui", props=[PR("bun", on="ti", dx=110, dy=250, s=1.0), PR("ringsize", at=[900, 640], s=0.8)]),
    L("S7", "mit", "Gửi chú Bo. Hôm qua chú chưa đo cỡ nhẫn xong. Chú đo giùm trước tháng mười hai nghen. Ánh Vàng.", 0.5, emo=dict(mit=("wide", "up")), mood="vui", props=[PR("note", on="mit", dx=-130, dy=250, s=1.0), PR("ringsize", at=[900, 640], s=0.8)]),
    Z("S7", 2.2, "(Mít nhìn xuống bàn tay mình, che miệng cười không thành tiếng)", emo=dict(mit=("happy", "up"), ti=("happy", "none")), pop=["♥", 700, 300], sfx=[("sparkle", 0.3)], props=[PR("ringsize", at=[900, 640], s=0.8)]),
    L("S7", "mit", "Đo trước cho chồng đỡ khổ.", 0.4, emo=dict(mit=("happy", "up")), mood="nung", props=[]),
    Z("S7", 2.2, "(Bo ló đầu ra khỏi cửa phòng, điện thoại sáng lên)", emo=dict(bo=("wide", "worry"), mit=("happy", "up")), sfx=[("ping", 0.3)], scr="msg", scrn="Sếp Hà: Thứ hai họp riêng. Chuyện quan trọng.", props=[]),
    L("S7", "bo", "Chết anh rồi.", 0.9, emo=dict(bo=("wide", "worry")), anim=dict(bo="shiver"), mood="hoang", endq="TẬP SAU: BO ĐO NGÓN TAY VỢ BẰNG CÁCH NÀO? Bạn đoán Mít sẽ giả vờ không biết hay trêu chồng?", props=[]),
]
# --- am thanh buoc chan cho cac dong co di chuyen (giong tap 1)
for _l in FILMS["film2"]:
    if _l.get("go") and not any(n == "step" for n, _ in _l.get("sfx", [])):
        _l["sfx"] = list(_l.get("sfx", [])) + [("step", 0.1)]
AMBF.update({("film2", s): v for s, v in dict(S0="hum", S1="hum", S2="hum", S3="traffic", S3f="traffic", S3g="traffic", S4="tea", S4b="traffic", S4c="tea", S5a="traffic", S5b="gold", S5c="traffic", S6="hum", S6c="night", S6b="hum", S7="hum").items()})

# ===================== TAP 3 TRO DI: moi tap mot file phim/filmN.py (bien PHIM). File bat dau bang "_" la mau.
import glob as _glob, os as _os, importlib.util as _iu, sys as _sys
_sys.modules.setdefault("films", _sys.modules[__name__])
def nap_phim(duong_dan):
    sp = _iu.spec_from_file_location("phim_" + _os.path.basename(duong_dan)[:-3], duong_dan); m = _iu.module_from_spec(sp); sp.loader.exec_module(m)
    return m.PHIM
for _p in sorted(_glob.glob(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "phim", "film*.py"))):
    _ma = _os.path.basename(_p)[:-3]; FILMS[_ma] = nap_phim(_p)
    AMBF.update({(_ma, l["scene"]): l["am"] for l in FILMS[_ma] if l.get("am")})
